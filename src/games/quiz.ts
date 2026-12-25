// The question games (counting, sums, patterns) all work the same way:
// a round of questions, a gentle hint and a second try after a mistake,
// stars at the end, and questions that get harder or easier with how the
// child is doing. At the challenge level a clock runs and there is a score
// to beat.
import { back, go, replace, state, type Screen } from '../app';
import { getProgress, type RoundSaved } from '../db';
import { t, ui } from '../i18n';
import { PASS_STARS, levelsIn, isOlder, type Challenge, clockFactor, isTimed, levelClock, nextTier, pickTier, roundLength, roundStars, tierAt, tierRange, type Level, type TierBands } from '../levels';
import { takePlayContext } from './levelplay';
import { sfx } from '../sfx';
import { say, stopVoice } from '../voice/player';
import { button, h, icon, pic, shuffle, wait } from '../ui/dom';
import { numberPad, speaker, topBar, type Pad } from '../ui/common';
import { hook as testHook } from '../hook';
import { attachReader, givesAway, type ReadItem, type Reader } from '../ui/readopts';
import { level, oneOf, showResults, storeRound } from './common';

export interface Option {
  text?: string;
  pic?: string;
  /** something drawn: a clock face, a shape, a group of things */
  draw?: () => Node;
  /** a clip said when the option is tapped (the word of a picture, the sound of a letter) */
  say?: string;
  /**
   * a clip that is read to a child who cannot read the options yet (src/ui/readopts.ts); without it the option is
   * read by its `say`, or else by its text (a number, a word). Does not make the option speak when it is tapped.
   */
  read?: string;
  /** the written answer is the point of the game (reading a story): never read out, whatever the parents chose, and no speaker */
  silent?: boolean;
}

/** What a game with its own way of answering (letter tiles) is given to report back with. */
export interface AnswerCtl {
  /** the answer is right; `clips` are said before the praise */
  right(clips?: string[]): void;
  /** a mistake: a gentle hint the first time, the answer is shown after the second; `clips` say what went wrong */
  wrong(clips?: string[]): void;
  /** true once the question is over (answered, shown, or out of time) */
  readonly locked: boolean;
  /** true when the clock is running: no time for speeches */
  readonly timed: boolean;
  /** the question took a lot of trying (a long way round in a maze): it no longer counts as right at the first try */
  struggled(): void;
  /** a hint was given: what is paid for this question shrinks to this share (1 = all of it; 0.7 = 30% less) */
  discount(factor: number): void;
  /** found more than was asked: this many extra points are paid at the end of the round */
  bonus(points: number): void;
}

export interface CustomView {
  /** shows the right answer */
  reveal(): void;
}

export type Answer =
  | { kind: 'choice'; options: Option[]; correct: number; cls?: string }
  | { kind: 'number'; value: number }
  | { kind: 'custom'; key: string; mount(host: HTMLElement, ctl: AnswerCtl): CustomView };

export interface Question {
  /** draws the question */
  show(host: HTMLElement): void;
  /** clips that ask the question */
  say: string[];
  /** clips that even the oldest hear at every question (the word to spell) */
  sayEach?: string[];
  answer: Answer;
  /** clips that tell the answer after two wrong tries */
  explain?: string[];
  /** seconds on the clock at the challenge level (for a drill: the time that earns the whole speed bonus) */
  seconds?: number;
  /** runs when the answer is shown after two wrong tries (a worked hint) */
  onReveal?: () => void;
  /** milliseconds more that the shown answer stays on the screen */
  linger?: number;
  /** a note shown after the answer (right or shown), with a button to go on: why it is so (not with the clock) */
  note?: (right: boolean) => Node | string | null;
}

export type Rnd = () => number;

export interface QuizSpec {
  game: string;
  /** what the stars and the step are kept under; without it, the age level (a times table has its own) */
  item?: string;
  bands: TierBands;
  /** questions in a round, for games whose questions take long (a maze); otherwise it goes by age */
  length?: (level: Level) => number;
  /** never against the clock (the questions about a story) */
  untimed?: boolean;
  /** the most stars a round can earn (reading that nobody listened to: two) */
  starCap?: () => 1 | 2 | 3;
  /**
   * A speed drill: a friendly clock counts up (never a time limit), the answer is not spoken
   * about at length, and a quick right answer earns a few more points. The score is kept as a personal best.
   */
  drill?: boolean;
  /** a wrong answer is not tried again: the right one is shown (and told) and the next question comes */
  oneTry?: boolean;
  /** the round counts as this level of a map (and pays as this setting), outside the usual way of choosing a level */
  level?: { n: number; setting: Challenge };
  /** clips said once, before the first question */
  intro?: string[];
  /** runs after the round is stored, before the panel is shown (the daily challenge adds its streak reward here) */
  afterRound?: (saved: RoundSaved) => Promise<void>;
  /** a button "on to the next one" on the panel at the end */
  next?: () => void;
  /** what "again" does, when it is not simply another round (a story is read again first) */
  again?: () => void;
  /**
   * Makes the next question. When a question that went wrong comes back at the
   * end of the round, `again` is the place in the round where it was asked.
   */
  make(tier: number, rnd: Rnd, level: Level, again?: number): Question;
}

interface Hook {
  game: string;
  index: number;
  total: number;
  tier: number;
  /** the step of difficulty with its fraction */
  exact: number;
  kind: 'choice' | 'number' | 'custom';
  /** index of the right option, the right number, or the word to build */
  correct: number | string;
  timed: boolean;
  finished: boolean;
}

export function quizScreen(spec: QuizSpec): Promise<Screen> {
  return (async () => {
    // A round started from the map of levels has its own setting and level.
    const mapped = takePlayContext(spec.game);
    const lv = mapped ? { age: state.profile!.age, challenge: mapped.setting } : spec.level ? { age: state.profile!.age, challenge: spec.level.setting } : level();
    const p = state.profile!;
    const range = tierRange(spec.bands, lv);
    const item = spec.item ?? lv.age;
    const progress = mapped ? undefined : await getProgress(p.id, spec.game, item);
    // The automatic tests can ask for a step directly, to look at every one of them.
    const asked = Number(testHook().tier);
    const tier = asked > 0 ? asked : mapped ? tierAt(spec.bands, lv.age, mapped.setting, mapped.level) : Math.min(range.max, Math.max(range.min, progress?.tier ?? range.start));
    const timed = !spec.untimed && isTimed(lv, state.settings.timers);
    const base = spec.length ? spec.length(lv) : roundLength(lv.age);
    let startedAt = Date.now();
    const drill = !!spec.drill;
    /** a clock runs, or a drill counts the points of its speed */
    const scored = timed || drill;
    const rnd: Rnd = Math.random;
    let questionAt = startedAt;

    let index = 0;
    let total = base;
    let extra = 0;
    /** the places in the round of the questions that come back at the end */
    const missed: number[] = [];
    /** what has been asked this round, so that nothing comes twice (a missed question coming back at the end excepted) */
    const seenBefore = new Set<string>();
    let firstTry = 0;
    let bonusPoints = 0;
    let score = 0;
    let tries = 0;
    let slipped = false;
    /** the share of the pay that is left for this question (hints take some away) */
    let credit = 1;
    let locked = false;
    let disposed = false;
    let over = false;
    let current: Question;
    // The app put away (a phone call, the Home button): the clocks wait, so that coming back never costs the child the question.
    let hiddenAt = 0;
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') hiddenAt = Date.now();
      else if (hiddenAt) {
        const away = Date.now() - hiddenAt;
        hiddenAt = 0;
        startedAt += away;
        questionAt += away;
        if (deadline > 0) deadline += away;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    /** reads the options aloud (Grade 1 and as the parents choose) */
    let reading: Reader | null = null;
    const stopReading = () => {
      reading?.cancel();
      reading = null;
    };
    let clock = 0;
    let deadline = 0;
    let saidTimeUp = false;

    const dots = h('div', { class: 'progress-dots' });
    const stage = h('div', { class: 'q-stage' });
    const answers = h('div', { class: 'q-answers' });
    const clockBar = h('div', { class: 'clock', hidden: !timed }, h('div', { class: 'clock-fill' }));
    const scoreEl = h('span', { class: 'q-score', hidden: !scored, 'data-label': ui('score') }, '0');
    const drillClock = h('span', { class: 'drill-clock', hidden: !drill, 'aria-label': t('drillTime') }, pic('stopwatch'), h('b', {}, '0:00'));
    const drillTick = drill ? setInterval(() => {
      if (over || disposed) return;
      const s = Math.floor((Date.now() - startedAt) / 1000);
      drillClock.lastElementChild!.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }, 500) : 0;
    const el = h('main', { class: `screen quiz quiz-${spec.game}` },
      topBar({ back, right: [drillClock, scoreEl, speaker(() => current?.say ?? [])] }),
      dots,
      clockBar,
      h('div', { class: 'q-body' }, stage, answers));

    const hook = (): Hook => ({
      game: spec.game,
      index,
      total,
      tier: Math.round(tier),
      exact: tier,
      kind: current.answer.kind,
      correct: current.answer.kind === 'choice' ? current.answer.correct : current.answer.kind === 'number' ? current.answer.value : current.answer.key,
      timed,
      finished: false,
    });
    const setHook = (v: Hook | null) => {
      testHook().q = v;
    };

    const drawDots = () => {
      dots.replaceChildren();
      for (let i = 0; i < total; i++) dots.append(h('span', { class: i < index ? 'dot done' : i === index ? 'dot now' : 'dot' }));
    };

    /** The middle age group gets twice as long as the question says. */
    const secondsOf = () => (current.seconds ?? 20) * (lv.age === '2-3' ? 2 : 1) * clockFactor(lv.challenge) * (mapped ? levelClock(mapped.level) : 1);

    const stopClock = () => {
      cancelAnimationFrame(clock);
      clock = 0;
    };
    const startClock = (seconds: number) => {
      stopClock();
      if (!timed) return;
      const fill = clockBar.firstElementChild as HTMLElement;
      const length = seconds * 1000;
      deadline = Date.now() + length;
      let lastTick = 4;
      const frame = () => {
        if (disposed || locked) return;
        const left = deadline - Date.now();
        fill.style.transform = `scaleX(${Math.max(0, left / length)})`;
        clockBar.classList.toggle('low', left < 4000);
        const whole = Math.ceil(left / 1000);
        if (whole <= 3 && whole < lastTick && whole > 0) {
          lastTick = whole;
          sfx('tick');
        }
        if (left <= 0) {
          void reveal(true);
          return;
        }
        clock = requestAnimationFrame(frame);
      };
      clock = requestAnimationFrame(frame);
    };

    function showQuestion() {
      const back = index >= base ? missed[index - base] : undefined;
      let signature = '';
      for (let tries = 0; tries < 12; tries++) {
        current = spec.make(mapped ? pickTier(tier, rnd, range.max) : Math.round(tier), rnd, lv, back);
        signature = JSON.stringify([current.say, current.answer]);
        if (back !== undefined || !seenBefore.has(signature)) break;
      }
      seenBefore.add(signature);
      tries = 0;
      slipped = false;
      credit = 1;
      testHook().credit = 1;
      locked = false;
      questionAt = Date.now();
      stopReading();
      stage.replaceChildren();
      answers.replaceChildren();
      current.show(stage);
      drawAnswers();
      drawDots();
      setHook(hook());
      // The youngest hear every question; older children hear the first and can tap the speaker.
      let said: Promise<void> = Promise.resolve();
      if (index === 0 && spec.intro) said = say([...spec.intro, ...current.say], { after: true });
      else if (!isOlder(lv.age) || index === 0) said = say(current.say, { after: index === 0 });
      else if (current.sayEach) said = say(current.sayEach);
      // the options are read after the question (one common path for every game that has options)
      if (current.answer.kind === 'choice') {
        const items: ReadItem[] = current.answer.options.map((o, i) => ({
          el: answers.children[i] as HTMLElement,
          clips: o.silent ? [] : o.read ? [o.read] : o.say ? [o.say] : o.text ? [o.text] : [],
        }));
        // (never when the names of the options would give the answer away: "where is the boat?" and then "boat")
        const asked = [...current.say, ...(current.sayEach ?? [])];
        reading = givesAway(asked, items.map((x) => x.clips), current.answer.correct) ? null : attachReader(items, said);
      }
      startClock(secondsOf());
    }

    let pad: Pad | null = null;
    let custom: CustomView | null = null;
    const ctl: AnswerCtl = {
      right: (clips) => void right(clips),
      wrong: (clips) => void wrong(clips),
      get locked() {
        return locked || disposed;
      },
      timed,
      struggled: () => {
        slipped = true;
      },
      bonus: (points) => {
        bonusPoints += Math.max(0, points);
      },
      discount: (factor) => {
        credit = Math.min(credit, factor);
        slipped = true;
        testHook().credit = credit;
      },
    };
    function drawAnswers() {
      const a = current.answer;
      pad = null;
      custom = null;
      if (a.kind === 'custom') {
        answers.className = 'q-answers custom';
        custom = a.mount(answers, ctl);
      } else if (a.kind === 'choice') {
        answers.className = `q-answers choices n${a.options.length} ${a.cls ?? ''}`.trim();
        a.options.forEach((o, i) => {
          const b = button(o.draw ? 'option drawn' : o.pic ? 'option with-pic' : 'option', () => void choose(i, b, o.say ? [o.say] : []), o.draw ? o.draw() : null, o.pic ? pic(o.pic) : null, o.text ? h('span', {}, o.text) : null);
          b.dataset.option = String(i);
          answers.append(b);
        });
      } else {
        answers.className = 'q-answers typed';
        const box = h('div', { class: 'answer-box', 'aria-live': 'polite' }, '?');
        pad = numberPad({
          maxDigits: Math.max(2, String(a.value).length + 1),
          ok: true,
          onChange: (digits) => {
            box.textContent = digits || '?';
            box.classList.remove('wrong');
          },
          onDone: (digits) => void typed(Number(digits), box),
        });
        answers.append(box, pad.el);
      }
    }

    async function choose(i: number, b: HTMLButtonElement, clips: string[]) {
      if (locked || current.answer.kind !== 'choice') return;
      stopReading();
      if (i === current.answer.correct) {
        b.classList.add('right');
        await right(clips);
      } else {
        b.classList.add('wrong');
        b.disabled = true;
        await wrong(clips);
      }
    }

    async function typed(value: number, box: HTMLElement) {
      if (locked || current.answer.kind !== 'number') return;
      if (value === current.answer.value) {
        box.classList.add('right');
        await right();
      } else {
        box.classList.add('wrong');
        await wrong();
        if (!locked) setTimeout(() => pad?.clear(), 500);
      }
    }

    /** The note of a question (why it is so), until the child goes on. */
    let closeNote: (() => void) | null = null;
    function showNote(good: boolean): Promise<void> {
      const content = current.note?.(good);
      if (!content || timed || disposed) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => {
          closeNote = null;
          box.remove();
          resolve();
        };
        const go = button('pill primary q-note-next', done, icon('next'));
        go.setAttribute('aria-label', ui('deepWhyNext'));
        go.dataset.action = 'note-next';
        const box = h('div', { class: `q-note ${good ? 'good' : 'bad'}`, 'data-note': good ? 'right' : 'shown' }, h('div', { class: 'q-note-text' }, content), go);
        closeNote = done;
        answers.append(box);
        box.scrollIntoView({ block: 'nearest' });
      });
    }

    async function right(clips: string[] = []) {
      if (locked) return;
      locked = true;
      stopReading();
      stopClock();
      sfx('right');
      if (tries === 0 && !slipped) firstTry++;
      if (scored) {
        // against the clock: the time that is left; in a drill: the time that was not needed (never less than nothing)
        const bonus = timed
          ? Math.round((5 * Math.max(0, deadline - Date.now())) / (secondsOf() * 1000))
          : Math.round(5 * Math.max(0, 1 - (Date.now() - questionAt) / ((current.seconds ?? 10) * 1000)));
        score += Math.round((tries === 0 && !slipped ? 10 + bonus : 5) * credit);
        scoreEl.textContent = String(score);
      }
      // Against the clock there is no time for a speech; the sound says it.
      // (Without the voice - switched off, or not unlocked yet - the right answer
      // still stays on the screen for a moment before the next question comes.)
      if (timed || drill) await wait(drill ? 600 : 450);
      else if (current.note) void say([...clips, oneOf('praise')]);
      else await Promise.all([Promise.race([say([...clips, oneOf('praise')]), wait(1600 + 1300 * clips.length)]), wait(900)]);
      await showNote(true);
      await advance();
    }

    async function wrong(clips: string[] = []) {
      if (locked) return;
      tries++;
      sfx('oops');
      if (tries >= 2 || spec.oneTry) {
        await reveal(false);
        return;
      }
      if (!timed) void say([...clips, oneOf('tryAgain')]);
    }

    /** Shows the answer: after two wrong tries, or when the clock has run out. */
    async function reveal(timeUp: boolean) {
      if (locked) return;
      locked = true;
      stopReading();
      stopClock();
      const a = current.answer;
      if (a.kind === 'custom') custom?.reveal();
      else if (a.kind === 'choice') {
        [...answers.children].forEach((c, i) => {
          (c as HTMLButtonElement).disabled = true;
          if (i === a.correct) c.classList.add('right', 'shown');
        });
      } else {
        pad?.setEnabled(false);
        const box = answers.querySelector('.answer-box')!;
        box.textContent = String(a.value);
        box.classList.remove('wrong');
        box.classList.add('right', 'shown');
      }
      // A question that went wrong comes back once more at the end, with new numbers.
      if (!spec.oneTry && extra < (base >= 5 ? 2 : 1)) {
        extra++;
        total++;
        missed.push(index);
        drawDots();
      }
      current.onReveal?.();
      const clips = timeUp && !saidTimeUp ? [t('timeUp'), ...(current.explain ?? [])] : (current.explain ?? []);
      if (timeUp) saidTimeUp = true;
      await Promise.race([say(clips), wait(4000)]);
      if (!current.note) await wait((timed ? 700 : 1100) + (current.linger ?? 0));
      await showNote(false);
      await advance();
    }

    async function advance() {
      if (disposed) return;
      index++;
      if (index < total) {
        showQuestion();
        return;
      }
      await finish();
    }

    async function finish() {
      stopClock();
      clearInterval(drillTick);
      stopVoice();
      const result = { firstTry: Math.min(firstTry, base), total: base };
      const earned = Math.min(roundStars(result, lv.challenge), spec.starCap?.() ?? 3) as 1 | 2 | 3;
      const f = {
        game: spec.game,
        item,
        stars: earned,
        tier: Math.round(tier),
        nextTier: mapped ? undefined : nextTier(tier, result, range, lv.challenge),
        level: mapped?.level ?? spec.level?.n,
        setting: spec.level?.setting,
        total: base,
        firstTry: result.firstTry,
        score: scored ? score : undefined,
        extra: bonusPoints || undefined,
        startedAt,
      };
      const saved = await storeRound(f);
      await spec.afterRound?.(saved);
      if (disposed) return;
      stage.replaceChildren();
      answers.replaceChildren();
      dots.replaceChildren();
      clockBar.hidden = true;
      over = true;
      setHook({ ...hook(), finished: true });
      if (mapped) {
        // the map of levels: with enough stars the next level opens, and the way on is "next"
        const passedNow = earned >= PASS_STARS;
        const nextLevel = mapped.level + 1;
        const last = levelsIn(mapped.setting);
        const play = (n: number) => replace(`/game/${spec.game}/play/${mapped.setting}/${n}`);
        showResults(stage, f, saved, {
          again: () => play(mapped.level),
          back,
          next: passedNow ? () => (nextLevel > last ? replace(`/game/${spec.game}`) : play(nextLevel)) : undefined,
          nextName: nextLevel > last ? undefined : ui('nextLevel'),
        }, h('p', { class: `level-line ${passedNow ? 'passed' : 'again'}`, 'data-level': mapped.level, 'data-passed': passedNow ? 1 : 0, 'data-next': passedNow ? Math.min(nextLevel, last + 1) : mapped.level },
          passedNow ? ui('levelPassed', { n: mapped.level }) : ui('levelTryAgain', { n: mapped.level })));
        return;
      }
      // a story of the Bible map: with enough stars the next story opens
      const storyPassed = spec.level ? earned >= PASS_STARS : true;
      showResults(stage, f, saved, {
        again: spec.again ?? (() => go(spec.item ? `/game/${spec.game}/${spec.item}` : `/game/${spec.game}`)),
        back,
        next: storyPassed ? spec.next : undefined,
      }, spec.level ? h('p', { class: `level-line ${storyPassed ? 'passed' : 'again'}`, 'data-passed': storyPassed ? 1 : 0 }, ui(storyPassed ? 'storyPassed' : 'storyAgain')) : undefined);
    }

    showQuestion();
    return {
      el,
      dispose() {
        disposed = true;
        document.removeEventListener('visibilitychange', onVisibility);
        stopReading();
        clearInterval(drillTick);
        stopClock();
        closeNote?.();
        // A question that is left is not read out any further.
        if (!over) stopVoice();
        setHook(null);
      },
    };
  })();
}

/** Mixes the options and says where the right one ended up. */
export function mixOptions(rightOption: Option, others: Option[], rnd: Rnd): { options: Option[]; correct: number } {
  const options = shuffle([rightOption, ...others], rnd);
  return { options, correct: options.indexOf(rightOption) };
}

