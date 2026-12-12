import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { READ_GAP, speakerSize, childReach, createReader, readAnswersOn, readPagesOn, type ReadDeps, type ReadRow } from '../src/ui/readopts';
import { state } from '../src/app';
import { COURSES } from '../src/content/deep/all';
import { COURSE_META } from '../src/content/deep';
import { LANGS } from '../src/i18n';
import { deepPhrases } from '../src/voice/deep-phrases';
import { phrasesFor } from '../src/voice/phrases';
import { ANSWERS_PACK, SHARED_FROM, hasAnswerClips, unitAnswers } from '../src/voice/answer-clips';
import { packOfUnit } from '../src/content/deep/meta';

/** options that "take 100 ms to say"; every event is written to a log */
function rig(n: number, ms = 100, clips: string[][] = Array.from({ length: n }, (_, i) => [`o${i}`])) {
  const log: string[] = [];
  const rows: ReadRow[] = clips.map((c, i) => ({ clips: c, mark: (on) => log.push(`${on ? '+' : '-'}${i}`) }));
  let stops = 0;
  let heard = true;
  /** what is being said now: a stop (or a newer clip) ends it at once, like the real voice */
  let cut: (() => void) | null = null;
  const deps: ReadDeps = {
    say: (c) => {
      cut?.();
      return new Promise((r) => {
        const t = setTimeout(() => { cut = null; log.push(`said ${c.join('/')}`); r(heard); }, ms);
        cut = () => { clearTimeout(t); cut = null; r(heard); };
      });
    },
    stop: () => { stops++; log.push('stop'); cut?.(); },
  };
  return { log, rows, deps, stops: () => stops, deaf: () => { heard = false; } };
}

describe('reading the options in turn', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('reads the options in order after the question, with a pause between, one lit at a time', async () => {
    const r = rig(3);
    const reader = createReader(r.rows, r.deps);
    let question!: () => void;
    const done = reader.start(new Promise<void>((res) => (question = res)));
    await vi.advanceTimersByTimeAsync(5000);
    expect(r.log).toEqual([]); // the question is still being said
    question();
    await vi.advanceTimersByTimeAsync(50);
    expect(r.log).toEqual(['+0']);
    await vi.advanceTimersByTimeAsync(100); // option 0 said
    expect(r.log).toEqual(['+0', 'said o0', '-0']);
    await vi.advanceTimersByTimeAsync(READ_GAP - 60); // still in the pause (option 0 was said 50 ms ago)
    expect(r.log.length).toBe(3);
    await vi.advanceTimersByTimeAsync(80);
    expect(r.log[3]).toBe('+1');
    await vi.advanceTimersByTimeAsync(2000);
    await done;
    expect(r.log.filter((x) => x.startsWith('said'))).toEqual(['said o0', 'said o1', 'said o2']);
    expect(r.log.filter((x) => x.startsWith('+'))).toEqual(['+0', '+1', '+2']);
    expect(r.stops()).toBe(0);
    expect(reader.reading).toBe(false);
  });

  it('skips options with nothing to say', async () => {
    const r = rig(3, 100, [['a'], [], ['c']]);
    const reader = createReader(r.rows, r.deps);
    const done = reader.start();
    await vi.advanceTimersByTimeAsync(3000);
    await done;
    expect(r.log.filter((x) => x.startsWith('said'))).toEqual(['said a', 'said c']);
  });

  it('an answer cancels at once: the lit option goes out, the voice is told to stop, nothing more is read', async () => {
    const r = rig(3);
    const reader = createReader(r.rows, r.deps);
    const done = reader.start();
    await vi.advanceTimersByTimeAsync(150 + READ_GAP); // option 0 said, option 1 being read
    expect(r.log.at(-1)).toBe('+1');
    expect(reader.reading).toBe(true);
    reader.cancel();
    expect(r.log.slice(-2)).toEqual(['-1', 'stop']);
    expect(reader.reading).toBe(false);
    await vi.advanceTimersByTimeAsync(5000);
    await done;
    expect(r.log.filter((x) => x.startsWith('+'))).toEqual(['+0', '+1']);
  });

  it('a cancel during the pause or during the question stops the rest without touching the voice', async () => {
    const r = rig(3);
    const reader = createReader(r.rows, r.deps);
    const done = reader.start();
    await vi.advanceTimersByTimeAsync(200); // in the pause after option 0
    reader.cancel();
    expect(r.stops()).toBe(0);
    await vi.advanceTimersByTimeAsync(5000);
    await done;
    expect(r.log.filter((x) => x.startsWith('+'))).toEqual(['+0']);

    const q = rig(2);
    const late = createReader(q.rows, q.deps);
    const d2 = late.start(new Promise((res) => setTimeout(res, 3000)));
    late.cancel(); // answered while the question is still being said
    await vi.advanceTimersByTimeAsync(10000);
    await d2;
    expect(q.log).toEqual([]);
    expect(q.stops()).toBe(0);
  });

  it('the speaker of an option reads it again without answering, and ends the reading that was going on', async () => {
    const r = rig(3);
    const reader = createReader(r.rows, r.deps);
    void reader.start();
    await vi.advanceTimersByTimeAsync(50); // option 0 is being read
    const again = reader.replay(2);
    expect(r.log).toContain('stop');
    await vi.advanceTimersByTimeAsync(150);
    await again;
    await vi.advanceTimersByTimeAsync(5000);
    expect(r.log.filter((x) => x.startsWith('said'))).toEqual(['said o2']);
    expect(r.log.at(-1)).toBe('-2');
    // and again, later, when nothing is going on: no stop is needed
    const before = r.stops();
    const third = reader.replay(1);
    await vi.advanceTimersByTimeAsync(150);
    await third;
    expect(r.stops()).toBe(before);
    expect(r.log.filter((x) => x.startsWith('said')).at(-1)).toBe('said o1');
  });

  it('stops the reading when the voice was cut off by something else (nothing was heard)', async () => {
    const r = rig(3);
    r.deaf();
    const reader = createReader(r.rows, r.deps);
    const done = reader.start();
    await vi.advanceTimersByTimeAsync(5000);
    await done;
    expect(r.log.filter((x) => x.startsWith('+'))).toEqual(['+0']);
  });
});

describe('who gets the options read', () => {
  const was = { profile: state.profile, settings: state.settings };
  afterEach(() => {
    state.profile = was.profile;
    state.settings = was.settings;
  });
  it('is on for Grade 1 and Grades 2-3 and off above, as the parents say', () => {
    for (const [reach, young] of [['one', true], ['young', true], ['older', false]] as const) {
      expect(readAnswersOn('young', reach)).toBe(young);
      expect(readAnswersOn('always', reach)).toBe(true);
      expect(readAnswersOn('off', reach)).toBe(false);
    }
  });
  it('reads a lesson page by itself only in Grade 1', () => {
    expect(readPagesOn('young', 'one')).toBe(true);
    expect(readPagesOn('always', 'one')).toBe(true);
    expect(readPagesOn('off', 'one')).toBe(false);
    expect(readPagesOn('young', 'young')).toBe(false);
    expect(readPagesOn('always', 'older')).toBe(false);
  });
  it('knows the level of the child from the profile (old age bands and the grade bands)', () => {
    const at = (age: string) => {
      state.profile = { age } as never;
      return childReach();
    };
    expect([at('3-5'), at('6-8'), at('9-11')]).toEqual(['one', 'young', 'older']);
    expect([at('1'), at('2-3'), at('4-5'), at('6-7')]).toEqual(['one', 'young', 'older', 'older']);
  });
});

describe('the clips for the options of the lessons', () => {
  const phrases = deepPhrases();
  const onlyOf = (id: string) => COURSE_META.find((m) => m.id === id)?.contentLang;

  it('every option of a unit for Grades 1-3 has a clip: in the main pack, the pack of its unit, or the shared pack', () => {
    let checked = 0;
    for (const lang of LANGS) {
      const main = new Set(phrasesFor(lang).map((p) => p.key));
      const shared = new Set((phrases[`${lang}@${ANSWERS_PACK}`] ?? []).map((p) => p.key));
      for (const c of COURSES) {
        for (const u of c.units) {
          const own = new Set((phrases[`${lang}@${packOfUnit(u)}`] ?? []).map((p) => p.key));
          for (const k of unitAnswers(u, lang, onlyOf(c.id))) {
            checked++;
            if (!main.has(k) && !shared.has(k) && !own.has(k)) throw new Error(`${lang} ${u.id}: no clip for the option "${k}"`);
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(50000);
  });

  it('units for the older children only have no option clips, and a shared clip is in no unit pack', () => {
    const older = COURSES.flatMap((c) => c.units).filter((u) => !hasAnswerClips(u));
    expect(older.length).toBeGreaterThan(100);
    for (const lang of LANGS) {
      const shared = new Set((phrases[`${lang}@${ANSWERS_PACK}`] ?? []).map((p) => p.key));
      expect(shared.size).toBeGreaterThan(100);
      for (const u of older) expect(unitAnswers(u, lang)).toEqual([]);
      for (const c of COURSES) {
        for (const u of c.units) {
          if (!hasAnswerClips(u)) continue;
          const own = (phrases[`${lang}@${packOfUnit(u)}`] ?? []).map((p) => p.key);
          for (const k of unitAnswers(u, lang, onlyOf(c.id))) if (shared.has(k)) expect(own, `${u.id} ${k}`).not.toContain(k);
        }
      }
    }
  });

  it('the shared pack only holds texts that really are used by several units', () => {
    for (const lang of LANGS) {
      const uses = new Map<string, number>();
      for (const c of COURSES) for (const u of c.units) for (const k of unitAnswers(u, lang, onlyOf(c.id))) uses.set(k, (uses.get(k) ?? 0) + 1);
      for (const p of phrases[`${lang}@${ANSWERS_PACK}`]) expect(uses.get(p.key) ?? 0, p.key).toBeGreaterThanOrEqual(SHARED_FROM);
    }
  });
});

describe('the size of the speaker of an option', () => {
  it('is never more than ~13% of the option, never under 28px, never over 46px', () => {
    for (const [w, h] of [[70, 86], [86, 86], [116, 61], [124, 86], [165, 115], [320, 90], [500, 300]]) {
      const s = speakerSize(w, h);
      expect(s).toBeGreaterThanOrEqual(28);
      expect(s).toBeLessThanOrEqual(46);
      if (s > 28) expect((s * s) / (w * h)).toBeLessThanOrEqual(0.13);
    }
    expect(speakerSize(300, 200)).toBe(46);
  });
});
