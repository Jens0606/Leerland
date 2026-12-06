import { describe, expect, it } from 'vitest';
import { ADJECTIVES, GAPS, GAP_MARK, OPPOSITES, RHYMES, SENTENCES, VERBS, englishClips, gapFilled, gapSpoken, sentenceWords } from '../src/content/english';
import { EXTRA_PICS, WORD_BY_ID, word } from '../src/content/words';
import { BUILD_STEPS, SPELL_BANDS, buildPool, spellQuiz } from '../src/games/build';
import { GAP_BANDS, gapQuiz, gapTask } from '../src/games/english/gap';
import { LISTEN_BANDS, heard, heardClips, listenQuiz } from '../src/games/english/listen';
import { NAME_BANDS, nameQuiz, named } from '../src/games/english/name';
import { SENTENCE_BANDS, placedWord, sentenceQuiz, sentenceTask } from '../src/games/english/sentence';
import { ALSO_OPPOSITE, NOUNS, VOCAB_BANDS, groupTask, nounTask, oddTask, oppositeTask, rhymeTask, vocabQuiz, vocabTask, wordTask } from '../src/games/english/vocab';
import type { QuizSpec } from '../src/games/quiz';
import { GROUPS } from '../src/content/groups';
import { LANGS, SAY, setLang, type Lang } from '../src/i18n';
import { AGE_BANDS, type TierBands } from '../src/levels';
import { phrasesFor } from '../src/voice/phrases';
import { clipLang, inLang } from '../src/voice/player';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const MANY = 300;
const allDifferent = <T>(list: T[]) => new Set(list).size === list.length;
const VOICE: Record<Lang, Set<string>> = { af: new Set(phrasesFor('af').map((p) => p.key)), en: new Set(phrasesFor('en').map((p) => p.key)) };
/** True when the voice of the clip's language has it. */
const canSay = (clip: string, appLang: Lang) => {
  const c = clipLang(clip, appLang);
  return VOICE[c.lang].has(c.key);
};

describe('a clip in a language of its own', () => {
  it('carries its language, and gives it back', () => {
    expect(clipLang(inLang('en', 'dog'), 'af')).toEqual({ key: 'dog', lang: 'en' });
    expect(clipLang(inLang('af', 'Die hond hardloop.'), 'en')).toEqual({ key: 'Die hond hardloop.', lang: 'af' });
    expect(clipLang('hond', 'af')).toEqual({ key: 'hond', lang: 'af' });
    // a sentence with a pause, a colon or a line break in it stays whole
    expect(clipLang(inLang('en', 'I ... six: years\nold.'), 'af').key).toBe('I ... six: years\nold.');
  });
});

describe('the English content', () => {
  it('has opposites that are each used once, with their Afrikaans', () => {
    const words = OPPOSITES.flat();
    expect(OPPOSITES.length).toBeGreaterThanOrEqual(20);
    expect(allDifferent(words.map((p) => p.en))).toBe(true);
    for (const p of words) {
      expect(p.en.length, p.en).toBeGreaterThan(0);
      expect(p.af?.length ?? 0, p.en).toBeGreaterThan(0);
    }
    for (const [word0, others] of Object.entries(ALSO_OPPOSITE)) {
      expect(words.some((p) => p.en === word0), word0).toBe(true);
      for (const o of others) expect(words.some((p) => p.en === o), o).toBe(true);
    }
  });

  it('has describing and doing words that can be told apart', () => {
    expect(ADJECTIVES.length).toBeGreaterThanOrEqual(30);
    expect(VERBS.length).toBeGreaterThanOrEqual(20);
    expect(allDifferent(VERBS.map((p) => p.en))).toBe(true);
    expect(allDifferent(VERBS.map((p) => p.af))).toBe(true);
    expect(allDifferent(ADJECTIVES.map((p) => p.af))).toBe(true);
    for (const p of VERBS) expect(p.en, p.en).not.toBe(p.af);
  });

  it('has rhyme families that do not share a word', () => {
    expect(RHYMES.length).toBeGreaterThanOrEqual(24);
    expect(allDifferent(RHYMES.flat())).toBe(true);
    for (const family of RHYMES) expect(family.length, family.join()).toBeGreaterThanOrEqual(2);
  });

  it('has sentences that get longer step by step', () => {
    let before = 0;
    for (let step = 1; step <= 6; step++) {
      const list = SENTENCES[step];
      expect(list.length, `step ${step}`).toBeGreaterThanOrEqual(10);
      expect(allDifferent(list.map((s) => s.en)), `step ${step}`).toBe(true);
      const lengths = list.map((s) => sentenceWords(s.en).length);
      const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
      expect(mean, `step ${step}`).toBeGreaterThanOrEqual(before);
      before = mean - 0.5;
      for (const s of list) {
        const words = sentenceWords(s.en);
        expect(words.length, s.en).toBeGreaterThanOrEqual(3);
        expect(words.length, s.en).toBeLessThanOrEqual(8);
        expect(/[.?!]$/.test(s.en), s.en).toBe(true);
        expect(/[.?!]$/.test(s.af), s.af).toBe(true);
        expect(/^[A-Z]/.test(s.en), s.en).toBe(true);
        // nothing on a tile but a word
        for (const w of words) expect(/^[A-Za-z']+$/.test(w), `${s.en}: ${w}`).toBe(true);
        if (s.word) expect(WORD_BY_ID.has(s.word), `${s.en}: ${s.word}`).toBe(true);
        if (step === 6) {
          expect(s.extra, s.en).toBeTruthy();
          expect(words.map((w) => w.toLowerCase()), s.en).not.toContain(s.extra!.toLowerCase());
        } else expect(s.extra, s.en).toBeUndefined();
      }
    }
    expect(Object.keys(SENTENCES).length).toBe(6);
  });

  it('puts the words of a sentence on tiles', () => {
    expect(sentenceWords('The dog runs.')).toEqual(['the', 'dog', 'runs']);
    expect(sentenceWords('I am happy.')).toEqual(['I', 'am', 'happy']);
    expect(sentenceWords('Where did you put my shoes?')).toEqual(['where', 'did', 'you', 'put', 'my', 'shoes']);
    expect(placedWord(['the', 'dog', 'runs'], 0)).toBe('The');
    expect(placedWord(['the', 'dog', 'runs'], 1)).toBe('dog');
    expect(placedWord(['I', 'am'], 0)).toBe('I');
  });

  it('has sentences with exactly one gap, and words that do not fit', () => {
    expect(Object.keys(GAPS).length).toBe(6);
    for (let step = 1; step <= 6; step++) {
      const list = GAPS[step];
      expect(list.length, `step ${step}`).toBeGreaterThanOrEqual(10);
      expect(allDifferent(list.map((g) => g.text)), `step ${step}`).toBe(true);
      for (const g of list) {
        expect(g.text.split(GAP_MARK).length, g.text).toBe(2);
        expect(g.wrong.length, g.text).toBeGreaterThanOrEqual(1);
        expect(allDifferent([g.answer, ...g.wrong]), g.text).toBe(true);
        expect(gapFilled(g)).not.toContain(GAP_MARK);
        expect(gapFilled(g)).toContain(g.answer);
        expect(gapSpoken(g)).toContain('...');
        // a word at the start of the sentence has a capital, and so have the others offered with it
        if (g.text.startsWith(GAP_MARK) || /[.?!] ___/.test(g.text)) for (const w of [g.answer, ...g.wrong]) expect(/^[A-Z]/.test(w), `${g.text}: ${w}`).toBe(true);
        else for (const w of [g.answer, ...g.wrong]) expect(/^[a-z]/.test(w), `${g.text}: ${w}`).toBe(true);
      }
    }
  });

  it('is all in the list for the voice', () => {
    for (const l of LANGS) for (const clip of englishClips(l)) expect(VOICE[l].has(clip), `${l}: ${clip}`).toBe(true);
    for (const family of RHYMES) for (const w of family) expect(VOICE.en.has(w), w).toBe(true);
    for (const list of Object.values(SENTENCES)) for (const s of list) {
      expect(VOICE.en.has(s.en), s.en).toBe(true);
      expect(VOICE.af.has(s.af), s.af).toBe(true);
    }
  });
});

describe('listen and choose', () => {
  it('asks for one of the pictures, and no two pictures share a word', () => {
    for (let tier = 1; tier <= 6; tier++) {
      const rnd = seeded(tier);
      for (let i = 0; i < MANY; i++) {
        const x = heard(tier, rnd);
        expect(x.choices, `step ${tier}`).toContain(x.answer);
        expect(allDifferent(x.choices), `step ${tier}`).toBe(true);
        expect(x.choices.length).toBe(tier === 1 ? 2 : tier === 2 ? 3 : tier === 6 ? 5 : 4);
        if (x.kind === 'word') expect(allDifferent(x.choices.map((c) => word(c).en)), x.choices.join()).toBe(true);
        for (const clip of heardClips(x)) expect(canSay(clip, 'af'), clip).toBe(true);
      }
    }
  });

  it('does not ask for the same word again right away', () => {
    const rnd = seeded(9);
    for (let i = 0; i < MANY; i++) {
      const first = heard(3, rnd);
      const again = heard(3, rnd, first.choices.slice(1));
      expect(first.choices.slice(1)).not.toContain(again.choices.length > 1 && again.choices.every((c) => first.choices.slice(1).includes(c)) ? '' : again.answer);
    }
  });
});

describe('what is it in English?', () => {
  it('offers different words, one of them the picture', () => {
    for (let tier = 1; tier <= 5; tier++) {
      const rnd = seeded(20 + tier);
      for (let i = 0; i < MANY; i++) {
        const x = named(tier, rnd);
        expect(x.choices).toContain(x.answer);
        expect(allDifferent(x.choices.map((c) => word(c).en)), x.choices.join()).toBe(true);
        expect(x.choices.length).toBe(tier === 1 ? 2 : tier === 5 ? 4 : 3);
        expect(x.written).toBe(tier >= 4);
        for (const c of x.choices) expect(VOICE.en.has(word(c).en), c).toBe(true);
      }
    }
  });
});

describe('word power', () => {
  const check = (x: ReturnType<typeof vocabTask>, label: string) => {
    expect(x.answer, label).toBeGreaterThanOrEqual(0);
    expect(allDifferent(x.options), `${label}: ${x.options.join()}`).toBe(true);
    expect(x.options.length, label).toBeGreaterThanOrEqual(3);
    for (const o of x.options) expect(VOICE[x.optionsIn].has(o), `${label}: ${o}`).toBe(true);
    for (const clip of x.say) expect(canSay(clip, 'af'), `${label}: ${clip}`).toBe(true);
  };

  it('translates picture words both ways', () => {
    const rnd = seeded(31);
    expect(NOUNS.length).toBeGreaterThan(100);
    for (let i = 0; i < MANY; i++) {
      const toEn = nounTask('en', rnd);
      check(toEn, 'to English');
      const w = NOUNS.find((n) => n.af === toEn.shown)!;
      expect(toEn.options[toEn.answer]).toBe(w.en);
      expect(toEn.picture).toBe(w.pic);
      expect(toEn.options.length).toBe(3);
      const toAf = nounTask('af', rnd);
      check(toAf, 'to Afrikaans');
      expect(NOUNS.find((n) => n.en === toAf.shown)!.af).toBe(toAf.options[toAf.answer]);
      // no picture: that would give the Afrikaans word away
      expect(toAf.picture).toBeUndefined();
      expect(toAf.options.length).toBe(4);
    }
  });

  it('translates describing and doing words', () => {
    const rnd = seeded(32);
    const all = [...ADJECTIVES, ...VERBS];
    for (let i = 0; i < MANY; i++) {
      const x = wordTask(rnd);
      check(x, 'word');
      const from = x.shownIn!;
      const pair = all.find((p) => p[from] === x.shown)!;
      expect(pair[x.optionsIn]).toBe(x.options[x.answer]);
      expect(pair.en).not.toBe(pair.af);
    }
  });

  it('asks for opposites, with only one right answer', () => {
    const rnd = seeded(33);
    for (let i = 0; i < MANY; i++) {
      const x = oppositeTask(rnd);
      check(x, 'opposite');
      const pair = OPPOSITES.find((o) => o.some((p) => p.en === x.shown))!;
      expect(pair.map((p) => p.en)).toContain(x.options[x.answer]);
      expect(x.options[x.answer]).not.toBe(x.shown);
      for (const also of ALSO_OPPOSITE[x.shown!] ?? []) expect(x.options, x.shown).not.toContain(also);
    }
  });

  it('asks for rhymes, with only one word of the family', () => {
    const rnd = seeded(34);
    for (let i = 0; i < MANY; i++) {
      const x = rhymeTask(rnd);
      check(x, 'rhyme');
      const family = RHYMES.find((f) => f.includes(x.shown!))!;
      expect(x.options.filter((o) => family.includes(o))).toEqual([x.options[x.answer]]);
      expect(x.options).not.toContain(x.shown);
    }
  });

  it('asks which word is of a kind, and which one does not belong', () => {
    const rnd = seeded(35);
    for (let i = 0; i < MANY; i++) {
      const g = groupTask(rnd);
      check(g, 'group');
      const kind = GROUPS.find((k) => SAY[k.ask].en === g.text)!;
      const inKind = (text: string) => kind.words.some((w) => word(w).en === text);
      expect(g.options.filter(inKind), g.text).toEqual([g.options[g.answer]]);
      expect(g.options.length).toBe(4);

      const o = oddTask(rnd);
      check(o, 'odd');
      expect(o.options.length).toBe(4);
      const rest = o.options.filter((_, j) => j !== o.answer);
      // the other three share a kind that the one that does not belong is not of
      const shared = GROUPS.filter((k) => rest.every((text) => k.words.some((w) => word(w).en === text)));
      expect(shared.some((k) => !k.words.some((w) => word(w).en === o.options[o.answer])), o.options.join()).toBe(true);
    }
  });

  it('has a kind of question for every step', () => {
    const kinds = ['noun', 'noun', 'word', 'opposite', 'rhyme', 'group', 'odd'];
    const rnd = seeded(36);
    for (let tier = 1; tier <= 7; tier++) expect(vocabTask(tier, rnd).kind).toBe(kinds[tier - 1]);
  });
});

describe('spell in English', () => {
  it('has enough English words for every step', () => {
    for (let step = 1; step <= 7; step++) {
      const pool = buildPool('en', step);
      expect(pool.length, `step ${step}`).toBeGreaterThanOrEqual(8);
      const [min, max] = BUILD_STEPS[step];
      for (const w of pool) {
        expect(w.en.length).toBeGreaterThanOrEqual(min);
        expect(w.en.length).toBeLessThanOrEqual(max);
        expect(VOICE.en.has(w.en), w.en).toBe(true);
      }
    }
  });
});

describe('build the sentence', () => {
  it('mixes the words, and adds one that does not belong at the last step', () => {
    for (let tier = 1; tier <= 6; tier++) {
      const rnd = seeded(40 + tier);
      for (let i = 0; i < MANY; i++) {
        const x = sentenceTask(tier, rnd);
        const expected = x.sentence.extra ? [...x.words, x.sentence.extra] : x.words;
        expect([...x.tiles].sort()).toEqual([...expected].sort());
        expect(x.tiles.slice(0, x.words.length).join(' '), x.sentence.en).not.toBe(x.words.join(' '));
        expect(x.heard).toBe(tier <= 3);
        expect(x.sentence.en.endsWith(x.end)).toBe(true);
        expect(Boolean(x.sentence.extra)).toBe(tier === 6);
        // the sentence comes back from its tiles
        expect(`${x.words.map((_, j) => placedWord(x.words, j)).join(' ')}${x.end}`.replace(/,/g, '')).toBe(x.sentence.en.replace(/,/g, ''));
      }
    }
  });

  it('does not give the same sentence again right away', () => {
    const rnd = seeded(47);
    for (let i = 0; i < 50; i++) {
      const avoid = SENTENCES[2].slice(0, SENTENCES[2].length - 1).map((s) => s.en);
      expect(sentenceTask(2, rnd, avoid).sentence.en).toBe(SENTENCES[2][SENTENCES[2].length - 1].en);
    }
  });
});

describe('which word fits?', () => {
  it('offers the right word once among those that do not fit', () => {
    for (let tier = 1; tier <= 6; tier++) {
      const rnd = seeded(50 + tier);
      for (let i = 0; i < MANY; i++) {
        const x = gapTask(tier, rnd);
        expect(x.options[x.answer]).toBe(x.gap.answer);
        expect([...x.options].sort()).toEqual([x.gap.answer, ...x.gap.wrong].sort());
        expect(GAPS[tier]).toContain(x.gap);
      }
    }
  });
});

describe('the questions of English Island', () => {
  const quizzes: Array<[QuizSpec, TierBands, number]> = [
    [listenQuiz, LISTEN_BANDS, 6], [nameQuiz, NAME_BANDS, 5], [vocabQuiz, VOCAB_BANDS, 7], [spellQuiz, SPELL_BANDS, 7], [sentenceQuiz, SENTENCE_BANDS, 6], [gapQuiz, GAP_BANDS, 6],
  ];

  it('have steps for every age that stay within what the game has', () => {
    for (const [spec, bands, steps] of quizzes) {
      expect(spec.bands).toBe(bands);
      for (const age of AGE_BANDS) {
        const [lo, hi] = bands[age];
        expect(lo, `${spec.game} ${age}`).toBeGreaterThanOrEqual(1);
        expect(hi, `${spec.game} ${age}`).toBeLessThanOrEqual(steps);
        expect(lo).toBeLessThanOrEqual(hi);
      }
      // the oldest get the hardest step
      expect(bands['9-11'][1], spec.game).toBe(steps);
    }
  });

  it('only say what the voice of that language has, whatever language the app is in', () => {
    for (const appLang of LANGS) {
      setLang(appLang);
      for (const [spec, , steps] of quizzes) {
        const rnd = seeded(steps * 7 + appLang.length);
        for (let tier = 1; tier <= steps; tier++) {
          for (let i = 0; i < 60; i++) {
            const q = spec.make(tier, rnd, { age: '6-8', challenge: 'normal' } as never);
            const clips = [...q.say, ...(q.sayEach ?? []), ...(q.explain ?? [])];
            if (q.answer.kind === 'choice') for (const o of q.answer.options) if (o.say) clips.push(o.say);
            for (const clip of clips) expect(canSay(clip, appLang), `${spec.game} step ${tier} (${appLang}): ${clip}`).toBe(true);
            // what is English is said by the English voice, also to a child who plays in Afrikaans
            if (spec.game === 'spell' || spec.game === 'gap') expect(clipLang(q.explain![0], appLang).lang).toBe('en');
            if (q.answer.kind === 'choice') {
              expect(q.answer.correct).toBeGreaterThanOrEqual(0);
              expect(q.answer.correct).toBeLessThan(q.answer.options.length);
            }
          }
        }
      }
    }
    setLang('af');
  });

  it('have their pictures in the app', () => {
    for (const pic of ['headphone', 'speech-balloon', 'books', 'input-latin-letters', 'locomotive', 'red-question-mark']) expect(EXTRA_PICS as readonly string[]).toContain(pic);
  });
});
