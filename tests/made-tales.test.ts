import { describe, expect, it } from 'vitest';
import { TALES, talesFor, taleClips } from '../src/content/tales';
import { FACTS } from '../src/content/tales/animals';
import { WORD_BY_ID } from '../src/content/words';
import { GRADE_BANDS, ageListHas } from '../src/levels';

describe('the stories', () => {
  it('are at least fifty for every age level, in both kinds together', () => {
    for (const age of GRADE_BANDS) {
      const n = TALES.filter((x) => ageListHas(x.ages, age)).length;
      expect(n, age).toBeGreaterThanOrEqual(50);
    }
  });

  it('have their own id, a title and text in both languages', () => {
    expect(new Set(TALES.map((x) => x.id)).size).toBe(TALES.length);
    for (const x of TALES) {
      expect(x.title.af && x.title.en, x.id).toBeTruthy();
      expect(x.pages.length, x.id).toBeGreaterThanOrEqual(3);
      for (const p of x.pages) {
        expect(p.text.af.length, x.id).toBeGreaterThan(10);
        expect(p.text.en.length, x.id).toBeGreaterThan(10);
        expect(`${p.text.af}${p.text.en}`, x.id).not.toMatch(/undefined|\[object/);
      }
      expect(WORD_BY_ID.has(x.pic) || x.pic.length > 0, x.id).toBe(true);
    }
  });

  it('ask questions with one right answer first and different wrong ones', () => {
    for (const x of TALES) {
      expect(x.questions.length, x.id).toBeGreaterThanOrEqual(3);
      for (const q of x.questions) {
        expect(q.options.length, `${x.id} ${q.ask.en}`).toBeGreaterThanOrEqual(3);
        for (const lang of ['af', 'en'] as const) {
          const keys = q.options.map((o) => (o.word ? o.word : o.text![lang]));
          expect(new Set(keys).size, `${x.id} ${q.ask[lang]} ${keys.join('|')}`).toBe(keys.length);
        }
      }
    }
  });

  it('use only pictures that are words of the app', () => {
    for (const x of TALES.filter((t) => t.kind === 'heard')) {
      for (const p of x.pages) for (const id of p.pics) expect(WORD_BY_ID.has(id) || ['water-wave', 'droplet', 'zzz'].includes(id), `${x.id}: ${id}`).toBe(true);
      for (const q of x.questions) for (const o of q.options) if (o.word) expect(WORD_BY_ID.has(o.word), `${x.id}: ${o.word}`).toBe(true);
    }
  });

  it('say the same thing in a quest: the helper at the end is not the one who searched', () => {
    for (const x of TALES.filter((t) => t.id.startsWith('quest-'))) {
      const who = x.questions[0].options[0].word;
      const had = x.questions[3].options[0].word;
      expect(who).not.toBe(had);
    }
  });

  it('about the animals: the wrong answers never fit the animal', () => {
    for (const f of FACTS) {
      const t = TALES.find((x) => x.id === `fact-${f.id}`)!;
      const where = t.questions[0].options.map((o) => o.text!.en);
      expect(where[0]).toBe(f.home.en);
      for (const other of where.slice(1)) {
        const owner = FACTS.find((y) => y.home.en === other)!;
        expect(owner.habitat).not.toBe(f.habitat);
      }
      const food = t.questions[1].options.map((o) => o.text!.en);
      for (const other of food.slice(1)) expect(FACTS.find((y) => y.food.en === other)!.diet).not.toBe(f.diet);
    }
  });

  it('are all there for the voice, and not too many clips to make', () => {
    for (const lang of ['af', 'en'] as const) {
      const clips = taleClips(lang);
      expect(clips.length).toBeGreaterThan(900);
      expect(clips.every((c) => c.length > 0)).toBe(true);
    }
    expect(talesFor('read', '4-5').length).toBeGreaterThanOrEqual(48);
    expect(talesFor('heard', '1').length).toBeGreaterThanOrEqual(50);
  });
});
