// The Bible island: the map of stories in the order of the Bible, a story told
// scene by scene, and the questions that follow it.
import { back, go, replace, state, type Screen } from '../app';
import { getGameLevels } from '../db';
import { ERAS, STORIES, packOf, questionsFor, storyById, storyNumber, type Story } from '../content/bible';
import { stickerArt, stickerDefs } from '../ui/sticker-art';
import { lang, t, ui, type Lang } from '../i18n';
import { hook as testHook } from '../hook';
import { STICKER_EVERY, reachedIn, type TierBands } from '../levels';
import { mixOptions, quizScreen, type QuizSpec } from '../games/quiz';
import { unlockAll } from '../games/levelplay';
import { closeVoicePack, openVoicePack, say, stopVoice } from '../voice/player';
import { button, h, icon, pic, stars } from '../ui/dom';
import { playerChip, speaker, topBar } from '../ui/common';
import { sceneView } from './scene';

/** The questions do not get harder by themselves: the story decides. */
const ONE_STEP: TierBands = { '3-5': [1, 1], '6-8': [1, 1], '9-11': [1, 1] };
/** A Bible story is paid as this setting, and its map is the one of this setting. */
export const BIBLE_SETTING = 'normal';

let openPack: string | null = null;

/** Opens the clips of a story (and lets go of those of the one before). */
async function openStoryVoice(s: Story): Promise<void> {
  const name = packOf(s);
  if (openPack && openPack !== name) closeVoicePack(openPack);
  openPack = name;
  await openVoicePack(name, lang());
}

// ----- the map -----

const setMapHook = (v: unknown) => {
  testHook().bibleMap = v;
};

/** The story the child is up to: the first one that has not been passed. */
async function reachedStory(): Promise<number> {
  const p = state.profile!;
  const levels = await getGameLevels(p.id, 'bible', p.age);
  return Math.min(STORIES.length + 1, reachedIn(levels, BIBLE_SETTING));
}

export async function bibleMap(): Promise<Screen> {
  const p = state.profile!;
  const l = lang();
  const reached = unlockAll() ? STORIES.length : await reachedStory();
  const rowsOf = (items: Story[]): Story[][] => {
    const rows: Story[][] = [];
    for (let i = 0; i < items.length; i += 5) rows.push(items.slice(i, i + 5));
    return rows;
  };
  const path = h('div', { class: 'level-path bible-path' });
  // the end of the Bible at the top, the beginning at the bottom
  const kids: HTMLElement[] = [];
  for (const era of [...ERAS].reverse()) {
    const items = STORIES.filter((s) => s.era === era.id);
    if (!items.length) continue;
    const rows = rowsOf(items);
    for (let r = rows.length - 1; r >= 0; r--) {
      const row = h('div', { class: `level-line-row${r % 2 ? ' back' : ''}` });
      for (const s of rows[r]) {
        const n = storyNumber(s.id);
        const passed = n < reached;
        const here = n === reached;
        const ahead = n > reached;
        const prize = n % STICKER_EVERY === 0;
        const won = prize ? (p.stickers?.bible ?? []).find((x) => x.at === `${BIBLE_SETTING}:${n}`) : undefined;
        const node = button(`level-node story-node${passed ? ' passed' : ''}${here ? ' here' : ''}${ahead ? ' ahead' : ''}${prize ? ' prize' : ''}`, () => {
          if (!ahead) go(`/game/bible/${s.id}`);
        }, pic(s.cover, 'story-cover'), h('span', { class: 'node-n' }, String(n)));
        node.dataset.story = s.id;
        node.dataset.level = String(n);
        node.dataset.state = here ? 'here' : passed ? 'passed' : 'ahead';
        node.setAttribute('aria-label', `${n}. ${s.title[l]}`);
        if (prize) node.dataset.prize = won ? 'won' : 'open';
        if (prize && won) node.append(stickerDefs(), stickerArt(won, 'node-sticker'));
        else if (prize) node.append(pic('wrapped-gift', 'node-gift'));
        if (here) node.append(h('span', { class: 'node-here' }, pic('open-book', 'node-you')));
        row.append(node);
      }
      kids.push(row);
    }
    kids.push(h('div', { class: 'era-head', 'data-era': era.id }, pic(era.pic, 'era-pic'), h('span', {}, era.title[l])));
  }
  path.append(...kids);
  const now = STORIES[Math.min(reached, STORIES.length) - 1];
  const done = reached > STORIES.length;
  const play = button('primary big map-play', () => now && go(`/game/bible/${now.id}`), h('span', {}, done ? ui('bibleAll') : ui('bibleRead', { n: reached })));
  play.dataset.action = 'play-level';
  const scroller = h('div', { class: 'level-scroll bible-scroll' }, path);
  setMapHook({ stories: STORIES.length, reached });
  const el = h('main', { class: 'screen levelmap-screen bible-map' },
    topBar({ title: t('gameBible'), say: [t('gameBible')], right: [playerChip()] }),
    h('div', { class: 'map-head' }, h('div', { class: 'map-go' }, h('p', { class: 'map-info', 'data-reached': reached }, done ? ui('bibleAllDone') : ui('bibleStoryOf', { n: reached, m: STORIES.length })), play)),
    scroller);
  requestAnimationFrame(() => {
    scroller.querySelector<HTMLElement>('.level-node.here')?.scrollIntoView({ block: 'center', behavior: 'auto' });
  });
  return { el, dispose: () => setMapHook(null) };
}

// ----- the story -----

interface StoryHook {
  id: string;
  scene: number;
  scenes: number;
  /** the scene has been read out to its end */
  heard: boolean;
}

const setHook = (v: StoryHook | null) => {
  testHook().bible = v;
};

function tellStory(s: Story): Screen {
  const l = lang();
  const last = s.scenes.length - 1;
  let at = 0;
  let reading = 0;
  let disposed = false;

  const view = h('div', { class: 'bible-view' });
  const text = h('p', { class: 'bible-text' });
  const bar = h('div', { class: 'bible-progress', role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': s.scenes.length });
  const prev = button('round big tale-prev', () => show(at - 1), icon('back'));
  prev.setAttribute('aria-label', ui('storyPrev'));
  const again = button('round big speaker tale-again', () => void read(), icon('speaker'));
  again.setAttribute('aria-label', ui('storyReadAgain'));
  const next = button('round big primary tale-next', () => show(at + 1), icon('next'));
  next.setAttribute('aria-label', ui('storyNext'));
  const done = button('pill big tale-questions', () => replace(`/game/bible/${s.id}/q`), pic('red-question-mark'), icon('next'));
  done.setAttribute('aria-label', ui('storyToQuestions'));

  const hookNow = (heard: boolean) => setHook({ id: s.id, scene: at, scenes: s.scenes.length, heard });

  // the voice of the story is fetched first; a scene is read once it is there
  const ready = openStoryVoice(s);

  async function read(withTitle = false) {
    const mine = ++reading;
    next.classList.remove('ready');
    done.classList.remove('ready');
    hookNow(false);
    await ready;
    if (disposed || mine !== reading) return;
    const clips = [s.scenes[at].text[l]];
    if (withTitle) clips.unshift(s.title[l]);
    if (at === last) clips.push(t('storyEnd'));
    await say(clips, { gap: 450 });
    if (disposed || mine !== reading) return;
    (at === last ? done : next).classList.add('ready');
    hookNow(true);
  }

  function show(n: number) {
    at = Math.max(0, Math.min(last, n));
    const scene = s.scenes[at];
    view.replaceChildren(sceneView(scene));
    view.dataset.sky = scene.sky;
    text.textContent = scene.text[l];
    bar.replaceChildren(...s.scenes.map((_, i) => h('span', { class: i < at ? 'bseg done' : i === at ? 'bseg now' : 'bseg' })));
    bar.setAttribute('aria-valuenow', String(at + 1));
    bar.setAttribute('aria-label', ui('storyPageOf', { n: at + 1, m: s.scenes.length }));
    prev.disabled = at === 0;
    next.hidden = at === last;
    done.hidden = at !== last;
    void read(at === 0);
  }

  const el = h('main', { class: 'screen tale bible-story', 'data-story': s.id },
    topBar({ back, title: s.title[l], right: [h('span', { class: 'bible-ref' }, s.ref)] }),
    bar,
    h('div', { class: 'bible-page' }, view, text),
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

// ----- the questions -----

/** What the voice says before the right answer, when an answer was wrong. */
const RIGHT_IS = (): string => t('bibleRightIs');

export function bibleQuiz(s: Story, age: Parameters<typeof questionsFor>[1], l: Lang, nextStory?: Story): QuizSpec {
  const qs = questionsFor(s, age);
  const n = storyNumber(s.id);
  let asked = 0;
  return {
    game: 'bible',
    item: s.id,
    bands: ONE_STEP,
    length: () => qs.length,
    untimed: true,
    oneTry: true,
    level: { n, setting: BIBLE_SETTING },
    intro: [t('storyQuestions', l)],
    // (the story takes the place of its questions, so that "back" leads to the map)
    again: () => replace(`/game/bible/${s.id}`),
    next: nextStory ? () => replace(`/game/bible/${nextStory.id}`) : undefined,
    make(_tier, rnd, _level, _again) {
      // questions come in the order they were written, which goes from the story's start to its end
      const made = asked++;
      const x = qs[made % qs.length];
      const right = { text: x.right[l], say: x.right[l] };
      const others = x.wrong.map((w) => ({ text: w[l], say: w[l] }));
      const mixed = mixOptions(right, others, rnd);
      return {
        show(host) {
          host.append(h('div', { class: 'tale-q bible-q', 'data-question': made },
            x.pic ? pic(x.pic, 'bible-q-pic') : null,
            h('p', { class: 'tale-ask' }, x.ask[l])));
        },
        say: [x.ask[l]],
        answer: { kind: 'choice', ...mixed, cls: 'tale-answers short bible-answers' },
        explain: [RIGHT_IS(), x.right[l]],
      };
    },
  };
}

// ----- the way in -----

/** /game/bible is the map, /game/bible/<story> the story, /game/bible/<story>/q its questions. */
export function openBible(args: string[]): Screen | Promise<Screen> {
  if (!args[0]) return bibleMap();
  const s = storyById(args[0]);
  const p = state.profile!;
  if (!s) {
    replace('/game/bible');
    return { el: h('main', {}) };
  }
  if (args[1] === 'q') {
    void openStoryVoice(s);
    return quizScreen(bibleQuiz(s, p.age, lang(), STORIES[storyNumber(s.id)]));
  }
  return tellStory(s);
}

void speaker;
void stars;
