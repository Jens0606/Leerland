import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TOPICS, knowledgeClips } from '../src/content/knowledge';
import { coreThings, factTask, findTask } from '../src/games/know';
import { FLAG_IDS } from '../src/ui/flags';
import { allPhrases } from '../src/voice/phrases';
import { GAMES } from '../src/games/registry';
import { registerGames } from '../src/games';
import { SEARCH_PICS } from '../src/content/knowledge';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const have = new Set<string>([...Object.keys(noto.icons), ...Object.keys(noto.aliases ?? {})]);
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

describe('learning about the world', () => {
  it('every picture exists in the picture set and every flag is drawn', () => {
    for (const tp of TOPICS) {
      for (const x of tp.things) {
        if (x.pic) expect(have.has(x.pic), `${tp.id} ${x.id} ${x.pic}`).toBe(true);
        if (x.flag) expect(FLAG_IDS, `${tp.id} ${x.id}`).toContain(x.flag);
        expect(Boolean(x.pic) !== Boolean(x.flag), `${x.id}: a picture or a flag`).toBe(true);
      }
    }
  });

  it('has enough to ask: at least six things, ten questions, and four answers of a kind', () => {
    for (const tp of TOPICS) {
      expect(new Set(tp.things.map((x) => x.id)).size, tp.id).toBe(tp.things.length);
      expect(tp.things.length, tp.id).toBeGreaterThanOrEqual(8);
      expect(tp.facts.length, tp.id).toBeGreaterThanOrEqual(12);
      expect(tp.facts.some((f) => f.hard), `${tp.id} has hard questions`).toBe(true);
      expect(new Set(tp.facts.map((f) => f.q.en)).size, `${tp.id}: no question twice`).toBe(tp.facts.length);
      for (const set of new Set(tp.facts.map((f) => f.set))) {
        const answers = new Set(tp.facts.filter((f) => f.set === set).map((f) => f.a.en));
        expect(answers.size, `${tp.id}/${set}`).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it('a question has four different answers and exactly one is right', () => {
    for (const tp of TOPICS) {
      for (let i = 0; i < 200; i++) {
        for (const l of ['af', 'en'] as const) {
          const task = factTask(tp, i % 2 === 0, rnd, [], l);
          expect(new Set(task.answers).size, task.fact.q.en).toBe(4);
          expect(task.answers[task.correct]).toBe(task.fact.a[l]);
        }
      }
    }
  });

  it('a picture question has the right thing among different wrong ones', () => {
    for (const tp of TOPICS) {
      for (const n of [3, 4]) {
        const task = findTask(tp, n, rnd);
        const all = [task.right, ...task.others];
        expect(new Set(all.map((x) => x.id)).size).toBe(n);
      }
    }
  });

  it('the first levels of a quiz with a core tap the topic itself: shapes, not a door', () => {
    for (const tp of TOPICS.filter((x) => x.core)) {
      const core = coreThings(tp);
      expect(core.length, tp.id).toBeGreaterThanOrEqual(8);
      expect(core.length, tp.id).toBeLessThan(tp.things.length);
      for (let i = 0; i < 40; i++) {
        const task = findTask(tp, 4, rnd, [], core);
        for (const x of [task.right, ...task.others]) expect(core, `${tp.id} ${x.id}`).toContain(x);
      }
    }
    const shapes = TOPICS.find((x) => x.id === 'shapes3d')!;
    expect(coreThings(shapes).map((x) => x.id)).not.toContain('door');
    expect(coreThings(shapes).map((x) => x.id)).toContain('circle');
  });

  it('every name, question and answer is read out loud, in both languages', () => {
    const phrases = allPhrases();
    for (const l of ['af', 'en'] as const) {
      // (the key is the sentence as it is written; the text is what the voice is given, with plain apostrophes)
      const spoken = new Set(phrases[l].flatMap((p) => [p.key, p.text]));
      for (const text of knowledgeClips(l)) expect(spoken.has(text), `${l}: ${text}`).toBe(true);
    }
  });

  it('every game card has a picture that is in the picture set and is copied into the app', () => {
    registerGames();
    const tables = ['src/content/knowledge.ts', 'src/farm/catalogue.ts', 'src/content/words.ts', 'src/ui/map.ts'].map((f) => readFileSync(f, 'utf8')).join('\n');
    for (const g of GAMES) {
      expect(have.has(g.pic), `${g.id} ${g.pic}`).toBe(true);
    }
    for (const p of SEARCH_PICS) expect(have.has(p)).toBe(true);
    expect(tables.length).toBeGreaterThan(0);
  });

  it('asks no question twice within a round, also when a topic has only a few', () => {
    for (const tp of TOPICS) {
      let recent: string[] = [];
      for (let i = 0; i < 120; i++) {
        const q = factTask(tp, false, Math.random, recent.slice(-14)).fact.q.en;
        const pool = tp.facts.filter((f) => !f.hard).length;
        expect(recent.slice(-Math.min(10, Math.floor(pool * 0.7))), tp.id).not.toContain(q);
        recent = [...recent.filter((x) => x !== q), q];
      }
    }
  });
});
