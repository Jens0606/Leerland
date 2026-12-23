// "Read to me": the child reads a word, a sentence or a short paragraph out loud.
//
// On a tablet with an offline speech pack the app listens (on the tablet only,
// see src/speech/index.ts): words light up as they are heard, and a word that
// was missed is gently offered again, with the voice saying just that word.
// Without it (the website, an old tablet, no speech pack, or a parent who said
// no to the microphone) the child reads, taps "I read it", and hears the voice
// read it with the words lighting up one by one, to compare.
// Nothing here is ever a failure: a missed word is simply offered again.
import type { Screen } from '../../app';
import { replace } from '../../app';
import { passageFor, wordClip, type Passage } from '../../content/readaloud';
import { lang, t, ui, type Lang } from '../../i18n';
import type { TierBands } from '../../levels';
import { hook as testHook } from '../../hook';
import { sfx } from '../../sfx';
import { alignWords, heardWord, heardWords, missed, splitWords, summarise, type WordStatus } from '../../speech/align';
import * as speech from '../../speech';
import { backButton, speaker } from '../../ui/common';
import { button, h, pic, wait } from '../../ui/dom';
import { inLang, say, stopVoice } from '../../voice/player';
import { islandOfGame } from '../registry';
import { Recent } from '../recent';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { quizScreen } from '../quiz';

/** 1 single words, 2 tricky sounds, 3-5 sentences, 6 a short paragraph. */
export const READALOUD_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 5], '9-11': [3, 6] };

const CHOICE_KEY = 'leerland-listen';

/** How this round listens (decided when the game is opened). */
let listening: { mode: 'device' | 'fallback'; tag?: string; offered: boolean } = { mode: 'fallback', offered: false };
/** The language of the text: English on English Island; on the reading island the child's own (the tablet listens in English only). */
let readLang: Lang = 'en';
export const readingLanguage = (): Lang => (islandOfGame('readaloud') === 'english' ? 'en' : lang());

/** The pause between one word lighting up and the next, while the voice reads. */
const WORD_MS = 280;
/** How long to listen for one word that is offered again. */
const WORD_LISTEN_MS = 6000;
/** Most words offered again in one passage. */
const MAX_AGAIN = 3;

const recent = new Recent(8);

function readQuestion(tier: number, rnd: Rnd): Question {
  const l = readLang;
  const passage = passageFor(tier, rnd, recent.items, l);
  recent.add(passage.text);
  const words = splitWords(passage.text);
  const device = listening.mode === 'device';
  const clips = passage.pieces.map((p) => inLang(l, l === 'af' || passage.kind === 'sentence' || passage.kind === 'paragraph' ? p : wordClip(p)));
  let line: HTMLElement;
  const spans: HTMLButtonElement[] = [];

  const draw = (statuses: readonly WordStatus[]) => {
    spans.forEach((s, i) => s.classList.toggle('lit', statuses[i] === 'read' || statuses[i] === 'unsure'));
  };

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    let phase: 'idle' | 'listening' | 'checking' | 'again' | 'hearing' | 'done' = 'idle';
    let statuses: WordStatus[] = words.map(() => 'pending');
    let said = '';
    let restarts = 0;
    let startedAt = 0;
    let gone = false;
    const publish = () => {
      testHook().read = { mode: listening.mode, phase, words, statuses: [...statuses], again: spans.map((s) => s.classList.contains('again')), text: passage.text };
    };
    const setPhase = (p: typeof phase) => {
      phase = p;
      host.dataset.phase = p;
      publish();
    };
    const light = (list: readonly WordStatus[]) => {
      statuses = [...list];
      draw(statuses);
      publish();
    };

    const status = h('p', { class: 'read-status', 'aria-live': 'polite' }, '');
    const mic = button('read-mic', () => void onMic(), pic('studio-microphone'));
    mic.dataset.action = 'read-mic';
    mic.setAttribute('aria-label', t('readAsk'));
    const done = button('primary read-done', () => void onDone(), t('readDone'));
    done.dataset.action = 'read-done';
    const row = h('div', { class: 'read-actions' }, device ? mic : null, done);
    host.append(status, row);
    if (device) status.textContent = '';

    // the child can touch any word to hear it
    // a touched word is said on its own (in Afrikaans the voice has the whole line, not every word of it: the line is said)
    spans.forEach((s) => s.addEventListener('click', () => { if (phase !== 'listening') void say(l === 'en' ? [inLang('en', wordClip(s.textContent ?? ''))] : clips); }));

    // ---- listening on the tablet
    const onEvent = (e: speech.SpeechEvent) => {
      if (gone || phase !== 'listening') return;
      if (e.type === 'partial' || e.type === 'final') {
        const text = e.type === 'final' ? (said = `${said} ${e.text ?? ''}`.trim()) : `${said} ${e.text ?? ''}`;
        light(alignWords(words, heardWords(text), true));
        if (statuses.every((s) => s === 'read' || s === 'unsure')) void finishReading();
      } else if (e.type === 'end') {
        const last = statuses[statuses.length - 1];
        const reachedEnd = last === 'read' || last === 'unsure';
        if (!reachedEnd && restarts < 3 && said) {
          restarts++;
          void speech.start('en', onEvent, listening.tag);
        } else void finishReading();
      } else if (e.type === 'error') {
        // the tablet cannot listen after all: carry on without it
        listening = { ...listening, mode: 'fallback' };
        mic.hidden = true;
        status.textContent = '';
        setPhase('idle');
        void speech.release();
      }
    };

    async function onMic() {
      if (ctl.locked || phase === 'checking' || phase === 'again' || phase === 'hearing') return;
      if (phase === 'listening') {
        void finishReading();
        return;
      }
      said = '';
      restarts = 0;
      light(words.map(() => 'pending'));
      mic.classList.add('on');
      status.textContent = t('readListening');
      startedAt = Date.now();
      setPhase('listening');
      await speech.start('en', onEvent, listening.tag);
    }

    /** "I read it": with the microphone, this ends the listening; without, the voice reads it to compare. */
    async function onDone() {
      if (ctl.locked || phase === 'checking' || phase === 'again' || phase === 'hearing') return;
      if (phase === 'listening') {
        void finishReading();
        return;
      }
      await compare(false);
    }

    async function finishReading() {
      if (phase !== 'listening') return;
      setPhase('checking');
      mic.classList.remove('on');
      status.textContent = '';
      await speech.stop();
      await speech.release();
      if (gone) return;
      if (!said.trim()) {
        // nothing was heard (a quiet reader, or a tablet that heard nothing): the voice reads it to compare
        await compare(false);
        return;
      }
      const final = alignWords(words, heardWords(said));
      light(final);
      const fluency = summarise(final, Date.now() - startedAt);
      testHook().readFluency = fluency;
      const left = missed(final);
      if (left.length === 0) {
        await celebrate([]);
        return;
      }
      setPhase('again');
      ctl.struggled();
      for (const i of left.slice(0, MAX_AGAIN)) {
        if (gone) return;
        spans[i].classList.add('again');
        publish();
        await say([t('readTryWord'), inLang('en', wordClip(words[i]))]);
        const heard = await listenForWord(words[i]);
        spans[i].classList.remove('again');
        // heard now, or simply shown as helped: a word that is offered again is never a failure
        statuses[i] = heard ? 'read' : 'unsure';
        spans[i].classList.add('lit');
        if (!heard) spans[i].classList.add('helped');
        sfx('tap');
        publish();
      }
      // words beyond the few offered again are read to the child
      const rest = left.slice(MAX_AGAIN);
      if (rest.length) {
        for (const i of rest) {
          statuses[i] = 'unsure';
          spans[i].classList.add('lit', 'helped');
        }
        publish();
        await say(clips);
      }
      await celebrate([]);
    }

    /** Listens for one word: true when it was heard. */
    function listenForWord(word: string): Promise<boolean> {
      return new Promise((resolve) => {
        let text = '';
        let over = false;
        const end = (ok: boolean) => {
          if (over) return;
          over = true;
          clearTimeout(timer);
          void speech.stop().then(() => speech.release());
          resolve(ok);
        };
        const timer = window.setTimeout(() => end(heardWord(word, text)), WORD_LISTEN_MS);
        void speech.start('en', (e) => {
          if (e.type === 'partial' || e.type === 'final') {
            text = e.text ?? '';
            if (heardWord(word, text)) end(true);
          } else if (e.type === 'end' || e.type === 'error') end(heardWord(word, text));
        }, listening.tag);
      });
    }

    /** The voice reads the whole text with the words lighting up one by one. */
    async function compare(listenedFor: boolean) {
      setPhase('hearing');
      mic.classList.remove('on');
      light(words.map(() => 'pending'));
      spans.forEach((s) => s.classList.remove('lit'));
      status.textContent = t('readHearIt');
      const lighting = (async () => {
        for (let i = 0; i < words.length; i++) {
          if (gone) return;
          statuses[i] = 'read';
          spans[i].classList.add('lit');
          publish();
          await wait(WORD_MS);
        }
      })();
      await Promise.all([say([t('readHearIt'), ...clips]), lighting]);
      status.textContent = '';
      if (listenedFor) ctl.struggled();
      await celebrate([]);
    }

    async function celebrate(extra: string[]) {
      if (gone) return;
      setPhase('done');
      line.classList.add('done');
      mic.hidden = true;
      done.hidden = true;
      ctl.right(extra);
    }

    publish();
    return {
      reveal() {
        gone = true;
        void speech.release();
        light(words.map(() => 'read'));
        spans.forEach((s) => s.classList.add('lit'));
      },
    };
  };

  return {
    show(host) {
      line = h('p', { class: `read-line read-${passage.kind}`, lang: l });
      words.forEach((w, i) => {
        const s = h('button', { class: 'rword', type: 'button', 'data-w': i }, w);
        spans.push(s);
        line.append(s);
      });
      const stage = h('div', { class: 'read-stage' });
      const top = h('div', { class: 'read-top' });
      if (passage.pic) top.append(h('span', { class: 'read-pic' }, pic(passage.pic)));
      if (passage.sound) top.append(h('span', { class: 'read-sound', 'data-sound': passage.sound }, passage.sound));
      top.append(speaker(() => clips, 'read-hear'));
      stage.append(top, line);
      host.append(stage);
    },
    say: [t(device ? 'readAsk' : 'readAskNoMic')],
    answer: { kind: 'custom', key: `read:${passage.kind}:${words.join('|')}`, mount },
    explain: clips,
    seconds: 60,
  };
}

// Reading that nobody listened to ("I read it" without a microphone) is taken on trust, but cannot earn the third star.
export const readAloudQuiz: QuizSpec = { game: 'readaloud', bands: READALOUD_BANDS, untimed: true, starCap: () => (listening.mode === 'device' ? 3 : 2), make: (tier, rnd) => readQuestion(tier, rnd) };

/** What a parent is told before Android asks about the microphone. */
function explainScreen(): Screen {
  const allow = button('primary', async () => {
    const ok = await speech.requestMicrophone();
    if (!ok) localStorage.setItem(CHOICE_KEY, 'off');
    else localStorage.removeItem(CHOICE_KEY);
    replace('/game/readaloud');
  }, ui('micAllow'));
  allow.dataset.action = 'mic-allow';
  const no = button('', () => {
    localStorage.setItem(CHOICE_KEY, 'off');
    replace('/game/readaloud');
  }, ui('micNo'));
  no.dataset.action = 'mic-no';
  const el = h('main', { class: 'screen mic-explain' },
    h('header', { class: 'topbar' }, h('div', { class: 'bar-side' }, backButton()), h('div', { class: 'bar-mid' }), h('div', { class: 'bar-side right' })),
    h('div', { class: 'mic-card' },
      pic('studio-microphone', 'mic-pic'),
      h('h1', {}, ui('micTitle')),
      h('p', { class: 'mic-text' }, ui('micText')),
      h('div', { class: 'mic-buttons' }, allow, no)));
  return { el };
}

function choiceOff(): boolean {
  try {
    return localStorage.getItem(CHOICE_KEY) === 'off';
  } catch {
    return false;
  }
}

/** Opens the game: with listening if the tablet can, after the parent has been told what it means. */
export async function openReadAloud(): Promise<Screen> {
  readLang = readingLanguage();
  const avail: speech.Availability = readLang === 'en' ? await speech.isAvailable('en') : { ok: false, needsPermission: false };
  if (avail.ok && !choiceOff()) {
    if (avail.needsPermission) return explainScreen();
    listening = { mode: 'device', tag: avail.tag, offered: false };
  } else {
    listening = { mode: 'fallback', offered: avail.ok };
  }
  const screen = await quizScreen(readAloudQuiz);
  if (listening.mode === 'fallback') {
    const reason = readLang !== 'en' ? 'language' : avail.ok ? 'chosen' : avail.reason ?? 'no-plugin';
    testHook().readMode = { mode: 'fallback', reason, lang: readLang };
    // a tablet that could listen but was told not to: a parent can change their mind
    if (avail.ok && choiceOff()) {
      const again = button('mic-again', () => {
        localStorage.removeItem(CHOICE_KEY);
        replace('/game/readaloud');
      }, ui('micAgain'));
      again.dataset.action = 'mic-again';
      screen.el.append(h('div', { class: 'mic-again-row' }, again));
    }
    // listening was not possible although a speech recogniser exists: say why, for the parent
    if (!avail.ok && (avail.reason === 'no-pack' || avail.reason === 'old-android')) screen.el.append(h('p', { class: 'mic-note' }, ui('micNoPack')));
  } else testHook().readMode = { mode: 'device', tag: listening.tag, lang: readLang };
  const dispose = screen.dispose;
  return {
    el: screen.el,
    dispose() {
      dispose?.();
      stopVoice();
      void speech.release();
    },
  };
}

export type { Passage };
