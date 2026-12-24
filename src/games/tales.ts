// Story Island. Two games share this file: stories that are read to the
// child page by page, with pictures ("hear"), and stories the child reads
// alone ("read"). After a story come a few questions about it; the stars of
// a story are kept under its own name.
import { back, go, replace, state, type Screen } from '../app';
import { listProgress } from '../db';
import { WORDS } from '../content/words';
import { taleById, talesFor, type Tale, type TaleOption } from '../content/tales';
import { lang, t, ui, type Lang } from '../i18n';
import { hook as testHook } from '../hook';
import type { TierBands } from '../levels';
import { say, stopVoice } from '../voice/player';
import { button, h, icon, pic, stars } from '../ui/dom';
import { dialog, playerChip, speaker, topBar } from '../ui/common';
import { mixOptions, quizScreen, type Option, type QuizSpec } from './quiz';
import { areaChips, rememberArea, rememberedArea, shelfOf, shelvesFor } from '../ui/island-areas';

export type TaleGame = 'hear' | 'read';

/** Which kind of story a game offers. */
export const TALE_KIND: Record<TaleGame, Tale['kind']> = { hear: 'heard', read: 'read' };

/** The questions of a story do not get harder or easier: the stories do. */
const ONE_STEP: TierBands = { '3-5': [1, 1], '6-8': [1, 1], '9-11': [1, 1] };

const WORD = new Map(WORDS.map((w) => [w.id, w]));

/** The picture file of a picture in a story: that of a picture word, or a picture by its own name. */
export function talePic(name: string): string {
  return WORD.get(name)?.pic ?? name;
}

/** An answer as the question games show it. Only the read-to-me stories say their answers. */
export function taleOption(o: TaleOption, kind: Tale['kind'], l: Lang): Option {
  const w = o.word ? WORD.get(o.word) : undefined;
  const text = w ? w[l] : o.text?.[l];
  return {
    pic: w ? w.pic : o.pic ? talePic(o.pic) : undefined,
    text,
    say: kind === 'heard' ? text : undefined,
    // (reading the story is the game: its written answers are not read out, not even to Grade 1 or with "Always")
    silent: kind === 'read' && !w && !o.pic ? true : undefined,
  };
}

// ----- choosing a story -----

async function talePicker(game: TaleGame): Promise<Screen> {
  const p = state.profile!;
  const l = lang();
  const tales = talesFor(TALE_KIND[game], p.age);
  const progress = await listProgress(p.id, game);
  const best = new Map(progress.map((x) => [x.item, x.stars]));
  // the first story that has not been done yet waves a little
  const nextUp = tales.find((x) => !best.has(x.id))?.id;
  const grid = h('div', { class: 'tale-grid' });
  for (const x of tales) {
    const b = button(x.id === nextUp ? 'tale-card next-up' : 'tale-card', () => go(`/game/${game}/${x.id}`),
      pic(talePic(x.pic), 'tale-cover'),
      h('span', { class: 'tale-title' }, x.title[l]),
      stars(best.get(x.id) ?? 0, 'small'));
    b.dataset.item = x.id;
    b.dataset.stars = String(best.get(x.id) ?? 0);
    grid.append(b);
  }
  // Fifty and more stories are too many to look at: a row of chips shows one shelf at a time (the written stories, the
  // made ones by kind). The shelf opened last is remembered; the first time, the shelf of the next story to do is open.
  const shelves = shelvesFor(tales.map((x) => x.id));
  let chips: HTMLElement | null = null;
  if (shelves.length) {
    const scope = `tales-${game}`;
    const start = rememberedArea(p.id, scope) ?? (nextUp ? shelfOf(nextUp) : null);
    chips = areaChips(shelves, start, (id) => {
      grid.querySelectorAll<HTMLElement>('.tale-card').forEach((c) => (c.hidden = shelfOf(c.dataset.item!) !== id));
      grid.dataset.area = id;
      rememberArea(p.id, scope, id);
    });
  }
  const title = t('chooseStory');
  const el = h('main', { class: `screen picker picker-tales picker-${game}` }, topBar({ title, say: title, right: [playerChip()] }), chips, grid);
  return { el };
}

// ----- the story -----

interface TaleHook {
  id: string;
  kind: Tale['kind'];
  /** the page that is showing (from 0); for a story read alone, always 0 */
  page: number;
  pages: number;
  /** the page has been read out to its end */
  heard: boolean;
}

const setHook = (v: TaleHook | null) => {
  testHook().tale = v;
};

const toQuestions = (game: TaleGame, x: Tale) => replace(`/game/${game}/${x.id}/q`);

/** A story that is read to the child: one page at a time, with big pictures. */
function heardScreen(game: TaleGame, x: Tale): Screen {
  const l = lang();
  const last = x.pages.length - 1;
  let page = 0;
  let reading = 0;
  let disposed = false;

  const pics = h('div', { class: 'tale-pics' });
  const text = h('p', { class: 'tale-text' });
  const dots = h('div', { class: 'progress-dots tale-dots' });
  const prev = button('round big tale-prev', () => show(page - 1), icon('back'));
  prev.setAttribute('aria-label', ui('storyPrev'));
  const again = button('round big speaker tale-again', () => void read(false), icon('speaker'));
  again.setAttribute('aria-label', ui('storyReadAgain'));
  const next = button('round big primary tale-next', () => show(page + 1), icon('next'));
  next.setAttribute('aria-label', ui('storyNext'));
  const done = button('pill big tale-questions', () => toQuestions(game, x), pic('red-question-mark'), icon('next'));
  done.setAttribute('aria-label', ui('storyToQuestions'));

  const hookNow = (heard: boolean) => setHook({ id: x.id, kind: x.kind, page, pages: x.pages.length, heard });

  async function read(withTitle: boolean) {
    const mine = ++reading;
    next.classList.remove('ready');
    done.classList.remove('ready');
    hookNow(false);
    const clips = [x.pages[page].text[l]];
    if (withTitle) clips.unshift(x.title[l]);
    if (page === last) clips.push(t('storyEnd'));
    await say(clips, { gap: 350 });
    if (disposed || mine !== reading) return;
    // read to its end: the way on lights up
    (page === last ? done : next).classList.add('ready');
    hookNow(true);
  }

  function show(n: number) {
    page = Math.max(0, Math.min(last, n));
    pics.replaceChildren(...x.pages[page].pics.map((name) => pic(talePic(name), 'tale-pic')));
    pics.dataset.count = String(x.pages[page].pics.length);
    text.textContent = x.pages[page].text[l];
    dots.replaceChildren(...x.pages.map((_, i) => h('span', { class: i < page ? 'dot done' : i === page ? 'dot now' : 'dot' })));
    dots.setAttribute('aria-label', ui('storyPageOf', { n: page + 1, m: x.pages.length }));
    prev.disabled = page === 0;
    next.hidden = page === last;
    done.hidden = page !== last;
    void read(page === 0);
  }

  const el = h('main', { class: 'screen tale tale-heard', 'data-tale': x.id },
    topBar({ back, title: x.title[l] }),
    dots,
    h('div', { class: 'tale-page' }, pics, text),
    h('div', { class: 'tale-controls' }, prev, again, next, done));
  show(0);
  return {
    el,
    dispose() {
      disposed = true;
      stopVoice();
      setHook(null);
    },
  };
}

/** A story to read alone: the whole text on one sheet, the voice only when it is asked for. */
function readScreen(game: TaleGame, x: Tale): Screen {
  const l = lang();
  const done = button('pill big tale-questions ready', () => toQuestions(game, x), ui('storyToQuestions'), icon('next'));
  const sheet = h('article', { class: 'tale-sheet' },
    h('header', { class: 'tale-head' }, pic(talePic(x.pic), 'tale-cover'), h('h2', {}, x.title[l]), speaker(() => x.title[l])),
    ...x.pages.map((page, i) => h('div', { class: 'tale-para', 'data-para': i }, h('p', {}, page.text[l]), speaker(() => page.text[l], 'tale-para-say'))),
    h('div', { class: 'tale-sheet-end' }, done));
  const el = h('main', { class: 'screen tale tale-read', 'data-tale': x.id, 'data-age': state.profile!.age },
    topBar({ back, right: [speaker(() => t('storyRead'))] }),
    h('div', { class: 'tale-scroll' }, sheet));
  setHook({ id: x.id, kind: x.kind, page: 0, pages: x.pages.length, heard: false });
  void say(t('storyRead'));
  return {
    el,
    dispose() {
      stopVoice();
      setHook(null);
    },
  };
}

// ----- the questions -----

/** The story in a little window, to look something up while the questions are asked. */
function peek(x: Tale): void {
  const l = lang();
  const close = button('round tale-peek-close', () => {
    stopVoice();
    d.close();
  }, icon('close'));
  close.setAttribute('aria-label', ui('close'));
  const d = dialog('tale-peek',
    h('div', { class: 'tale-peek-head' }, h('h2', {}, x.title[l]), close),
    h('div', { class: 'tale-peek-pages' },
      ...x.pages.map((page) => h('div', { class: 'tale-para' },
        page.pics.length && x.kind === 'heard' ? h('span', { class: 'tale-para-pics' }, ...page.pics.map((name) => pic(talePic(name)))) : null,
        h('p', {}, page.text[l]),
        speaker(() => page.text[l], 'tale-para-say')))));
}

/** The round of questions about a story: in their order, the answers mixed; never against the clock. */
export function taleQuiz(game: TaleGame, x: Tale, l: Lang, nextTale?: Tale): QuizSpec {
  /** which question was asked at each place of the round */
  const asked: number[] = [];
  return {
    game,
    item: x.id,
    bands: ONE_STEP,
    length: () => x.questions.length,
    untimed: true,
    intro: [SAY_QUESTIONS(l)],
    // (the story takes the place of its questions, so that "back" leads to the list of stories)
    again: () => replace(`/game/${game}/${x.id}`),
    next: nextTale ? () => replace(`/game/${game}/${nextTale.id}`) : undefined,
    make(_tier, rnd, _level, again) {
      const qi = again !== undefined && asked[again] !== undefined ? asked[again] : asked.length % x.questions.length;
      asked.push(qi);
      const q = x.questions[qi];
      const options = q.options.map((o) => taleOption(o, x.kind, l));
      const mixed = mixOptions(options[0], options.slice(1), rnd);
      const pictures = options.every((o) => o.pic);
      return {
        show(host) {
          const look = button('pill tale-look', () => peek(x), pic('open-book'), h('span', {}, ui('storyLook')));
          host.append(h('div', { class: 'tale-q', 'data-question': qi }, h('p', { class: 'tale-ask' }, q.ask[l]), look));
        },
        say: [q.ask[l]],
        answer: { kind: 'choice', ...mixed, cls: pictures ? 'tale-answers pictures' : x.kind === 'heard' ? 'tale-answers short' : 'tale-answers written' },
        explain: options[0].say ? [options[0].say] : [],
      };
    },
  };
}

/** "Now for the questions." (looked up late: the unit tests make a quiz without the app running) */
function SAY_QUESTIONS(l: Lang): string {
  return t('storyQuestions', l);
}

// ----- the way in -----

/** /game/<game> is the list of stories, /game/<game>/<story> the story, /game/<game>/<story>/q its questions. */
export function openTale(game: TaleGame, args: string[]): Screen | Promise<Screen> {
  if (!args[0]) return talePicker(game);
  const p = state.profile!;
  const list = talesFor(TALE_KIND[game], p.age);
  const x = taleById(args[0]);
  // a story that does not exist, or is not one for this child
  if (!x || !list.includes(x)) {
    replace(`/game/${game}`);
    return { el: h('main', {}) };
  }
  if (args[1] === 'q') return quizScreen(taleQuiz(game, x, lang(), list[list.indexOf(x) + 1]));
  return x.kind === 'heard' ? heardScreen(game, x) : readScreen(game, x);
}
