import { describe, expect, it } from 'vitest';
import { ARTS, ART_BY_ID, THEMES } from '../src/draw/art';
import { LESSONS } from '../src/draw/lessons';
import { ALL_PAGES } from '../src/content/colouring';
import { lessonsFor } from '../src/draw/catalogue';

const ARGS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

/** Is this an SVG path that a browser will draw (right commands, the right number of numbers, starting with a move)? */
function pathProblem(d: string): string | null {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  if (d.replace(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?|[\s,]/g, '')) return 'stray characters';
  if (!tokens.length || tokens[0]!.toUpperCase() !== 'M') return 'does not start with M';
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (!/^[a-zA-Z]$/.test(cmd)) return `number "${cmd}" without a command`;
    const n = ARGS[cmd.toUpperCase()];
    if (n === undefined) return `unknown command ${cmd}`;
    if (n === 0) continue;
    let count = 0;
    while (i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i])) {
      count++;
      i++;
    }
    if (count === 0 || count % n !== 0) return `${cmd} has ${count} numbers (needs a multiple of ${n})`;
  }
  return null;
}

const breath = (): Promise<void> => new Promise((done) => { setTimeout(done, 0); });

describe('the detailed pictures', () => {
  // (the first test that asks for the steps builds every picture: the whole catalogue, which takes a while)
  // (it stops for a breath after each picture: a minute without one and the test runner gives up on this file's messages)
  it('are built only when they are opened, under the name they were listed with', async () => {
    // most pictures are built only when they are opened (lazy.ts): their names are known from the start, and the
    // name a picture is built with must be the name it was listed under (the getter throws otherwise)
    const lazy = ARTS.filter((l) => Object.getOwnPropertyDescriptor(l, 'steps')?.get);
    expect(lazy.length).toBeGreaterThanOrEqual(120);
    for (const l of lazy) {
      expect(l.steps.length, l.id).toBeGreaterThan(0);
      await breath();
    }
  }, 300000);
  it('are many, in themes, each with an id of its own', () => {
    expect(ARTS.length).toBeGreaterThanOrEqual(40);
    expect(new Set(ARTS.map((l) => l.id)).size).toBe(ARTS.length);
    for (const t of THEMES) expect(t.items.length, t.id).toBeGreaterThanOrEqual(4);
    for (const l of ARTS) {
      expect(ART_BY_ID.get(l.id)).toBe(l);
      expect(LESSONS.some((x) => x.id === l.id), `${l.id} clashes with a simple lesson`).toBe(false);
      expect(ALL_PAGES.includes(l.id), `${l.id} clashes with a colouring page`).toBe(false);
    }
  });

  it('are on a square of 200 or 400, level 4, named in both languages, with many steps', () => {
    for (const l of ARTS) {
      expect(l.level, l.id).toBe(4);
      expect([200, 400], l.id).toContain(l.size);
      expect(l.af.length, l.id).toBeGreaterThan(2);
      expect(l.en.length, l.id).toBeGreaterThan(2);
      expect(l.steps.length, l.id).toBeGreaterThanOrEqual(6);
      for (const step of l.steps) {
        expect(step.length, `${l.id}: an empty step`).toBeGreaterThan(0);
        expect(step.length, `${l.id}: a step with too many lines`).toBeLessThanOrEqual(16);
      }
    }
  });

  it('are made of paths a browser can draw', async () => {
    for (const l of ARTS) {
      await breath();
      l.steps.forEach((step, s) =>
        step.forEach((p, k) => {
          expect(pathProblem(p.d), `${l.id} step ${s + 1} piece ${k + 1}: ${p.d.slice(0, 60)}`).toBeNull();
          if (p.clip) expect(pathProblem(p.clip), `${l.id} step ${s + 1} piece ${k + 1} clip`).toBeNull();
        }),
      );
    }
  });

  it('keep every coordinate on the page (a little over is fine)', async () => {
    for (const l of ARTS) {
      await breath();
      for (const step of l.steps) {
        for (const p of step) {
          const nums = (p.d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
          // (arc flags and radii make this loose: only absurd values are caught)
          for (const n of nums) expect(Math.abs(n), `${l.id}`).toBeLessThan((l.size ?? 100) * 2);
        }
      }
    }
  });
});

describe('what each age is offered', () => {
  it('gives the youngest only the simple lessons, and the oldest the detailed ones first', () => {
    expect(lessonsFor('girl', '1').every((l) => l.level <= 3)).toBe(true);
    expect(lessonsFor('boy', '4-5')[0].level).toBe(4);
    expect(lessonsFor('boy', '4-5').filter((l) => l.level === 4)).toHaveLength(ARTS.length);
    expect(lessonsFor(undefined, '2-3').some((l) => l.level === 4)).toBe(true);
    expect(lessonsFor(undefined, '2-3').some((l) => l.level === 1)).toBe(true);
  });
});
