// "Read the answers aloud": a child in Grade 1 cannot read the options of a question yet, so after the
// question has been said the voice reads each option in turn (a short pause between, the option that is
// being read lights up), and every option has a small speaker to hear it again without answering.
//
// The reading never delays an answer: tapping an option cancels it at once. Everything that is read is a
// clip of the recorded voice (an option with no clip is skipped without a sound or a warning).
//
// Two layers: `createReader` is the plain sequencing (no screen, no voice: it is tested with fake timers),
// `attachReader` joins it to the options of a question on the screen.
import { state } from '../app';
import { ui } from '../i18n';
import { canSay, heardCount, say, stopVoice, voiceEnabled, voiceEpoch } from '../voice/player';
import { h, icon } from './dom';

/** The parents' setting: Always / Grades 1–3 only / Off. */
export type ReadMode = 'always' | 'young' | 'off';
export const READ_MODES: ReadMode[] = ['always', 'young', 'off'];
export const DEFAULT_READ_MODE: ReadMode = 'young';

/** How much the child can read on their own. */
export type Reach = 'one' | 'young' | 'older';

/**
 * THE ONE PLACE that knows how the level of the child is stored. Grade 1 cannot read yet; Grades 2–3 are
 * still learning; the rest read. (The levels used to be the age bands 3–5 / 6–8 / 9–11; the grade bands
 * '1', '2-3', '4-5', '6-7' are understood too, so renaming the bands only touches this table.)
 */
const REACH_OF: Record<string, Reach> = { '1': 'one', '3-5': 'one', '2-3': 'young', '6-8': 'young' };

export function childReach(): Reach {
  return REACH_OF[String(state.profile?.age ?? '')] ?? 'older';
}

export const isGradeOne = (): boolean => childReach() === 'one';

export function readMode(): ReadMode {
  const m = state.settings.readAnswers;
  return m === 'always' || m === 'off' ? m : DEFAULT_READ_MODE;
}

/** True when the options of a question are read to this child (the setting, and how much the child can read). */
export function readAnswersOn(mode: ReadMode = readMode(), reach: Reach = childReach()): boolean {
  return mode === 'always' || (mode === 'young' && reach !== 'older');
}

/** True when a lesson page is read out as soon as it opens: Grade 1, unless the parents switched reading off. */
export function readPagesOn(mode: ReadMode = readMode(), reach: Reach = childReach()): boolean {
  return mode !== 'off' && reach === 'one';
}

// ----- answers that would be given away -----

const plain = (clip: string): string => ` ${clip.replace(/^@(af|en):/, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const bare = (clip: string): string => plain(clip).replace(/^ (?:die|’?n|'n|the|a|an) (?=\S)/, ' ');

/**
 * True when reading the options would tell the child the answer: the question names the thing ("Where is the boat?")
 * and the right option is called just that, so that hearing "boat" is enough. Then nothing is read and no option gets a
 * speaker. (A question that names more than one of its options, as in "Is a bat a bird or a mammal?", gives nothing away.)
 */
export function givesAway(question: readonly string[], options: ReadonlyArray<readonly string[]>, correct: number): boolean {
  const asked = plain(question.map((q) => plain(q)).join(' '));
  const right = bare((options[correct] ?? []).join(' '));
  if (!right.trim() || !asked.includes(right)) return false;
  // (a sum names numbers: in "1 times 5" the 5 is not a hint, it is part of the sum)
  if (/^\d+$/.test(right.trim()) && (asked.match(/\d+/g) ?? []).length > 1) return false;
  // what is left without the right answer: "alarm clock" does not also name the clock beside it
  const rest = asked.split(right).join(' | ');
  return options.every((o, i) => {
    const other = bare(o.join(' '));
    return i === correct || !other.trim() || !rest.includes(other);
  });
}

// ----- the sequence -----

/** The pause between two options, in milliseconds. */
export const READ_GAP = 400;

export interface ReadRow {
  /** the clips of this option (none: it is skipped) */
  clips: string[];
  /** lights the option up (or not) */
  mark(on: boolean): void;
}

export interface ReadDeps {
  /** says the clips; says whether they were really heard (false: cut off by something else, or nothing to hear) */
  say(clips: string[]): Promise<boolean>;
  /** tells the voice to be quiet (called only while an option is being read) */
  stop(): void;
  gap?: number;
}

export interface Reader {
  /** reads the options in turn, once `after` (the question) has been said */
  start(after?: Promise<unknown>): Promise<void>;
  /** reads one option again, without answering; the reading that was going on does not go on */
  replay(i: number): Promise<void>;
  /** stops reading (an answer was given, the question is over, the screen was left) */
  cancel(): void;
  readonly reading: boolean;
}

export function createReader(rows: ReadRow[], deps: ReadDeps): Reader {
  let run = 0;
  let voiceTurn = 0;
  /** the option being read now (-1: none) */
  let now = -1;
  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

  async function speak(i: number): Promise<boolean> {
    const mine = ++voiceTurn;
    now = i;
    rows[i].mark(true);
    try {
      return await deps.say(rows[i].clips);
    } finally {
      if (voiceTurn === mine) now = -1;
      rows[i].mark(false);
    }
  }

  const reader: Reader = {
    async start(after) {
      const mine = ++run;
      await after;
      for (let i = 0; i < rows.length; i++) {
        if (mine !== run) return;
        if (rows[i].clips.length === 0) continue;
        const heard = await speak(i);
        if (mine !== run || !heard) return;
        await sleep(deps.gap ?? READ_GAP);
      }
    },
    async replay(i) {
      if (!rows[i]?.clips.length) return;
      reader.cancel();
      await speak(i);
    },
    cancel() {
      run++;
      if (now >= 0) {
        const i = now;
        now = -1;
        voiceTurn++;
        rows[i].mark(false);
        deps.stop();
      }
    },
    get reading() {
      return now >= 0;
    },
  };
  return reader;
}

// ----- on the screen -----

export interface ReadItem {
  /** the option on the screen (a button) */
  el: HTMLElement;
  /** what the voice says for it: the clips in the app's voice, like `say` of an option or its text */
  clips: string[];
}

/** The real voice for the sequence: heard only if nobody else spoke or stopped the voice meanwhile. */
const realDeps: ReadDeps = {
  async say(clips) {
    const before = heardCount();
    const epoch = voiceEpoch();
    await say(clips);
    return heardCount() > before && voiceEpoch() === epoch + 1;
  },
  stop: stopVoice,
};

/**
 * Joins the options of a question to a reader: adds the speaker to each option that can be said, and reads
 * them one after the other once `after` is done. Returns null when reading is off for this child.
 */
export function attachReader(items: ReadItem[], after: Promise<unknown>, deps: ReadDeps = realDeps): Reader | null {
  if (!readAnswersOn() || !voiceEnabled() || items.length === 0) return null;
  const rows: ReadRow[] = items.map((it) => ({ clips: [], mark: (on) => it.el.classList.toggle('reading', on) }));
  const reader = createReader(rows, deps);
  const ready = (async () => {
    // only what the voice has a clip for is read (the options of units made for older children have none). When it can say some
    // of the options but not all, it says none: the one option that is read could be the answer.
    const ok = await Promise.all(items.map((it) => Promise.all(it.clips.map((c) => canSay(c)))));
    if (items.some((it, i) => it.clips.length > 0 && !ok[i].some(Boolean))) return;
    items.forEach((it, i) => {
      rows[i].clips = it.clips.filter((_, k) => ok[i][k]);
      if (rows[i].clips.length) addSpeaker(it.el, () => void reader.replay(i));
    });
  })();
  // (started now, so that a cancel before the clips are known still counts)
  void reader.start(Promise.all([after, ready]));
  return reader;
}

function addSpeaker(el: HTMLElement, onTap: () => void): void {
  // (a span, not a button: an option is a button, and the layout of every game keeps its option as it was)
  const s = h('span', { class: 'opt-speak', role: 'button', 'aria-label': ui('readOption'), 'data-action': 'read-option' }, icon('speaker'));
  s.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    onTap();
  });
  el.classList.add('has-read');
  el.append(s);
  // The speaker is as big as the option can spare (at most ~13% of its area, never under 28px), so that it never
  // covers the middle of a small answer; a roomy option keeps the full-size one (see `speakerSize`).
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (r.width > 0) s.style.setProperty('--spk', `${speakerSize(el.offsetWidth, el.offsetHeight)}px`);
    }).observe(el);
  }
}

/** The side, in pixels, of the speaker of an option of this size: 28..46, and no more than ~13% of the option's area. */
export function speakerSize(width: number, height: number): number {
  return Math.max(28, Math.min(46, Math.floor(Math.sqrt(0.13 * width * height))));
}
