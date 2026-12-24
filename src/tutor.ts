// The tutor: a short, voiced lesson before an activity. It is shown every time
// the activity is opened, and can be skipped at any moment.
import { state, type Screen } from './app';
import { LESSONS, type Step } from './content/lessons';
import { clockFace } from './games/clock';
import { figure } from './games/patterns';
import type { Game } from './games/registry';
import { hook } from './hook';
import { lang, t } from './i18n';
import { backButton } from './ui/common';
import { button, h, icon, pic } from './ui/dom';
import { say } from './voice/player';

/** Lessons can be switched off (the automatic tests do this); children never see this. */
export const lessonsOn = (): boolean => {
  try {
    return localStorage.getItem('leerland-lessons') !== 'off';
  } catch {
    return true;
  }
};

/** Draws the picture of one lesson step from its short text form. */
export function drawShow(show: string): HTMLElement {
  const box = h('div', { class: 'lesson-show' });
  for (const part of show.split('|')) {
    if (part.startsWith('pic:')) {
      const [name, n] = part.slice(4).split('*');
      const row = h('span', { class: 'lesson-pics' });
      for (let i = 0; i < Number(n ?? 1); i++) row.append(pic(name, 'lesson-pic'));
      box.append(row);
    } else if (part.startsWith('big:')) {
      box.append(h('span', { class: 'lesson-big' }, part.slice(4)));
    } else if (part === 'arrow') {
      box.append(pic('right-arrow', 'lesson-pic'));
    } else if (part.startsWith('fig:')) {
      box.append(h('span', { class: 'lesson-fig' }, figure(0, '#e8641b', { a: Number(part.slice(4)), m: false })));
    } else if (part.startsWith('clock:')) {
      const [from, to] = part.slice(6).split('>');
      const time = (x: string) => {
        const [hh, mm] = x.split(':').map(Number);
        return { h: hh, m: mm };
      };
      const holder = h('span', { class: 'lesson-clock' }, clockFace(time(from)));
      box.append(holder);
      if (to) animateClock(holder, time(from), time(to));
    }
  }
  return box;
}

/** The minute hand goes round from one time to the other (the hour hand follows). */
function animateClock(holder: HTMLElement, from: { h: number; m: number }, to: { h: number; m: number }): void {
  const start = from.h * 60 + from.m;
  const end = to.h * 60 + to.m;
  const began = performance.now();
  const frame = (now: number) => {
    if (!holder.isConnected) return;
    const k = Math.min(1, (now - began) / 5200);
    const mins = Math.round(start + (end - start) * k);
    holder.replaceChildren(clockFace({ h: Math.floor(mins / 60), m: mins % 60 }));
    if (k < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** The activity, preceded by its lesson (if it has one, and lessons are on). */
/** Lists the child comes back to many times in a row (every "Done" in colouring): their lesson is given once a session, per child and grade. */
const ONCE_A_SESSION = new Set(['colour']);
const given = new Set<string>();
const givenKey = (id: string): string => `${id}@${state.profile?.id ?? ''}:${state.profile?.age ?? ''}`;

export function withLesson(g: Game, args: string[]): Screen | Promise<Screen> {
  const steps = LESSONS[g.id];
  // A game with a list to choose from (letters, stories, words ...) gives its lesson on the list only.
  if (!steps || !lessonsOn() || ((g.picker || g.id === 'write') && args.length > 0) || args[0] === 'play') return g.open(args);
  if (ONCE_A_SESSION.has(g.id)) {
    if (given.has(givenKey(g.id))) return g.open(args);
    given.add(givenKey(g.id));
  }

  let index = 0;
  let over = false;
  let real: Screen | null = null;
  const L = hook();
  const stage = h('div', { class: 'lesson-stage' });
  const caption = h('p', { class: 'lesson-text' });
  const dots = h('div', { class: 'lesson-dots' });
  const next = button('primary big', () => advance(), icon('next'), h('span', {}, t('lessonNext')));
  const again = button('plain', () => void tell(), icon('again'), h('span', {}, t('lessonAgain')));
  const skip = button('plain lesson-skip', () => void finish(), h('span', {}, t('lessonSkip')));
  skip.dataset.action = 'skip-lesson';
  next.dataset.action = 'lesson-next';
  const el = h('main', { class: 'lesson' }, h('div', { class: 'lesson-back' }, backButton()), skip, stage, caption, dots, h('div', { class: 'lesson-buttons' }, again, next));

  const set = () => {
    L.lesson = { game: g.id, step: index, steps: steps.length, done: over };
  };

  async function tell(): Promise<void> {
    const mine = index;
    await say(steps![mine][lang()]);
    // on to the next step by itself, a moment after the voice is done
    if (!over && index === mine && mine < steps!.length - 1) {
      await new Promise((r) => setTimeout(r, 1400));
      if (!over && index === mine) advance();
    }
  }

  function show(step: Step): void {
    stage.replaceChildren(drawShow(step.show));
    caption.textContent = step[lang()];
    dots.replaceChildren(...steps!.map((_, i) => h('span', { class: `dot${i === index ? ' on' : i < index ? ' past' : ''}` })));
    next.querySelector('span')!.textContent = index === steps!.length - 1 ? t('play') : t('lessonNext');
    set();
  }

  function advance(): void {
    if (over) return;
    if (index >= steps!.length - 1) {
      void finish();
      return;
    }
    index++;
    show(steps![index]);
    void tell();
  }

  async function finish(): Promise<void> {
    if (over) return;
    over = true;
    set();
    real = await g.open(args);
    // the lesson may have been left (back button) while the game was loading
    if (!el.isConnected) {
      real.dispose?.();
      real = null;
      return;
    }
    el.replaceWith(real.el);
  }

  show(steps[0]);
  void tell();
  return {
    el,
    dispose: () => {
      over = true;
      real?.dispose?.();
      delete L.lesson;
    },
  };
}
