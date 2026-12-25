import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ERAS, STORIES, bibleClips, packOf, questionsFor, storyNumber } from '../src/content/bible';
import { allPhrases } from '../src/voice/phrases';
import { LANGS } from '../src/i18n';

const NOTO = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const inSet = (name: string) => Boolean(NOTO.icons[name] || NOTO.aliases?.[name]) || existsSync(`src/pics/${name}.svg`);
const words = (s: string) => s.trim().split(/\s+/).length;

describe('the Bible stories', () => {
  it('have their own names, in an era of the map, with a place in the Bible', () => {
    const ids = new Set<string>();
    for (const s of STORIES) {
      expect.soft(ids.has(s.id), s.id).toBe(false);
      ids.add(s.id);
      expect.soft(ERAS.some((e) => e.id === s.era), `${s.id}: era ${s.era}`).toBe(true);
      expect.soft(s.ref, s.id).toMatch(/^[1-3 ]*[A-Z][A-Za-z ]+ \d+/);
      for (const l of LANGS) expect.soft(s.title[l].length, `${s.id} title ${l}`).toBeGreaterThan(3);
    }
    // the eras of the map follow the order of the stories
    const order = ERAS.map((e) => e.id);
    let last = -1;
    for (const s of STORIES) {
      const i = order.indexOf(s.era);
      expect.soft(i, `${s.id} is out of order in the eras`).toBeGreaterThanOrEqual(last);
      last = i;
    }
  });

  it('are told in many scenes with a picture each, long enough to take minutes to tell', () => {
    for (const s of STORIES) {
      expect.soft(s.scenes.length, `${s.id}: scenes`).toBeGreaterThanOrEqual(8);
      for (const l of LANGS) {
        const total = s.scenes.reduce((n, sc) => n + words(sc.text[l]), 0);
        // at an easy reading speed, 4 minutes are about 480 words, 10 minutes about 1300
        expect.soft(total, `${s.id} ${l}: ${total} words`).toBeGreaterThanOrEqual(480);
        expect.soft(total, `${s.id} ${l}: ${total} words`).toBeLessThanOrEqual(1400);
      }
      const skies = new Set(s.scenes.map((sc) => sc.sky + sc.actors.map((x) => x.pic).join()));
      expect.soft(skies.size, `${s.id}: scenes that look the same`).toBe(s.scenes.length);
      for (const sc of s.scenes) {
        expect.soft(sc.actors.length, `${s.id}: an empty picture`).toBeGreaterThanOrEqual(2);
        for (const l of LANGS) {
          expect.soft(words(sc.text[l]), `${s.id} ${l}: a scene that is too short`).toBeGreaterThanOrEqual(25);
          expect.soft(words(sc.text[l]), `${s.id} ${l}: a scene that is too long to listen to`).toBeLessThanOrEqual(130);
        }
        for (const x of sc.actors) {
          expect.soft(inSet(x.pic), `${s.id}: no picture "${x.pic}"`).toBe(true);
          expect.soft(x.x).toBeGreaterThanOrEqual(0);
          expect.soft(x.x).toBeLessThanOrEqual(100);
          expect.soft(x.y).toBeGreaterThanOrEqual(0);
          expect.soft(x.y).toBeLessThanOrEqual(100);
          expect.soft(x.size).toBeGreaterThanOrEqual(4);
          expect.soft(x.size).toBeLessThanOrEqual(40);
        }
      }
      expect.soft(inSet(s.cover), `${s.id}: cover ${s.cover}`).toBe(true);
    }
    for (const e of ERAS) expect.soft(inSet(e.pic), `era ${e.id}: ${e.pic}`).toBe(true);
  });

  it('end with questions: ten, from plain to hard, one right answer and wrong ones among them', () => {
    for (const s of STORIES) {
      expect.soft(s.questions.length, s.id).toBe(10);
      expect.soft(s.questions.filter((x) => x.level === 0).length, `${s.id}: level 0`).toBe(5);
      expect.soft(s.questions.filter((x) => x.level === 1).length, `${s.id}: level 1`).toBe(3);
      expect.soft(s.questions.filter((x) => x.level === 2).length, `${s.id}: level 2`).toBe(2);
      // the plainest first, so that a younger child is asked the first ones
      expect.soft(s.questions.map((x) => x.level)).toEqual([...s.questions.map((x) => x.level)].sort());
      for (const x of s.questions) {
        expect.soft(x.wrong.length, `${s.id}: wrong answers`).toBeGreaterThanOrEqual(2);
        expect.soft(x.wrong.length).toBeLessThanOrEqual(3);
        for (const l of LANGS) {
          const all = [x.right[l], ...x.wrong.map((w) => w[l])];
          expect.soft(new Set(all).size, `${s.id} ${l}: two answers the same in "${x.ask[l]}"`).toBe(all.length);
          for (const t of [x.ask[l], ...all]) expect.soft(t.trim().length, s.id).toBeGreaterThan(0);
          expect.soft(x.ask[l].endsWith('?'), `${s.id} ${l}: "${x.ask[l]}"`).toBe(true);
          // answers must be short enough to read on a button
          for (const t of all) expect.soft(t.length, `${s.id} ${l}: "${t}"`).toBeLessThanOrEqual(70);
        }
        if (x.pic) expect.soft(inSet(x.pic), `${s.id}: question picture ${x.pic}`).toBe(true);
      }
    }
  });

  it('ask fewer questions of younger children', () => {
    for (const s of STORIES) {
      expect.soft(questionsFor(s, '1').length).toBe(5);
      expect.soft(questionsFor(s, '2-3').length).toBe(8);
      expect.soft(questionsFor(s, '4-5').length).toBe(10);
    }
  });

  it('have a clip for everything that is told, asked and answered, in a pack of their own', () => {
    const phrases = allPhrases();
    for (const s of STORIES) {
      expect.soft(storyNumber(s.id)).toBeGreaterThan(0);
      for (const l of LANGS) {
        const pack = phrases[`${l}@${packOf(s)}`];
        expect.soft(pack, `${s.id} ${l}`).toBeTruthy();
        const keys = new Set(pack.map((p) => p.key));
        for (const c of bibleClips(s, l)) expect.soft(keys.has(c), `${s.id} ${l}: ${c.slice(0, 40)}`).toBe(true);
        // the voice is not given curled quotation marks
        for (const p of pack) expect.soft(p.text).not.toMatch(/[‘’“”]/);
      }
    }
  });
});
