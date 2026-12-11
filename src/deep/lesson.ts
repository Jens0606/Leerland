// The lesson viewer: a unit shown page by page (title, picture or diagram to explore, text read out
// loud on request, a "Did you know?" box). Nothing ever blocks the way: Next is always open, and a
// lesson can be skipped at any time.
import { lang, ui, type Lang } from '../i18n';
import { inLang, say } from '../voice/player';
import { readPagesOn } from '../ui/readopts';
import { hook as testHook } from '../hook';
import type { Unit } from '../content/deep/kit';
import { sfx } from '../sfx';
import { openUnitVoice } from './voice';
import { stopVoice } from '../voice/player';
import { button, h, icon, pic } from '../ui/dom';
import { speaker, topBar } from '../ui/common';
import { diagramView } from './diagram';

export interface LessonOptions {
  unit: Unit;
  /** the language of the text (the course's own, or the language of the app) */
  lang: Lang;
  /** 'screen' is the lesson that opens a level, 'overlay' is "read the lesson again" on top of a question */
  mode: 'screen' | 'overlay';
  /** the last page was read and "to the questions" was tapped */
  onDone: () => void;
  /** "Skip lesson" (screen), or "Close" (overlay) */
  onSkip: () => void;
  /** the back button of the top bar (screen) */
  onBack?: () => void;
}

interface LessonHook {
  lang: string;
  unit: string;
  mode: string;
  page: number;
  pages: number;
  /** parts of the diagram of this page: how many there are, and how many have been tapped */
  parts: number;
  explored: number;
}

export function lessonView(o: LessonOptions): { el: HTMLElement; dispose: () => void } {
  const { unit } = o;
  const l = o.lang;
  const last = unit.pages.length - 1;
  let at = 0;
  const explored = new Map<number, Set<string>>();
  void openUnitVoice(unit, l);

  const dotsEl = h('div', { class: 'progress-dots deep-dots', role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': unit.pages.length });
  const page = h('div', { class: 'deep-page' });
  const prev = button('pill big deep-prev', () => show(at - 1), icon('back'), h('span', {}, ui('deepBack')));
  prev.dataset.action = 'prev';
  const next = button('pill big primary deep-next', () => show(at + 1), h('span', {}, ui('deepNext')), icon('next'));
  next.dataset.action = 'next';
  const done = button('pill big primary deep-done', () => {
    stopVoice();
    o.onDone();
  }, o.mode === 'screen' ? pic('red-question-mark') : null, h('span', {}, o.mode === 'screen' ? ui('deepToQuestions') : ui('deepClose')), o.mode === 'screen' ? icon('next') : null);
  done.dataset.action = 'to-questions';
  const skip = button(`pill deep-skip${o.mode === 'screen' ? '' : ' close'}`, () => {
    stopVoice();
    o.onSkip();
  }, h('span', {}, o.mode === 'screen' ? ui('deepSkip') : ui('deepClose')));
  skip.dataset.action = o.mode === 'screen' ? 'skip' : 'close';
  const talk = speaker(() => inLang(l, unit.pages[at].text[l]), 'deep-talk');
  talk.dataset.action = 'read';

  const setHook = () => {
    const d = unit.pages[at].diagram;
    const v: LessonHook = { lang: l, unit: unit.id, mode: o.mode, page: at, pages: unit.pages.length, parts: d?.parts.length ?? 0, explored: explored.get(at)?.size ?? 0 };
    testHook().lesson = v;
  };

  function show(n: number): void {
    stopVoice();
    at = Math.max(0, Math.min(last, n));
    const p = unit.pages[at];
    dotsEl.replaceChildren(...unit.pages.map((_, i) => h('span', { class: i < at ? 'dot done' : i === at ? 'dot now' : 'dot' })));
    dotsEl.setAttribute('aria-valuenow', String(at + 1));
    dotsEl.setAttribute('aria-label', ui('storyPageOf', { n: at + 1, m: unit.pages.length }));
    const visual = h('div', { class: 'deep-visual' });
    if (p.diagram) {
      const d = p.diagram;
      const seen = explored.get(at) ?? new Set<string>();
      explored.set(at, seen);
      const card = h('div', { class: 'deep-card', 'aria-live': 'polite' });
      const count = h('span', { class: 'deep-count' });
      const drawCard = (id?: string) => {
        const part = d.parts.find((x) => x.id === id);
        count.textContent = ui('deepExplored', { n: seen.size, m: d.parts.length });
        card.replaceChildren(h('div', { class: 'deep-card-head' }, part ? h('strong', { class: 'deep-card-name' }, `${d.parts.indexOf(part) + 1}. ${part.name[l]}`) : h('span', { class: 'deep-hint' }, ui('deepTapDots')), count));
        if (part) card.append(h('p', { class: 'deep-card-info' }, part.info[l]));
        card.dataset.part = part?.id ?? '';
      };
      const view = diagramView(d, {
        mode: 'explore',
        label: (i, id) => `${ui('deepPart', { n: i })}: ${d.parts.find((x) => x.id === id)!.name[l]}`,
        onTap: (id) => {
          sfx('tap');
          for (const part of d.parts) view.dot(part.id)?.classList.remove('on');
          view.mark(id, 'on', 'seen');
          seen.add(id);
          drawCard(id);
          setHook();
        },
      });
      for (const id of seen) view.mark(id, 'seen');
      drawCard();
      visual.append(view.el, card);
      visual.classList.add('has-diagram');
    } else if (p.pic) {
      visual.append(pic(p.pic, 'deep-pic'));
    }
    const text = h('div', { class: 'deep-text-box' },
      h('h2', { class: 'deep-title' }, p.diagram && p.pic ? pic(p.pic, 'deep-title-pic') : null, p.title[l]),
      h('p', { class: 'deep-text' }, p.text[l]),
      p.fun ? h('aside', { class: 'deep-fun' }, pic('light-bulb', 'deep-fun-pic'), h('div', {}, h('strong', {}, ui('deepFun')), h('p', {}, p.fun[l]))) : null);
    page.replaceChildren(visual, text);
    page.dataset.page = String(at);
    prev.hidden = at === 0;
    next.hidden = at === last;
    done.hidden = at !== last;
    page.scrollTop = 0;
    setHook();
    // a child who cannot read yet hears every page as it opens (the speaker below says it again)
    if (readPagesOn()) void say(inLang(l, p.text[l]));
  }

  const controls = h('div', { class: 'deep-controls' }, prev, talk, skip, next, done);
  let el: HTMLElement;
  if (o.mode === 'screen') {
    el = h('main', { class: 'screen deep-lesson', 'data-unit': unit.id },
      topBar({ back: o.onBack, title: unit.title[lang()] }),
      dotsEl, page, controls);
  } else {
    const closeX = button('round deep-close-x', () => {
      stopVoice();
      o.onSkip();
    }, icon('close'));
    closeX.setAttribute('aria-label', ui('deepClose'));
    el = h('div', { class: 'deep-overlay', role: 'dialog', 'aria-modal': 'true', 'data-unit': unit.id },
      h('div', { class: 'deep-lesson overlay-card' },
        h('div', { class: 'deep-overlay-head' }, h('h1', {}, `${ui('deepLesson')}: ${unit.title[lang()]}`), closeX),
        dotsEl, page, controls));
  }
  show(0);
  return {
    el,
    dispose() {
      stopVoice();
      testHook().lesson = null;
    },
  };
}
