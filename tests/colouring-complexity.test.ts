import { describe, expect, it } from 'vitest';
import { ARTS } from '../src/draw/art';
import { COLOURING_MIN_REGIONS, REGIONS } from '../src/draw/complexity';
import { COLOURING_PAGES, colouringTabs, isColourable } from '../src/draw/catalogue';

describe('colouring pages are complex ones only', () => {
  it('has a measured score for every detailed picture', () => {
    for (const a of ARTS) expect(REGIONS[a.id], a.id).toBeGreaterThan(0);
  });
  it('offers only pictures at or above the threshold, to every grade', () => {
    const pages = COLOURING_PAGES();
    expect(pages.length).toBeGreaterThanOrEqual(60);
    for (const l of pages) expect(REGIONS[l.id], l.id).toBeGreaterThanOrEqual(COLOURING_MIN_REGIONS);
    expect(pages.every(isColourable)).toBe(true);
    expect(new Set(pages.map((l) => l.id)).size).toBe(pages.length);
  });
  it('hides what is below it', () => {
    const offered = new Set(COLOURING_PAGES().map((l) => l.id));
    for (const a of ARTS) expect(offered.has(a.id), a.id).toBe(REGIONS[a.id] >= COLOURING_MIN_REGIONS);
  });
  it('has at least eight shipped dense pictures, all offered', () => {
    const dense = ARTS.filter((a) => a.id.startsWith('dense-'));
    expect(dense.length).toBeGreaterThanOrEqual(8);
    for (const a of dense) expect(isColourable(a), a.id).toBe(true);
  });
  it('gives every tab pictures, and a theme tab only when it has enough', () => {
    for (const t of colouringTabs()) expect(t.items.length, t.id).toBeGreaterThanOrEqual(t.id === 'more' ? 1 : 4);
  });
});
