import { describe, expect, it } from 'vitest';
import { LANGS, SAY } from '../src/i18n';
import { LETTERS, letterSoundClip } from '../src/content/letters';
import {
  ANSWER_LETTERS, LOOK_ALIKE, MIXED_UP, NOT_PLAYED, ODD_START, SOUNDED_OUT,
  isPlain, isSoundedOut, looksAlike, mixedUpWith, plainStartWords, soundKey, soundedOutWords, spellWords,
} from '../src/content/spelling';
import { WORD_BY_ID, word } from '../src/content/words';
import { BUILD_BANDS, BUILD_STEPS, buildPool, buildTask } from '../src/games/build';
import { FIRST_BANDS, LAST_BANDS, firstTask } from '../src/games/first';
import { registerGames } from '../src/games/index';
import { ISLANDS, gamesFor } from '../src/games/registry';
import { SOUND_BANDS, soundTask } from '../src/games/sounds';
import { Recent } from '../src/games/recent';
import { GLYPH_BY_CHAR } from '../src/games/trace/glyphs';
import { WORD_BANDS, writeWordPool } from '../src/games/trace/view';
import { GRADE_BANDS, bandRange } from '../src/levels';
import { phrasesFor } from '../src/voice/phrases';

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

describe('the word lists for the letter games', () => {
  it('only name words that exist', () => {
    for (const lang of LANGS) {
      for (const id of [...NOT_PLAYED[lang], ...ODD_START[lang], ...SOUNDED_OUT[lang]]) expect(WORD_BY_ID.has(id), `${lang} ${id}`).toBe(true);
      expect(new Set(SOUNDED_OUT[lang]).size, `${lang}: a word is listed twice`).toBe(SOUNDED_OUT[lang].length);
    }
    for (const group of LOOK_ALIKE) for (const id of group) expect(WORD_BY_ID.has(id), id).toBe(true);
    for (const group of MIXED_UP) for (const letter of group) expect(LETTERS).toContain(letter);
  });

  it('words to sound out are short, plain, and can be spelled', () => {
    for (const lang of LANGS) {
      const spell = new Set(spellWords(lang).map((w) => w.id));
      const list = soundedOutWords(lang);
      expect(list.length).toBeGreaterThanOrEqual(30);
      for (const w of list) {
        const text = w[lang];
        expect(isPlain(text), `${lang} ${text}`).toBe(true);
        expect(text.length, text).toBeGreaterThanOrEqual(2);
        expect(text.length, text).toBeLessThanOrEqual(4);
        expect(spell.has(w.id), text).toBe(true);
        // no letter twice in a row, no two-letter sounds: every letter says its own sound
        expect(/(.)\1/.test(text), text).toBe(false);
        expect(/sh|ch|th|ng|ck|ee|oo|aa|uu|ie|oe|ui|ei|eu|ou/.test(text), text).toBe(false);
      }
    }
  });

  it('words for the sound games start with a letter, and most letters have one', () => {
    for (const lang of LANGS) {
      const words = plainStartWords(lang);
      const letters = new Set(words.map((w) => w[lang].toLowerCase()[0]));
      for (const l of letters) expect(LETTERS).toContain(l);
      expect(letters.size, `${lang}: ${[...letters].sort().join('')}`).toBeGreaterThanOrEqual(21);
      for (const id of [...NOT_PLAYED[lang], ...ODD_START[lang]]) expect(words.some((w) => w.id === id), id).toBe(false);
    }
  });

  it('words to spell are written with plain letters the app can draw', () => {
    for (const lang of LANGS) {
      for (const w of spellWords(lang)) {
        for (const ch of w[lang]) expect(GLYPH_BY_CHAR.has(ch), `${lang} ${w[lang]}: ${ch}`).toBe(true);
      }
      expect(spellWords(lang).length).toBeGreaterThan(120);
    }
  });

  it('letters that sound the same are treated as the same sound', () => {
    for (const lang of LANGS) {
      expect(soundKey(lang, 'c')).toBe(soundKey(lang, 'k'));
      expect(soundKey(lang, 'q')).toBe(soundKey(lang, 'k'));
    }
    expect(soundKey('af', 'v')).toBe(soundKey('af', 'f'));
    expect(soundKey('en', 'v')).not.toBe(soundKey('en', 'f'));
    expect(mixedUpWith('b')).toEqual(expect.arrayContaining(['d', 'p']));
    expect(looksAlike('mouse', 'rat')).toBe(true);
    expect(looksAlike('mouse', 'sun')).toBe(false);
  });
});

describe('"Hear the sound"', () => {
  it('offers one picture that starts with the sound, and others that clearly do not', () => {
    for (const lang of LANGS) {
      const rnd = seeded(lang === 'af' ? 21 : 22);
      const first = (id: string) => word(id)[lang].toLowerCase()[0];
      for (let tier = 1; tier <= 5; tier++) {
        for (let i = 0; i < MANY; i++) {
          const task = soundTask(lang, tier, rnd);
          expect(task.choices).toHaveLength(tier <= 1 ? 2 : tier <= 3 ? 3 : 4);
          expect(task.choices.filter((c) => c === task.answer)).toHaveLength(1);
          expect(first(task.answer)).toBe(task.letter);
          const keys = task.choices.map((c) => soundKey(lang, first(c)));
          expect(new Set(keys).size, `${lang} step ${tier}: ${task.choices.join(' ')}`).toBe(task.choices.length);
          for (const a of task.choices) for (const b of task.choices) if (a !== b) expect(looksAlike(a, b), `${a} ${b}`).toBe(false);
          if (tier <= 3) for (const c of task.choices) if (c !== task.answer) expect(mixedUpWith(task.letter), `${task.letter} with ${first(c)}`).not.toContain(first(c));
          expect(task.showLetter).toBe(tier <= 2 || tier === 5);
          expect(task.playSound).toBe(tier <= 4);
        }
      }
    }
  });

  it('does not ask the same letter again straight away', () => {
    const rnd = seeded(23);
    for (const lang of LANGS) {
      const recent = new Recent(5);
      for (let i = 0; i < MANY; i++) {
        const task = soundTask(lang, 2, rnd, recent.items);
        expect(recent.items).not.toContain(task.letter);
        recent.add(task.letter);
      }
    }
  });

  it('the first steps are for the youngest, the last for the older ones', () => {
    expect(SOUND_BANDS['3-5'][1]).toBeLessThanOrEqual(3);
    expect(SOUND_BANDS['6-8'][1]).toBe(5);
  });
});

describe('"Last letter"', () => {
  it('has steps for every age, and asks for the last letter of a short word', () => {
    for (const age of ['3-5', '6-8', '9-11'] as const) expect(LAST_BANDS[age][0]).toBeLessThanOrEqual(LAST_BANDS[age][1]);
    const rnd = seeded(77);
    const task = firstTask('en', 2, rnd, [], true);
    expect(task.end).toBe(true);
    expect(word(task.word).en.toLowerCase().endsWith(task.letter)).toBe(true);
  });
});

describe('"First letter"', () => {
  it('offers the right letter once, and no other letter with the same sound', () => {
    for (const lang of LANGS) {
      const rnd = seeded(lang === 'af' ? 31 : 32);
      for (let tier = 1; tier <= 4; tier++) {
        for (const end of [false, true]) for (let i = 0; i < MANY; i++) {
          const task = firstTask(lang, tier, rnd, [], end);
          const text = word(task.word)[lang].toLowerCase();
          expect(task.choices).toHaveLength(tier <= 1 ? 2 : tier === 2 ? 3 : 4);
          expect(task.choices.filter((c) => c === task.letter)).toHaveLength(1);
          expect(new Set(task.choices.map((c) => soundKey(lang, c))).size, `${lang} ${text}: ${task.choices.join(' ')}`).toBe(task.choices.length);
          expect(task.end).toBe(end);
          if (task.end) {
            expect(text.endsWith(task.letter), text).toBe(true);
            expect(isSoundedOut(lang, task.word), text).toBe(true);
            if (lang === 'af') expect(/[db]$/.test(text), text).toBe(false);
          } else expect(text.startsWith(task.letter), text).toBe(true);
          if (tier <= 3) for (const c of task.choices) if (c !== task.letter) expect(mixedUpWith(task.letter)).not.toContain(c);
          for (const c of task.choices) if (c !== task.letter) expect(ANSWER_LETTERS[lang]).toContain(c);
        }
      }
    }
  });

  it('step 4 puts letters that are easily mixed up next to each other', () => {
    const rnd = seeded(33);
    let withNear = 0;
    for (let i = 0; i < MANY; i++) {
      const task = firstTask('en', 4, rnd);
      if (task.choices.some((c) => mixedUpWith(task.letter).includes(c))) withNear++;
    }
    expect(withNear).toBeGreaterThan(MANY * 0.8);
    expect(FIRST_BANDS['3-5'][1]).toBeLessThanOrEqual(3);
  });
});

describe('"Build the word"', () => {
  it('gives the letters of the word, mixed, with the right number of extra letters', () => {
    for (const lang of LANGS) {
      const rnd = seeded(lang === 'af' ? 41 : 42);
      for (let tier = 1; tier <= 7; tier++) {
        const [min, max, extra] = BUILD_STEPS[tier];
        for (let i = 0; i < MANY; i++) {
          const task = buildTask(lang, tier, rnd);
          expect(task.text).toBe(word(task.word)[lang].toLowerCase());
          expect(isPlain(task.text), task.text).toBe(true);
          expect(task.text.length, task.text).toBeGreaterThanOrEqual(min);
          expect(task.text.length, task.text).toBeLessThanOrEqual(max);
          expect(task.tiles).toHaveLength(task.text.length + extra);
          const left = [...task.tiles];
          for (const ch of task.text) {
            const at = left.indexOf(ch);
            expect(at, `${task.text}: ${ch}`).toBeGreaterThanOrEqual(0);
            left.splice(at, 1);
          }
          for (const ch of left) expect(task.text, `extra letter ${ch}`).not.toContain(ch);
          expect(new Set(left).size).toBe(left.length);
          expect(task.tiles.slice(0, task.text.length).join(''), task.text).not.toBe(task.text);
          expect(task.model).toBe(tier === 1);
          expect(task.soundOut).toBe(tier <= 2);
          if (task.soundOut) expect(isSoundedOut(lang, task.word), task.text).toBe(true);
        }
      }
    }
  });

  it('has enough words at every step, in both languages', () => {
    for (const lang of LANGS) for (let tier = 1; tier <= 7; tier++) expect(buildPool(lang, tier).length, `${lang} step ${tier}`).toBeGreaterThanOrEqual(10);
  });

  it('does not bring the same word back straight away', () => {
    const rnd = seeded(43);
    const recent = new Recent(8);
    for (let i = 0; i < MANY; i++) {
      const task = buildTask('af', 2, rnd, recent.items);
      expect(recent.items).not.toContain(task.word);
      recent.add(task.word);
    }
  });

  it('the youngest copy short words; the oldest get long ones with extra letters', () => {
    expect(BUILD_BANDS['3-5']).toEqual([1, 2]);
    expect(BUILD_STEPS[BUILD_BANDS['9-11'][0]][2]).toBeGreaterThan(0);
    expect(BUILD_STEPS[BUILD_BANDS['9-11'][1]][0]).toBeGreaterThanOrEqual(8);
  });
});

describe('"Write the word"', () => {
  it('has words for every age level and step, longer for the older children', () => {
    for (const lang of LANGS) {
      for (const age of GRADE_BANDS) {
        const [min, max] = bandRange(WORD_BANDS, age);
        for (let tier = min; tier <= max; tier++) {
          const pool = writeWordPool(lang, age, tier);
          expect(pool.length, `${lang} ${age} step ${tier}`).toBeGreaterThanOrEqual(10);
          for (const w of pool) for (const ch of w[lang]) expect(GLYPH_BY_CHAR.has(ch), w[lang]).toBe(true);
        }
      }
      expect(Math.max(...writeWordPool(lang, '1', 1).map((w) => w[lang].length))).toBeLessThanOrEqual(3);
      expect(Math.min(...writeWordPool(lang, '4-5', 4).map((w) => w[lang].length))).toBeGreaterThanOrEqual(6);
      for (const w of writeWordPool(lang, '2-3', 2)) expect(isSoundedOut(lang, w.id)).toBe(true);
    }
  });
});

describe('the islands', () => {
  it('the island of the little ones has games at every age level, and every island has some game', () => {
    registerGames();
    for (const id of ['reading', 'maths', 'thinking', 'english', 'bible', 'together'] as const) for (const age of GRADE_BANDS) expect(gamesFor(id, age).length, `${id} ${age}`).toBeGreaterThan(0);
    for (const island of ISLANDS) expect(GRADE_BANDS.some((age) => gamesFor(island.id, age).length > 0), island.id).toBe(true);
    expect(gamesFor('reading', '1').map((g) => g.id)).toEqual(expect.arrayContaining(['letters', 'first', 'search', 'last', 'build', 'common', 'write', 'penpattern']));
    expect(gamesFor('reading', '4-5').map((g) => g.id)).toEqual(expect.arrayContaining(['search', 'last', 'build', 'common', 'freehand', 'write', 'cursive', 'joinwrite']));
    expect(gamesFor('reading', '2-3').map((g) => g.id)).toEqual(expect.arrayContaining(['letters', 'first', 'search', 'last', 'build', 'common', 'freehand', 'write', 'cursive', 'joinwrite', 'penpattern']));
    expect(gamesFor('reading', '2-3').map((g) => g.id)).not.toContain('sounds');
  });
});

describe('what the letter games say', () => {
  it('the voice has every question, every word and every letter sound', () => {
    for (const lang of LANGS) {
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const key of ['gameFirst', 'gameLast', 'gameBuild', 'gameWrite', 'whichStartsSound', 'whichStartsLetter', 'firstLetterOf', 'lastLetterOf', 'startsWith', 'endsWith'] as const) {
        expect(keys.has(SAY[key][lang]), key).toBe(true);
      }
      for (const w of [...plainStartWords(lang), ...spellWords(lang)]) expect(keys.has(w[lang]), w[lang]).toBe(true);
      for (const l of LETTERS) expect(keys.has(letterSoundClip(lang, l)), l).toBe(true);
    }
  });
});
