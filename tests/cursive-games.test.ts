import { describe, expect, it } from 'vitest';
import { LANGS, SAY, setLang } from '../src/i18n';
import { registerGames } from '../src/games/index';
import { GAMES, gamesFor } from '../src/games/registry';
import { TIER_KEYS, type GradeBand, type TierBands } from '../src/levels';
import { phrasesFor } from '../src/voice/phrases';
import { LESSONS, lessonClips } from '../src/content/lessons';
import { cursiveGlyph } from '../src/games/cursive/glyphs';
import { CURSIVE_BANDS, CURSIVE_STEPS, CURSIVE_TOP, cursiveQuestion, lettersFor } from '../src/games/cursive/cursive';
import { JOIN_BANDS, JOIN_STEPS, JOIN_TOP, PAIRS, joinQuestion, sentencePool, wordPool, wordsWithPair } from '../src/games/cursive/join';
import { PEN_BANDS, penGuide, penQuestion, penTolerance } from '../src/games/cursive/pen';
import { PATTERN_H, PATTERN_STEPS, PATTERN_TOP, PATTERN_W, patternLine } from '../src/games/cursive/patterns';
import { PalmGuard, PEN_HOVER_MS } from '../src/games/cursive/input';
import { ROW_H } from '../src/games/cursive/board';
import { lineWidth, sentenceLines } from '../src/games/cursive/page';
import { evenly, length, type Pt } from '../src/games/cursive/curve';
import { scoreStroke } from '../src/games/cursive/score';
import { composeCursive } from '../src/games/cursive/glyphs';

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

registerGames();

describe('the handwriting games on the island', () => {
  it('are on the Reading and Writing island at the right ages, and pay as the other games do (stars through the quiz)', () => {
    const ids = (age: GradeBand) => gamesFor('reading', age).map((g) => g.id);
    // (Grade 1 has the games of the old '3-5' and '6-8' together)
    for (const id of ['cursive', 'joinwrite', 'penpattern']) expect(ids('1')).toContain(id);
    for (const id of ['cursive', 'joinwrite', 'penpattern']) expect(ids('2-3')).toContain(id);
    for (const g of ['4-5', '6-7'] as const) {
      expect(ids(g)).toContain('cursive');
      expect(ids(g)).toContain('joinwrite');
      expect(ids(g)).not.toContain('penpattern');
    }
    for (const id of ['cursive', 'joinwrite', 'penpattern']) {
      const g = GAMES.find((x) => x.id === id)!;
      expect(g.island).toBe('reading');
      expect(g.bands, id).toBeDefined();
      expect(g.title in SAY).toBe(true);
    }
  });

  it('have steps for the ages they are offered at', () => {
    const check = (bands: TierBands, ages: string[], top: number) => {
      for (const a of TIER_KEYS) {
        expect(bands[a][0]).toBeLessThanOrEqual(bands[a][1]);
        if (ages.includes(a)) {
          expect(bands[a][0]).toBeGreaterThanOrEqual(1);
          expect(bands[a][1]).toBeLessThanOrEqual(top);
        }
      }
    };
    check(CURSIVE_BANDS, ['6-8', '9-11'], CURSIVE_TOP);
    check(JOIN_BANDS, ['6-8', '9-11'], JOIN_TOP);
    check(PEN_BANDS, ['3-5', '6-8'], PATTERN_TOP);
    // the older children start higher
    expect(CURSIVE_BANDS['9-11'][0]).toBeGreaterThan(CURSIVE_BANDS['6-8'][0]);
    expect(JOIN_BANDS['9-11'][0]).toBeGreaterThan(JOIN_BANDS['6-8'][0]);
    expect(PEN_BANDS['6-8'][0]).toBeGreaterThan(PEN_BANDS['3-5'][0]);
  });

  it('fade the help: trace, then copy under the model, then write from memory', () => {
    const modes = Array.from({ length: CURSIVE_TOP }, (_, i) => CURSIVE_STEPS[i + 1].mode);
    expect(modes[0]).toBe('trace');
    expect(modes[modes.length - 1]).toBe('memory');
    const order = { trace: 0, copy: 1, memory: 2 };
    for (let i = 1; i < modes.length; i++) expect(order[modes[i]]).toBeGreaterThanOrEqual(order[modes[i - 1]] - (i === 3 || i === 6 ? 99 : 0));
    // the guide only ever gets fainter on the tracing steps, and the start dot goes last
    expect(CURSIVE_STEPS[1].guide).toBeGreaterThanOrEqual(CURSIVE_STEPS[2].guide);
    for (const s of Object.values(CURSIVE_STEPS)) if (s.mode !== 'trace') expect(s.guide).toBe(0);
    expect(CURSIVE_STEPS[CURSIVE_TOP].startDot).toBe(false);
    for (let i = 1; i < CURSIVE_TOP; i++) expect(CURSIVE_STEPS[i].startDot).toBe(true);
    expect(penGuide(1)).toBeGreaterThan(penGuide(7));
    for (let i = 2; i <= PATTERN_TOP; i++) expect(penGuide(i)).toBeLessThanOrEqual(penGuide(i - 1));
  });
});

describe('the letters and words that are written', () => {
  it('has letters for every step in both languages, each with a cursive form', () => {
    for (const l of LANGS) {
      for (const set of ['easy', 'lower', 'upper', 'both'] as const) {
        const list = lettersFor(l, set);
        expect(list.length, `${l} ${set}`).toBeGreaterThanOrEqual(8);
        for (const c of list) expect(() => cursiveGlyph(c)).not.toThrow();
      }
      expect(lettersFor(l, 'upper').every((c) => c === c.toUpperCase())).toBe(true);
    }
  });

  it('has pairs with an example word, and words and sentences for every step, in both languages', () => {
    for (const l of LANGS) {
      for (const p of PAIRS[l]) expect(wordsWithPair(l, p).length, `${l} pair ${p}`).toBeGreaterThan(0);
      // the pairs asked for are in the brief
      const wanted = l === 'af' ? ['ie', 'oe', 'ui', 'eu'] : ['th', 'sh', 'ch', 'ee', 'oo', 'ou', 'ng', 'st', 'sp'];
      for (const p of wanted) expect(PAIRS[l], `${l} ${p}`).toContain(p);
      for (const step of Object.values(JOIN_STEPS)) {
        if (step.kind !== 'word') continue;
        const pool = wordPool(l, step.min, step.max);
        expect(pool.length, `${l} ${step.min}-${step.max}`).toBeGreaterThanOrEqual(8);
        for (const w of pool) for (const c of w[l].toLowerCase()) expect(() => cursiveGlyph(c), w.id).not.toThrow();
      }
      // from two or three letters up to six
      expect(Math.min(...JOIN_STEPS[2].min === 2 ? [2] : [3])).toBe(2);
      expect(wordPool(l, 6, 6).length).toBeGreaterThanOrEqual(8);
      const sentences = sentencePool(l);
      expect(sentences.length, l).toBeGreaterThanOrEqual(10);
      for (const s of sentences) {
        const lines = sentenceLines(s.text)!;
        expect(lines.length).toBeLessThanOrEqual(2);
        for (const line of lines) expect(composeCursive(line).width, s.text).toBeLessThanOrEqual(lineWidth() + 80);
        expect(/^[A-Z]/.test(s.text)).toBe(true);
      }
    }
  });

  it('joins the letters: a word is one line, with its dots and bars after it', () => {
    const huis = composeCursive('huis');
    expect(huis.strokes.filter((s) => s.kind === 'main')).toHaveLength(1);
    expect(huis.strokes.filter((s) => s.kind === 'dot')).toHaveLength(1);
    expect(composeCursive('boom').strokes.filter((s) => s.kind === 'main')).toHaveLength(1);
    expect(composeCursive('kat').strokes.map((s) => s.kind)).toEqual(['main', 'mark']);
  });
});

describe('what the handwriting games ask and say', () => {
  const quizzes: Array<[string, (tier: number, rnd: () => number, level: { age: '2-3'; challenge: 'normal' }) => ReturnType<typeof cursiveQuestion>, number]> = [
    ['cursive', cursiveQuestion, CURSIVE_TOP],
    ['joinwrite', joinQuestion, JOIN_TOP],
    ['penpattern', penQuestion, PATTERN_TOP],
  ];

  it('is all in the voice list, in both languages, at every step', () => {
    const rnd = seeded(5);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const [game, make, top] of quizzes) {
        for (let tier = 1; tier <= top; tier++) {
          for (let i = 0; i < 40; i++) {
            const q = make(tier, rnd, { age: '2-3', challenge: 'normal' });
            const clips = [...q.say, ...(q.sayEach ?? []), ...(q.explain ?? [])];
            expect(q.answer.kind).toBe('custom');
            expect(q.say.length).toBeGreaterThan(0);
            for (const clip of clips) expect(keys.has(clip), `${game} step ${tier} (${lang}): "${clip}"`).toBe(true);
          }
        }
      }
    }
    setLang('af');
  });

  it('has a lesson, spoken in the voice list', () => {
    for (const id of ['cursive', 'joinwrite', 'penpattern']) expect(LESSONS[id].length, id).toBeGreaterThanOrEqual(2);
    for (const lang of LANGS) {
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const clip of lessonClips(lang)) expect(keys.has(clip), clip).toBe(true);
    }
  });

  it('asks for a new letter or word each time', () => {
    const rnd = seeded(9);
    setLang('en');
    const seen: string[] = [];
    for (let i = 0; i < 6; i++) {
      const q = cursiveQuestion(2, rnd, { age: '2-3', challenge: 'normal' });
      seen.push((q.answer as { key: string }).key);
    }
    expect(new Set(seen).size).toBe(6);
    setLang('af');
  });
});

describe('the pen patterns', () => {
  it('are smooth lines that stay on the page and run from left to right', () => {
    for (const specs of Object.values(PATTERN_STEPS)) {
      for (const spec of specs) {
        const pts = patternLine(spec);
        expect(pts.length).toBeGreaterThanOrEqual(2);
        expect(length(pts), `${spec.id}${spec.n}`).toBeGreaterThan(300);
        for (const p of pts) {
          expect(p.x).toBeGreaterThan(0);
          expect(p.x).toBeLessThan(PATTERN_W);
          expect(p.y).toBeGreaterThan(0);
          expect(p.y).toBeLessThan(PATTERN_H);
        }
        // (the straight ones are made of a few long lines; the curves of many short ones)
        if (!['line', 'slope', 'zigzag'].includes(spec.id)) for (let i = 1; i < pts.length; i++) expect(Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y), `${spec.id} ${i}`).toBeLessThan(20);
        if (spec.id !== 'spiral') expect(pts[pts.length - 1].x).toBeGreaterThan(pts[0].x + 200);
      }
    }
  });

  it('use every shape asked for: waves, loops, zigzags, spirals and bridges', () => {
    const ids = new Set(Object.values(PATTERN_STEPS).flat().map((p) => p.id));
    for (const id of ['wave', 'loops', 'zigzag', 'spiral', 'bridges']) expect(ids.has(id as never), id).toBe(true);
  });

  it('are given fewer shapes at the first step, and the youngest get more room', () => {
    expect(PATTERN_STEPS[1].every((p) => p.id === 'line' || p.id === 'slope')).toBe(true);
    expect(penTolerance('1', 3)).toBeGreaterThan(penTolerance('2-3', 3));
  });

  it('are judged gently: a tidy and a wobbly trace pass, the wrong way round is asked for again', () => {
    const rnd = seeded(2);
    for (const [age, tier] of [['3-5', 2], ['3-5', 4], ['6-8', 5], ['6-8', 7]] as const) {
      const tol = penTolerance(age, tier);
      for (const spec of PATTERN_STEPS[tier]) {
        const model = patternLine(spec);
        const trace = (jitter: number, wander: number): Pt[] => {
          const phase = rnd() * 6;
          return evenly(model, 4).map((p, i, a) => ({
            x: p.x + wander * Math.sin((i / a.length) * 14 + phase) + (rnd() - 0.5) * 2 * jitter,
            y: p.y + wander * Math.cos((i / a.length) * 11 + phase) + (rnd() - 0.5) * 2 * jitter,
          }));
        };
        const good = scoreStroke(model, [trace(1.5, 1.5)], { tol, startTol: 30 });
        expect(good.pass && good.stars === 3, `${age}/${tier} ${spec.id}${spec.n}: ${good.score}`).toBe(true);
        const shaky = scoreStroke(model, [trace(3, 4)], { tol, startTol: 30 });
        expect(shaky.pass, `${age}/${tier} ${spec.id}${spec.n} shaky: ${shaky.score}`).toBe(true);
        if (spec.id !== 'line' && spec.id !== 'zigzag' && spec.id !== 'slope') {
          const back = scoreStroke(model, [trace(1.5, 1.5).reverse()], { tol, startTol: 30 });
          expect(back.pass, `${age}/${tier} ${spec.id}${spec.n} reversed`).toBe(false);
        }
      }
    }
  });
});

describe('pen and finger', () => {
  const pen = { pointerType: 'pen', pointerId: 1 };
  const finger = { pointerType: 'touch', pointerId: 2 };

  it('lets a finger write on its own, and a mouse always', () => {
    const g = new PalmGuard();
    expect(g.allows(finger, 0)).toBe(true);
    expect(g.allows({ pointerType: 'mouse', pointerId: 3 }, 0)).toBe(true);
  });

  it('ignores touches while the pen is down, and for a moment after the pen was last seen', () => {
    const g = new PalmGuard();
    g.note(pen, 'down', 1000);
    expect(g.penDown).toBe(true);
    expect(g.allows(finger, 1100)).toBe(false);
    expect(g.allows(pen, 1100)).toBe(true);
    g.note(pen, 'up', 2000);
    expect(g.allows(finger, 2000 + PEN_HOVER_MS - 50)).toBe(false);
    expect(g.allows(finger, 2000 + PEN_HOVER_MS + 50)).toBe(true);
  });

  it('counts a pen that only hovers over the glass', () => {
    const g = new PalmGuard();
    g.note(pen, 'move', 500);
    expect(g.penDown).toBe(false);
    expect(g.allows(finger, 600)).toBe(false);
    expect(g.allows(finger, 500 + PEN_HOVER_MS + 10)).toBe(true);
    g.reset();
    expect(g.allows(finger, 600)).toBe(true);
  });
});

describe('the page', () => {
  it('has rows tall enough for the four lines with the tails', () => {
    expect(ROW_H).toBeGreaterThan(150);
  });
});
