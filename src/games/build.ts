// "Build the word": a picture, its word said out loud, and letter tiles.
// The tiles are tapped (or dragged up to the word) in the right order.
//
// Steps: 1 short words with the word shown pale in the boxes, to copy ·
// 2 short words without it · 3 the letters of longer words, mixed up ·
// 4 to 7 longer and longer words, with letters among them that do not belong.
import { lang, t, type Lang, type SayKey } from '../i18n';
import { letterSoundClip } from '../content/letters';
import { ANSWER_LETTERS, mixedUpWith, soundedOutWords, spellWords } from '../content/spelling';
import { word, type Word } from '../content/words';
import { isOlder, type Level, type TierBands } from '../levels';
import { sfx } from '../sfx';
import { inLang, say } from '../voice/player';
import { button, h, pic, pick, shuffle } from '../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const BUILD_BANDS: TierBands = { '3-5': [1, 2], '6-8': [2, 5], '9-11': [4, 7] };

/** For each step: the shortest and longest word, and how many letters that do not belong. */
export const BUILD_STEPS: Record<number, readonly [min: number, max: number, extra: number]> = {
  1: [2, 3, 0],
  2: [3, 4, 0],
  3: [3, 5, 0],
  4: [4, 6, 2],
  5: [5, 7, 3],
  6: [6, 9, 3],
  7: [8, 13, 4],
};

export interface BuildTask {
  /** word id */
  word: string;
  /** the word as it is spelled */
  text: string;
  /** the letters on the tiles, mixed */
  tiles: string[];
  /** the word is shown pale in the boxes */
  model: boolean;
  /** every letter says its own sound, so the word can be sounded out */
  soundOut: boolean;
}

export function buildPool(l: Lang, tier: number): Word[] {
  const step = Math.max(1, Math.min(7, tier));
  const [min, max] = BUILD_STEPS[step];
  const source = step <= 2 ? soundedOutWords(l) : spellWords(l);
  return source.filter((w) => w[l].length >= min && w[l].length <= max);
}

export function buildTask(l: Lang, tier: number, rnd: Rnd, avoid: readonly string[] = []): BuildTask {
  const step = Math.max(1, Math.min(7, tier));
  const extra = BUILD_STEPS[step][2];
  const pool = buildPool(l, step);
  const fresh = pool.filter((w) => !avoid.includes(w.id));
  const chosen = pick(fresh.length ? fresh : pool, rnd);
  const text = chosen[l].toLowerCase();
  const letters = text.split('');
  // Letters that do not belong: first the ones that are easily mixed up with a letter of the word.
  const outside = ANSWER_LETTERS[l].filter((x) => !letters.includes(x));
  const near = shuffle([...new Set(letters.flatMap(mixedUpWith))].filter((x) => outside.includes(x)), rnd);
  const rest = shuffle(outside.filter((x) => !near.includes(x)), rnd);
  const extras = [...near, ...rest].slice(0, extra);
  let tiles = shuffle([...letters, ...extras], rnd);
  // The word is never handed over ready-made.
  const readyMade = () => tiles.slice(0, letters.length).join('') === text;
  for (let i = 0; i < 6 && readyMade(); i++) tiles = shuffle(tiles, rnd);
  if (readyMade()) tiles = [...tiles.slice(1), tiles[0]];
  return { word: chosen.id, text, tiles, model: step === 1, soundOut: step <= 2 };
}

/** The game in the child's own language (Letter Island), or always in one language (English Island). */
interface BuildKind {
  game: string;
  bands: TierBands;
  ask: SayKey;
  /** the words are always in this language, whatever language the app is in */
  fixed?: Lang;
}

function buildQuestion(kind: BuildKind, recent: Recent, tier: number, rnd: Rnd, level: Level): Question {
  const l = kind.fixed ?? lang();
  const clip = (key: string) => (kind.fixed ? inLang(l, key) : key);
  const task = buildTask(l, tier, rnd, recent.items);
  recent.add(task.word);
  const w = word(task.word);
  const spoken = clip(w[l]);
  const letters = task.text.split('');
  // The younger children hear the sound of each letter they place, in words where every
  // letter says its own sound (in "cake" or "leeu" the sounds would not add up to the word).
  const sounds = !isOlder(level.age) && task.soundOut;
  let filled = 0;

  // drawn when the question is shown
  let slots: HTMLElement[] = [];
  let row: HTMLElement;
  const markNext = () => slots.forEach((s, i) => s.classList.toggle('now', i === filled));

  const fill = (i: number, shown: boolean) => {
    slots[i].replaceChildren(letters[i]);
    slots[i].classList.add(shown ? 'shown' : 'filled');
  };

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const tray = h('div', { class: `tray${task.tiles.length > 8 ? ' many' : ''}` });
    const tiles = task.tiles.map((x) => {
      const b = h('button', { class: 'btn ltile', type: 'button' }, x);
      b.dataset.letter = x;
      return b;
    });
    tray.append(...tiles);
    host.append(tray);

    const tryTile = (tile: HTMLButtonElement) => {
      if (ctl.locked || tile.classList.contains('used')) return;
      const x = tile.dataset.letter!;
      if (x !== letters[filled]) {
        tile.classList.remove('nope');
        void tile.offsetWidth;
        tile.classList.add('nope');
        ctl.wrong();
        return;
      }
      fill(filled, false);
      tile.classList.add('used');
      tile.disabled = true;
      filled++;
      markNext();
      if (filled < letters.length) {
        sfx('tap');
        if (sounds && !ctl.timed) void say(clip(letterSoundClip(l, x)));
        return;
      }
      row.classList.add('done');
      const out = sounds ? [...letters.map((c) => clip(letterSoundClip(l, c))), spoken] : [spoken];
      ctl.right(out);
    };

    // A tile can be tapped, or dragged up to the word, with the pen or a
    // finger. A hand resting on the screen does not take the tile from the pen.
    let held: { id: number; type: string; tile: HTMLButtonElement; x: number; y: number; far: boolean } | null = null;
    const letGo = () => {
      if (!held) return;
      held.tile.classList.remove('held');
      held.tile.style.transform = '';
      held = null;
    };
    tray.addEventListener('pointerdown', (e) => {
      const tile = (e.target as HTMLElement).closest<HTMLButtonElement>('.ltile');
      if (!tile || tile.classList.contains('used') || ctl.locked) return;
      if (held) {
        if (!(e.pointerType === 'pen' && held.type !== 'pen')) return;
        letGo();
      }
      e.preventDefault();
      held = { id: e.pointerId, type: e.pointerType, tile, x: e.clientX, y: e.clientY, far: false };
      tile.classList.add('held');
      try { tile.setPointerCapture(e.pointerId); } catch { /* not every pointer can be held on to */ }
    });
    tray.addEventListener('pointermove', (e) => {
      if (!held || e.pointerId !== held.id) return;
      const dx = e.clientX - held.x;
      const dy = e.clientY - held.y;
      if (Math.hypot(dx, dy) > 12) held.far = true;
      if (held.far) held.tile.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    });
    tray.addEventListener('pointerup', (e) => {
      if (!held || e.pointerId !== held.id) return;
      const { tile, far } = held;
      letGo();
      if (!far) {
        tryTile(tile);
        return;
      }
      // Dragged: it counts when it is let go on (or near) the boxes; anywhere else it just goes back.
      const r = row.getBoundingClientRect();
      const reach = 48;
      if (e.clientX >= r.left - reach && e.clientX <= r.right + reach && e.clientY >= r.top - reach && e.clientY <= r.bottom + reach) tryTile(tile);
    });
    tray.addEventListener('pointercancel', (e) => {
      if (held && e.pointerId === held.id) letGo();
    });
    // A keyboard (Enter or the space bar) works too; a tap has been dealt with above.
    tray.addEventListener('click', (e) => {
      const tile = (e.target as HTMLElement).closest<HTMLButtonElement>('.ltile');
      if (tile && (e as MouseEvent).detail === 0) tryTile(tile);
    });
    tray.addEventListener('contextmenu', (e) => e.preventDefault());

    return {
      reveal() {
        letGo();
        for (let i = filled; i < letters.length; i++) fill(i, true);
        slots.forEach((s) => s.classList.remove('now'));
        tiles.forEach((b) => (b.disabled = true));
        tray.classList.add('off');
      },
    };
  };

  return {
    show(host) {
      slots = letters.map((x) => h('span', { class: 'slot' }, task.model ? h('span', { class: 'slot-model' }, x) : null));
      row = h('div', { class: 'slots' }, ...slots);
      row.dataset.word = task.text;
      row.style.setProperty('--n', String(letters.length));
      markNext();
      const card = button('pic-card', () => void say(spoken), pic(w.pic));
      card.dataset.word = task.word;
      host.append(h('div', { class: 'build-stage' }, card, row));
    },
    say: [t(kind.ask), spoken],
    sayEach: [spoken],
    answer: { kind: 'custom', key: task.text, mount },
    explain: [spoken],
    seconds: 12 + 4 * letters.length,
  };
}

function buildSpec(kind: BuildKind): QuizSpec {
  const recent = new Recent(8);
  return { game: kind.game, bands: kind.bands, make: (tier, rnd, level) => buildQuestion(kind, recent, tier, rnd, level) };
}

export const buildQuiz = buildSpec({ game: 'build', bands: BUILD_BANDS, ask: 'gameBuild' });

/** English Island: the same game, always with English words. */
export const SPELL_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [4, 7] };
export const spellQuiz = buildSpec({ game: 'spell', bands: SPELL_BANDS, ask: 'spellAsk', fixed: 'en' });
