import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALL_PAGES, FIRST, GROUPS, forYou, groupOf, groupsFor } from '../src/content/colouring';
import { ALL_SWATCHES, CRAYONS, EARTH, SPECTRUM, hsl, isHex, packColour, sliderColour } from '../src/draw/palette';
import { LESSONS, LESSON_BY_ID, lessonSvg, lessonsFor } from '../src/draw/lessons';
import { addPoint } from '../src/draw/pad';
import { findRegions, outlineOf } from '../src/draw/regions';
import { game, GAMES, ISLANDS, gamesFor } from '../src/games/registry';
import { registerGames } from '../src/games/index';
import { LESSONS as TUTOR } from '../src/content/lessons';
import { GRADE_BANDS } from '../src/levels';

/** A picture of coloured rectangles, as the pixels of a canvas. */
function picture(w: number, h: number, boxes: Array<[number, number, number, number, [number, number, number]]>, bg: [number, number, number, number] = [0, 0, 0, 0]) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) data.set(bg, i * 4);
  for (const [x0, y0, x1, y1, c] of boxes) {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) data.set([c[0], c[1], c[2], 255], (y * w + x) * 4);
  }
  return data;
}

describe('the areas of a picture', () => {
  it('finds each flat area, and the see-through background', () => {
    const px = picture(60, 40, [[5, 5, 30, 35, [220, 40, 40]], [34, 5, 55, 35, [40, 40, 220]]]);
    const r = findRegions(px, 60, 40, { minArea: 20 });
    expect(r.count).toBe(3);
    const at = (x: number, y: number) => r.label[y * 60 + x];
    expect(at(15, 20)).not.toBe(at(45, 20));
    expect(at(15, 20)).not.toBe(at(1, 1));
    expect(at(1, 1)).toBe(at(58, 38));
    // one area is one number all through
    expect(new Set([at(8, 8), at(25, 30), at(12, 33)]).size).toBe(1);
  });

  it('keeps a smooth change of colour (a shading) as one area', () => {
    const w = 80;
    const data = new Uint8ClampedArray(w * 20 * 4);
    for (let y = 0; y < 20; y++) for (let x = 0; x < w; x++) data.set([100 + x, 120, 140, 255], (y * w + x) * 4);
    expect(findRegions(data, w, 20).count).toBe(1);
  });

  it('does not let the blurred edge between two colours join them', () => {
    const w = 60;
    const data = new Uint8ClampedArray(w * 20 * 4);
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < w; x++) {
        // 30 pixels red, 30 blue, with a steep ramp of three pixels between
        const k = Math.max(0, Math.min(1, (x - 28) / 3));
        data.set([Math.round(220 * (1 - k) + 30 * k), 40, Math.round(30 * (1 - k) + 220 * k), 255], (y * w + x) * 4);
      }
    }
    const r = findRegions(data, w, 20, { minArea: 10 });
    expect(r.count).toBe(2);
    expect(r.label[5]).not.toBe(r.label[55]);
  });

  it('joins specks to the area they sit in', () => {
    const px = picture(50, 50, [[5, 5, 45, 45, [200, 60, 60]], [20, 20, 25, 25, [255, 255, 255]]]);
    expect(findRegions(px, 50, 50, { minArea: 30 }).count).toBe(2);
    expect(findRegions(px, 50, 50, { minArea: 2 }).count).toBe(3);
  });

  it('draws an outline exactly where two areas meet', () => {
    const px = picture(40, 20, [[0, 0, 20, 20, [200, 0, 0]], [20, 0, 40, 20, [0, 0, 200]]], [255, 255, 255, 255]);
    const r = findRegions(px, 40, 20, { minArea: 10 });
    const line = outlineOf(r, 0);
    for (let y = 0; y < 20; y++) {
      expect(line[y * 40 + 19]).toBe(1);
      expect(line[y * 40 + 5]).toBe(0);
      expect(line[y * 40 + 30]).toBe(0);
    }
    const thick = outlineOf(r, 1);
    expect(thick[10 * 40 + 18]).toBe(1);
    expect(thick[10 * 40 + 20]).toBe(1);
    expect(thick[10 * 40 + 22]).toBe(0);
    expect(thick[10 * 40 + 10]).toBe(0);
  });
});

describe('colours', () => {
  it('offers plenty: a crayon box, a spectrum, earth tones, all different', () => {
    expect(CRAYONS).toHaveLength(12);
    expect(SPECTRUM).toHaveLength(96);
    expect(EARTH.length).toBeGreaterThanOrEqual(24);
    expect(ALL_SWATCHES.length).toBeGreaterThanOrEqual(130);
    for (const s of ALL_SWATCHES) expect(isHex(s.hex), s.hex).toBe(true);
    // (the buttons are found by their colour, so colours may not repeat)
    const spectrum = new Set(SPECTRUM.map((s) => s.hex));
    expect(spectrum.size).toBe(SPECTRUM.length);
  });

  it('turns hue, saturation and lightness into the right colours', () => {
    expect(hsl(0, 100, 50)).toBe('#ff0000');
    expect(hsl(120, 100, 50)).toBe('#00ff00');
    expect(hsl(240, 100, 50)).toBe('#0000ff');
    expect(hsl(0, 0, 100)).toBe('#ffffff');
    expect(isHex(sliderColour(200, 55))).toBe(true);
    expect(sliderColour(0, 1)).not.toBe(sliderColour(0, 99));
  });

  it('packs a colour the way a canvas holds it', () => {
    expect(packColour('#ffffff')).toBe(0xffffffff);
    expect(packColour('#ff0000')).toBe(0xff0000ff);
    expect(packColour('#0000ff')).toBe(0xffff0000);
    const px = new Uint8ClampedArray(new Uint32Array([packColour('#12ab34')]).buffer);
    expect([...px]).toEqual([0x12, 0xab, 0x34, 255]);
  });
});

describe('the pages to colour', () => {
  const have = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));

  it('are hundreds, every one a real picture of the set', () => {
    expect(ALL_PAGES.length).toBeGreaterThanOrEqual(500);
    for (const name of ALL_PAGES) expect(have.has(name), name).toBe(true);
    expect(new Set(ALL_PAGES).size).toBe(ALL_PAGES.length);
  });

  it('come in groups with names in both languages and enough in each', () => {
    expect(GROUPS.length).toBeGreaterThanOrEqual(18);
    expect(new Set(GROUPS.map((g) => g.id)).size).toBe(GROUPS.length);
    for (const g of GROUPS) {
      expect(g.af.length && g.en.length, g.id).toBeTruthy();
      expect(g.items.length, g.id).toBeGreaterThanOrEqual(20);
      expect(have.has(g.pic), g.pic).toBe(true);
      expect(groupOf(g.items[0])?.items.includes(g.items[0])).toBe(true);
    }
  });

  it('put what suits a girl, a boy, or neither first, and lose nothing', () => {
    const ids = (g: 'girl' | 'boy' | 'other' | undefined) => groupsFor(g).map((x) => x.id);
    expect(ids('girl').slice(0, 3)).toEqual(FIRST.girl.slice(0, 3));
    expect(ids('boy')[0]).toBe('cars');
    expect(ids('girl')[0]).toBe('fairy');
    expect(ids(undefined)).toEqual(ids('other'));
    for (const who of ['girl', 'boy', 'other'] as const) expect([...ids(who)].sort()).toEqual(GROUPS.map((g) => g.id).sort());
    for (const id of Object.values(FIRST).flat()) expect(GROUPS.some((g) => g.id === id), id).toBe(true);
  });

  it('have a "for you" list that is different for a girl and a boy', () => {
    const girl = forYou('girl');
    const boy = forYou('boy');
    expect(girl.length).toBeGreaterThanOrEqual(20);
    expect(boy.length).toBeGreaterThanOrEqual(20);
    expect(new Set(girl).size).toBe(girl.length);
    expect(girl).toContain('unicorn');
    expect(boy).toContain('automobile');
    expect(girl).not.toContain('automobile');
    expect(boy).not.toContain('unicorn');
    for (const name of [...girl, ...boy]) expect(ALL_PAGES).toContain(name);
  });

  it('keep clear of things that are not for children', () => {
    const no = /skull|bomb|dagger|sword|cigarette|beer|wine|cocktail|sake|champagne|syringe|pill|coffin|funeral|knife|gun|pistol|grave|zombie|vampire|(^|-)poo($|-)|blood|smoking|water-pistol/;
    for (const name of ALL_PAGES) expect(no.test(name), name).toBe(false);
  });
});

describe('the drawing lessons', () => {
  const COMMANDS = /^[MmLlHhVvQqAaZz0-9.\-\s,]+$/;

  it('are many, with names in both languages and ids that can be written in an address', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const l of LESSONS) {
      expect(l.id).toMatch(/^[a-z]+$/);
      expect(l.af && l.en, l.id).toBeTruthy();
      expect([1, 2, 3]).toContain(l.level);
      expect(LESSON_BY_ID.get(l.id)).toBe(l);
    }
  });

  it('go one small step at a time (one to three lines each) and are not too long or short', () => {
    for (const l of LESSONS) {
      expect(l.steps.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.steps.length, l.id).toBeLessThanOrEqual(8);
      for (const step of l.steps) {
        expect(step.length, `${l.id} has an empty step`).toBeGreaterThanOrEqual(1);
        expect(step.length, `${l.id} has too much in one step`).toBeLessThanOrEqual(5);
      }
    }
  });

  it('are made of valid lines that stay on the page', () => {
    for (const l of LESSONS) {
      for (const step of l.steps) {
        for (const p of step) {
          expect(COMMANDS.test(p.d), `${l.id}: ${p.d}`).toBe(true);
          expect(p.d.startsWith('M'), `${l.id}: ${p.d}`).toBe(true);
          // every number that is a coordinate lies on the 100 × 100 page (a little beyond is allowed for round shapes)
          const numbers = (p.d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
          for (const n of numbers) expect(n, `${l.id}: ${p.d}`).toBeGreaterThanOrEqual(-2);
          for (const n of numbers) expect(n, `${l.id}: ${p.d}`).toBeLessThanOrEqual(104);
        }
      }
    }
  });

  it('start easy: there are lessons of every level, easiest first in the list', () => {
    for (const level of [1, 2, 3]) expect(LESSONS.some((l) => l.level === level), `level ${level}`).toBe(true);
    for (const who of ['girl', 'boy', 'other', undefined] as const) {
      const list = lessonsFor(who);
      expect(list).toHaveLength(LESSONS.length);
      const levels = list.map((l) => l.level);
      expect(levels).toEqual([...levels].sort());
    }
    expect(lessonsFor('girl').filter((l) => l.level === 2)[0].id).toBe('unicorn');
    expect(lessonsFor('boy').filter((l) => l.level === 2)[0].id).toBe('car');
  });

  it('can be shown whole or up to a step', () => {
    const cat = LESSON_BY_ID.get('cat')!;
    const whole = lessonSvg(cat);
    const first = lessonSvg(cat, 1);
    expect(whole.length).toBeGreaterThan(first.length);
    expect((first.match(/<path/g) ?? []).length).toBe(cat.steps[0].length);
    expect((whole.match(/<path/g) ?? []).length).toBe(cat.steps.flat().length);
  });
});

describe('a line made with a finger', () => {
  it('keeps points that are apart and drops those piled on each other', () => {
    const pts = [{ x: 0, y: 0 }];
    addPoint(pts, { x: 0.3, y: 0.2 });
    addPoint(pts, { x: 5, y: 0 });
    addPoint(pts, { x: 5.4, y: 0.4 });
    addPoint(pts, { x: 9, y: 3 });
    expect(pts).toEqual([{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 9, y: 3 }]);
  });
});

describe('the island', () => {
  registerGames();

  it('is there, quiet, and open to every age with three games', () => {
    const island = ISLANDS.find((i) => i.id === 'arts');
    expect(island?.quiet).toBe(true);
    for (const age of GRADE_BANDS) expect(gamesFor('arts', age).map((g) => g.id)).toEqual(expect.arrayContaining(['learn', 'colour', 'sketch']));
    for (const other of ISLANDS.filter((i) => i.id !== 'arts')) expect(other.quiet).toBeFalsy();
  });

  it('gives no points and is not judged (the games are played for fun)', () => {
    for (const g of GAMES.filter((x) => x.island === 'arts' && ['learn', 'colour', 'sketch'].includes(x.id))) {
      expect(g.fun, g.id).toBe(true);
      expect(g.bands, g.id).toBeUndefined();
    }
  });

  it('has a lesson from the tutor for each game', () => {
    for (const id of ['learn', 'colour', 'sketch']) {
      expect(game(id), id).toBeDefined();
      expect(TUTOR[id]?.length, id).toBeGreaterThanOrEqual(2);
    }
  });
});
