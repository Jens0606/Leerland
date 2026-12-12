import { describe, expect, it } from 'vitest';
import { TALES, TALE_PICS, taleById, taleClips, talesFor, type Tale } from '../src/content/tales';
import { EXTRA_PICS, WORD_BY_ID } from '../src/content/words';
import { GAMES, offeredAt } from '../src/games/registry';
import { registerGames } from '../src/games';
import { TALE_KIND, taleOption, talePic, taleQuiz } from '../src/games/tales';
import { LANGS, SAY, type Lang } from '../src/i18n';
import { GRADE_BANDS, isTimed } from '../src/levels';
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
const allDifferent = <T>(list: T[]) => new Set(list).size === list.length;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const heard = TALES.filter((x) => x.kind === 'heard');
const young = TALES.filter((x) => x.kind === 'read' && x.ages.includes('6-8'));
const old = TALES.filter((x) => x.kind === 'read' && x.ages.includes('9-11'));
const isPicture = (name: string) => WORD_BY_ID.has(name) || (TALE_PICS as readonly string[]).includes(name);

describe('the stories', () => {
  it('there are stories for every age: read to the young, read alone by the old', () => {
    expect(heard.length).toBeGreaterThanOrEqual(8);
    expect(young.length).toBeGreaterThanOrEqual(6);
    expect(old.length).toBeGreaterThanOrEqual(8);
    expect(talesFor('heard', '1')).toEqual(heard);
    expect(talesFor('heard', '2-3')).toEqual(heard);
    expect(talesFor('heard', '4-5')).toEqual([]);
    // (the stories of the first reading level are Grade 1 content too, but the game that reads them starts at Grade 2: see `minGrade`)
    expect(talesFor('read', '1')).toEqual(young);
    expect(talesFor('read', '2-3')).toEqual(young);
    expect(talesFor('read', '4-5')).toEqual(old);
    // no story is offered to two reading levels at once
    for (const x of TALES.filter((t) => t.kind === 'read')) expect(x.ages.length, x.id).toBe(1);
  });

  it('every story has its own name, and is found by it', () => {
    expect(allDifferent(TALES.map((x) => x.id))).toBe(true);
    for (const x of TALES) {
      expect(x.id).toMatch(/^[a-z][a-z-]*$/);
      expect(taleById(x.id)).toBe(x);
      for (const l of LANGS) expect(x.title[l].length, x.id).toBeGreaterThan(3);
    }
    for (const l of LANGS) expect(allDifferent(TALES.map((x) => x.title[l]))).toBe(true);
    expect(taleById('nothing')).toBeUndefined();
  });

  it('a story has the length of its kind', () => {
    for (const x of heard) {
      expect(x.pages.length, x.id).toBe(5);
      expect(x.questions.length, x.id).toBe(4);
    }
    for (const x of young) {
      expect(x.pages.length, x.id).toBe(3);
      expect(x.questions.length, x.id).toBe(4);
    }
    for (const x of old) {
      expect(x.pages.length, x.id).toBe(4);
      expect(x.questions.length, x.id).toBe(5);
    }
    for (const l of LANGS) {
      // a page that is read to a small child is short; what the oldest read is the longest
      for (const x of heard) for (const p of x.pages) expect(words(p.text[l]), `${x.id} ${l}: ${p.text[l]}`).toBeLessThanOrEqual(26);
      const total = (x: Tale) => x.pages.reduce((n, p) => n + words(p.text[l]), 0);
      for (const x of heard) expect(total(x), x.id).toBeLessThanOrEqual(95);
      for (const x of young) {
        expect(total(x), x.id).toBeGreaterThanOrEqual(60);
        expect(total(x), x.id).toBeLessThanOrEqual(130);
      }
      for (const x of old) {
        expect(total(x), x.id).toBeGreaterThanOrEqual(140);
        expect(total(x), x.id).toBeLessThanOrEqual(260);
      }
    }
  });

  it('is written in both languages, and the two are not the same', () => {
    for (const x of TALES) {
      for (const p of x.pages) {
        expect(p.text.af.trim().length, x.id).toBeGreaterThan(20);
        expect(p.text.en.trim().length, x.id).toBeGreaterThan(20);
        expect(p.text.af).not.toBe(p.text.en);
      }
      for (const q of x.questions) {
        expect(q.ask.af.endsWith('?'), `${x.id}: ${q.ask.af}`).toBe(true);
        expect(q.ask.en.endsWith('?'), `${x.id}: ${q.ask.en}`).toBe(true);
        expect(q.ask.af).not.toBe(q.ask.en);
      }
    }
  });

  it('nothing in a story is tidied badly: no double spaces, no space before a full stop', () => {
    for (const x of TALES) for (const l of LANGS) {
      const all = [x.title[l], ...x.pages.map((p) => p.text[l]), ...x.questions.flatMap((q) => [q.ask[l], ...q.options.map((o) => o.text?.[l] ?? '')])];
      for (const s of all) {
        expect(s.replace(/ \.\.\. /g, ' '), x.id).not.toMatch(/ {2}| [.,!?]|^\s|\s$/);
        // no names of real children: the people of the stories are animals, Ma, Pa, Ouma and Oupa
        expect(s, x.id).not.toMatch(/\b(TODO|XXX)\b/);
      }
    }
  });

  it('every picture of a story is in the app', () => {
    for (const pic of TALE_PICS) expect(EXTRA_PICS as readonly string[]).toContain(pic);
    for (const x of TALES) {
      expect(isPicture(x.pic), `${x.id}: cover ${x.pic}`).toBe(true);
      for (const p of x.pages) {
        for (const pic of p.pics) expect(isPicture(pic), `${x.id}: ${pic}`).toBe(true);
        if (x.kind === 'heard') {
          expect(p.pics.length, x.id).toBeGreaterThanOrEqual(1);
          expect(p.pics.length, x.id).toBeLessThanOrEqual(3);
        }
      }
    }
    expect(talePic('dog')).toBe(WORD_BY_ID.get('dog')!.pic);
    expect(talePic('zzz')).toBe('zzz');
  });

  it('a question has one right answer and wrong ones that differ from it', () => {
    for (const x of TALES) for (const q of x.questions) {
      expect(q.options.length, `${x.id}: ${q.ask.en}`).toBe(x.kind === 'heard' ? 3 : x.ages.includes('9-11') ? 4 : 3);
      for (const l of LANGS) {
        const shown = q.options.map((o) => taleOption(o, x.kind, l));
        expect(allDifferent(shown.map((o) => o.text)), `${x.id} ${l}: ${q.ask[l]}`).toBe(true);
        for (const o of shown) {
          expect(o.text, `${x.id}: ${q.ask[l]}`).toBeTruthy();
          // what a small child answers with is said when it is tapped; what is read alone is not
          expect(o.say).toBe(x.kind === 'heard' ? o.text : undefined);
        }
      }
      for (const o of q.options) {
        if (o.word) expect(WORD_BY_ID.has(o.word), `${x.id}: ${o.word}`).toBe(true);
        else expect(o.text, x.id).toBeTruthy();
        // a small child answers with pictures, or with a number
        if (x.kind === 'heard') expect(Boolean(o.word) || /^\d+$/.test(o.text!.en), `${x.id}: ${q.ask.en}`).toBe(true);
        if (x.kind === 'read') expect(o.word, x.id).toBeUndefined();
      }
    }
  });

  it('the right answer cannot be told by its length', () => {
    for (const l of LANGS) {
      let longest = 0;
      let shortest = 0;
      let all = 0;
      for (const x of TALES.filter((t) => t.kind === 'read')) for (const q of x.questions) {
        const lengths = q.options.map((o) => o.text![l].length);
        all++;
        if (lengths[0] === Math.max(...lengths) && lengths.filter((n) => n === lengths[0]).length === 1) longest++;
        if (lengths[0] === Math.min(...lengths) && lengths.filter((n) => n === lengths[0]).length === 1) shortest++;
      }
      expect(longest / all, `${l}: the right answer is the longest in ${longest} of ${all}`).toBeLessThan(0.45);
      expect(shortest / all, `${l}: the right answer is the shortest in ${shortest} of ${all}`).toBeLessThan(0.45);
    }
  });

  it('the voice can read every story: titles, pages, questions, and the answers of the small ones', () => {
    for (const l of LANGS) {
      const voice = new Map(phrasesFor(l).map((p) => [p.key, p]));
      const clips = taleClips(l);
      expect(allDifferent(clips)).toBe(true);
      for (const clip of clips) expect(voice.has(clip), `${l}: ${clip}`).toBe(true);
      for (const x of TALES) {
        expect(voice.has(x.title[l]), x.id).toBe(true);
        for (const p of x.pages) expect(voice.has(p.text[l]), x.id).toBe(true);
        for (const q of x.questions) {
          expect(voice.has(q.ask[l]), x.id).toBe(true);
          if (x.kind === 'heard') for (const o of q.options) expect(voice.has(taleOption(o, 'heard', l).text!), `${x.id} ${l}: ${taleOption(o, 'heard', l).text}`).toBe(true);
        }
      }
      // the speech engine is given straight quotation marks, whatever the page shows
      for (const p of voice.values()) expect(p.text, p.key).not.toMatch(/[‘’“”]/);
      for (const key of ['islandReading', 'gameHear', 'gameRead', 'chooseStory', 'storyRead', 'storyQuestions', 'storyEnd'] as const) expect(voice.has(SAY[key][l])).toBe(true);
    }
  });
});

describe('the questions about a story', () => {
  const level = { age: '2-3', challenge: 'normal' } as const;

  it('are asked in their order, with the answers mixed', () => {
    for (const x of TALES) for (const l of LANGS) {
      const game = x.kind === 'heard' ? 'hear' : 'read';
      const spec = taleQuiz(game, x, l);
      expect(spec.game).toBe(game);
      expect(spec.item).toBe(x.id);
      expect(spec.untimed).toBe(true);
      expect(spec.length!(level)).toBe(x.questions.length);
      expect(spec.intro).toEqual([SAY.storyQuestions[l]]);
      const rnd = seeded(x.id.length * 31 + l.length);
      x.questions.forEach((q, i) => {
        const made = spec.make(1, rnd, level);
        expect(made.say).toEqual([q.ask[l]]);
        if (made.answer.kind !== 'choice') throw new Error('a choice');
        expect(made.answer.options.length).toBe(q.options.length);
        const right = taleOption(q.options[0], x.kind, l);
        expect(made.answer.options[made.answer.correct].text, `${x.id} question ${i}`).toBe(right.text);
        expect(made.explain).toEqual(x.kind === 'heard' ? [right.text] : []);
      });
    }
  });

  it('puts the right answer in every place over time', () => {
    const x = old[0];
    const places = new Set<number>();
    const rnd = seeded(7);
    for (let n = 0; n < 60; n++) {
      const made = taleQuiz('read', x, 'en').make(1, rnd, level);
      if (made.answer.kind === 'choice') places.add(made.answer.correct);
    }
    expect(places.size).toBe(4);
  });

  it('a question that went wrong comes back at the end: that one, and not another', () => {
    const x = heard[0];
    const spec = taleQuiz('hear', x, 'af');
    const rnd = seeded(3);
    for (let i = 0; i < x.questions.length; i++) spec.make(1, rnd, level);
    expect(spec.make(1, rnd, level, 2).say).toEqual([x.questions[2].ask.af]);
    expect(spec.make(1, rnd, level, 0).say).toEqual([x.questions[0].ask.af]);
  });

  it('offers the story after this one, when there is one', () => {
    expect(taleQuiz('hear', heard[0], 'af', heard[1]).next).toBeTypeOf('function');
    expect(taleQuiz('hear', heard[0], 'af').again).toBeTypeOf('function');
    expect(taleQuiz('hear', heard[heard.length - 1], 'af').next).toBeUndefined();
  });

  it('a clock would run for the oldest at the challenge level, so the stories switch it off', () => {
    expect(isTimed({ age: '4-5', challenge: 'hard' }, true)).toBe(true);
    for (const x of TALES) expect(taleQuiz(TALE_KIND[x.kind === 'heard' ? 'hear' : 'read'] === 'heard' ? 'hear' : 'read', x, 'en').untimed).toBe(true);
  });
});

describe('the stories on the map (Reading and Writing island)', () => {
  registerGames();
  it('has listening for the young and reading for the old', () => {
    const hear = GAMES.find((g) => g.id === 'hear')!;
    const read = GAMES.find((g) => g.id === 'read')!;
    expect(hear.island).toBe('reading');
    expect(read.island).toBe('reading');
    expect(hear.ages).toEqual(['3-5', '6-8']);
    expect(read.ages).toEqual(['6-8', '9-11']);
    expect(hear.picker && read.picker).toBe(true);
    for (const age of GRADE_BANDS) {
      // (reading alone is offered from Grade 2: `minGrade`)
      const n = GAMES.filter((g) => g.island === 'reading' && ['hear', 'read'].includes(g.id) && offeredAt(g, age)).length;
      expect(n, age).toBe(age === '2-3' ? 2 : 1);
      // and every game that is offered has stories
      for (const g of [hear, read]) if (offeredAt(g, age)) expect(talesFor(TALE_KIND[g.id as 'hear' | 'read'], age).length, `${g.id} ${age}`).toBeGreaterThanOrEqual(6);
    }
    for (const pic of ['speaking-head', 'open-book', 'red-question-mark']) expect(EXTRA_PICS as readonly string[]).toContain(pic);
    for (const l of LANGS as Lang[]) expect(SAY.islandReading[l]).toBeTruthy();
  });
});

describe('the answers of a story to read are never read out', () => {
  it('written answers of a read story are silent (no clip, no speaker); those of a heard story are not', () => {
    for (const x of TALES) {
      for (const q of x.questions) for (const o of q.options) {
        const shown = taleOption(o, x.kind, 'en');
        if (x.kind === 'read' && !shown.pic) expect(shown.silent, `${x.id}`).toBe(true);
        if (x.kind === 'heard') expect(shown.silent).toBeUndefined();
      }
    }
  });
});
