import { describe, expect, it } from 'vitest';
import { EXTRA_THINGS, SCENES, seekClips, thing } from '../src/content/seek';
import { DRAWN, SCENERY } from '../src/games/seek/art';
import { PICTURE_H, PICTURE_W, STEPS, layout, stepOf, visibleShare } from '../src/games/seek/layout';
import { LANGS } from '../src/i18n';
import { phrasesFor } from '../src/voice/phrases';
import { existsSync } from 'node:fs';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

describe('the hiding game: things and places', () => {
  it('every thing of every place exists, with a picture or a drawing', () => {
    for (const scene of SCENES) {
      expect(scene.things.length, scene.id).toBeGreaterThanOrEqual(20);
      expect(new Set(scene.things).size, `${scene.id} has a thing twice`).toBe(scene.things.length);
      for (const id of scene.things) {
        const x = thing(id);
        expect(Boolean(x.pic) !== Boolean(x.draw), id).toBe(true);
        if (x.draw) expect(DRAWN[x.draw], id).toBeTruthy();
        expect(x.af.length).toBeGreaterThan(1);
        expect(x.en.length).toBeGreaterThan(1);
      }
      expect(SCENERY[scene.id]).toBeTruthy();
    }
  });

  it('the pictures of the set are among the copied files (when they have been copied)', () => {
    if (!existsSync('public/pics/ball.svg') && !existsSync('public/pics/soccer-ball.svg')) return;
    for (const x of EXTRA_THINGS) if (x.pic) expect(existsSync(`public/pics/${x.pic}.svg`), x.pic).toBe(true);
  });

  it('every thing asked for can be said', () => {
    for (const l of LANGS) {
      const keys = new Set(phrasesFor(l).map((p) => p.key));
      for (const clip of seekClips(l)) expect(keys.has(clip), clip).toBe(true);
    }
  });
});

describe('the hiding game: how the things lie', () => {
  it('every step has the number of things it says, inside the picture, the one to find once', () => {
    const rnd = seeded(5);
    for (const scene of SCENES) {
      for (let tier = 1; tier <= 7; tier++) {
        for (let i = 0; i < 6; i++) {
          const target = scene.things[Math.floor(rnd() * scene.things.length)];
          const items = layout(scene.id, tier, rnd, target);
          expect(items.filter((x) => x.target)).toHaveLength(1);
          expect(items.filter((x) => x.id === target)).toHaveLength(1);
          expect(items.length, `${scene.id} ${tier}`).toBeGreaterThanOrEqual(Math.ceil(STEPS[tier].count * 0.8));
          for (const x of items) {
            expect(x.x - x.size / 2).toBeGreaterThanOrEqual(0);
            expect(x.y - x.size / 2).toBeGreaterThanOrEqual(0);
            expect(x.x + x.size / 2).toBeLessThanOrEqual(PICTURE_W);
            expect(x.y + x.size / 2).toBeLessThanOrEqual(PICTURE_H);
          }
        }
      }
    }
  });

  it('the one to find stays in sight as much as the step allows', () => {
    const rnd = seeded(11);
    for (const scene of SCENES) {
      for (let tier = 1; tier <= 7; tier++) {
        for (let i = 0; i < 10; i++) {
          const target = scene.things[Math.floor(rnd() * scene.things.length)];
          const items = layout(scene.id, tier, rnd, target);
          expect(visibleShare(items), `${scene.id} ${tier}`).toBeGreaterThanOrEqual(stepOf(tier).visible - 0.001);
        }
      }
    }
  });

  it('later steps have more and smaller things; the first steps do not overlap', () => {
    for (let t = 2; t <= 7; t++) {
      expect(STEPS[t].count).toBeGreaterThan(STEPS[t - 1].count);
      expect(STEPS[t].size).toBeLessThan(STEPS[t - 1].size);
    }
    const rnd = seeded(3);
    for (let i = 0; i < 20; i++) {
      const items = layout('beach', 1, rnd, 'ball');
      for (const a of items) for (const b of items) {
        if (a === b) continue;
        const w = Math.min(a.x + a.size / 2, b.x + b.size / 2) - Math.max(a.x - a.size / 2, b.x - b.size / 2);
        const h = Math.min(a.y + a.size / 2, b.y + b.size / 2) - Math.max(a.y - a.size / 2, b.y - b.size / 2);
        expect(w > 0 && h > 0, 'step 1 things lie apart').toBe(false);
      }
    }
  });

  it('the same seed gives the same picture', () => {
    const a = layout('zoo', 5, seeded(9), 'lion');
    const b = layout('zoo', 5, seeded(9), 'lion');
    expect(a).toEqual(b);
  });
});
