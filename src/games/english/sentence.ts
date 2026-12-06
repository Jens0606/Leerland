// "Build the sentence": word tiles are tapped in the right order.
// Steps 1 to 3: the English sentence is heard, shorter then longer ·
// 4 and 5: the sentence is given in Afrikaans, to say in English ·
// 6: the same, with one word among the tiles that does not belong.
import { SENTENCES, sentenceWords, type Sentence } from '../../content/english';
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { inLang, say } from '../../voice/player';
import { button, h, pic, pick, shuffle } from '../../ui/dom';
import { word } from '../../content/words';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';

export const SENTENCE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 3], '9-11': [3, 6] };

export interface SentenceTask {
  sentence: Sentence;
  /** the words in their order */
  words: string[];
  /** the words on the tiles, mixed (with the word that does not belong, at the hardest step) */
  tiles: string[];
  /** the English sentence is heard; otherwise it is given in Afrikaans */
  heard: boolean;
  /** the full stop or question mark at the end */
  end: string;
}

export function sentenceTask(tier: number, rnd: Rnd, avoid: readonly string[] = []): SentenceTask {
  const step = Math.max(1, Math.min(6, tier));
  const pool = SENTENCES[step];
  const fresh = pool.filter((s) => !avoid.includes(s.en));
  const sentence = pick(fresh.length ? fresh : pool, rnd);
  const words = sentenceWords(sentence.en);
  const all = sentence.extra ? [...words, sentence.extra] : words;
  let tiles = shuffle(all, rnd);
  // The sentence is never handed over ready-made.
  const readyMade = () => tiles.slice(0, words.length).join(' ') === words.join(' ');
  for (let i = 0; i < 6 && readyMade(); i++) tiles = shuffle(tiles, rnd);
  if (readyMade()) tiles = [...tiles.slice(1), tiles[0]];
  return { sentence, words, tiles, heard: step <= 3, end: /[.?!]$/.exec(sentence.en)?.[0] ?? '.' };
}

/** A word as it stands in the sentence: the first one with a capital letter. */
export function placedWord(words: readonly string[], i: number): string {
  const w = words[i];
  return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

const recent = new Recent(8);

function sentenceQuestion(tier: number, rnd: Rnd): Question {
  const x = sentenceTask(tier, rnd, recent.items);
  recent.add(x.sentence.en);
  const english = inLang('en', x.sentence.en);
  const afrikaans = inLang('af', x.sentence.af);
  let filled = 0;

  // drawn when the question is shown
  let line: HTMLElement;
  const drawLine = (shownFrom = x.words.length) => {
    const parts: Node[] = [];
    for (let i = 0; i < filled; i++) parts.push(h('span', { class: i >= shownFrom ? 'sword shown' : 'sword' }, placedWord(x.words, i)));
    if (filled < x.words.length) parts.push(h('span', { class: 'sgap' }));
    else parts.push(h('span', { class: 'send' }, x.end));
    line.replaceChildren(...parts);
  };

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const tray = h('div', { class: `wtray${x.tiles.length > 6 ? ' many' : ''}` });
    const tiles = x.tiles.map((text) => {
      const b = h('button', { class: 'btn wtile', type: 'button' }, text);
      b.dataset.word = text;
      b.addEventListener('click', () => {
        if (ctl.locked || b.classList.contains('used')) return;
        if (text !== x.words[filled]) {
          b.classList.remove('nope');
          void b.offsetWidth;
          b.classList.add('nope');
          ctl.wrong();
          return;
        }
        b.classList.add('used');
        b.disabled = true;
        filled++;
        drawLine();
        if (filled < x.words.length) {
          sfx('tap');
          return;
        }
        line.classList.add('done');
        tray.classList.add('off');
        ctl.right([english]);
      });
      return b;
    });
    tray.append(...tiles);
    host.append(tray);
    return {
      reveal() {
        const from = filled;
        filled = x.words.length;
        drawLine(from);
        tiles.forEach((b) => (b.disabled = true));
        tray.classList.add('off');
      },
    };
  };

  const ask = x.heard ? [t('sentenceAsk'), english] : [t('sentenceSay'), afrikaans, ...(x.sentence.extra ? [t('sentenceExtra')] : [])];
  return {
    show(host) {
      line = h('p', { class: 'sentence-line', lang: 'en' });
      line.dataset.words = x.words.join('|');
      drawLine();
      const stage = h('div', { class: 'sentence-stage' });
      const hear = x.heard ? english : afrikaans;
      if (x.sentence.word) stage.append(button('pic-card small', () => void say(hear), pic(word(x.sentence.word).pic)));
      if (!x.heard) stage.append(h('p', { class: 'sentence-af', lang: 'af' }, x.sentence.af));
      stage.append(line);
      host.append(stage);
    },
    say: ask,
    sayEach: [x.heard ? english : afrikaans],
    answer: { kind: 'custom', key: `sentence:${x.words.join('|')}`, mount },
    explain: [english],
    seconds: 12 + 4 * x.tiles.length,
  };
}

export const sentenceQuiz: QuizSpec = { game: 'sentence', bands: SENTENCE_BANDS, make: (tier, rnd) => sentenceQuestion(tier, rnd) };
