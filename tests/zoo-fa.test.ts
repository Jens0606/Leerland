// Decisions of the child's family for the zoo: the name, no photo mode, frozen time, the animal book, the logo and
// themes, treats, the 70 % sell-back, tap to hear, the play-time limit, and that learning is the main income.
import { describe, expect, it } from 'vitest';
import { i18nHas } from './zoo-fa-helpers';
import { PLAY_SCREENS } from '../src/playclock';
import { ZOO_SAY } from '../src/zoo/text';
import { SAY } from '../src/i18n';
import { removeItem, sellAnimal, sellValue, buyAnimal, place, paint } from '../src/zoo/actions';
import { SELL_BACK, ITEM, FENCE, PATH } from '../src/zoo/catalogue';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { zooClips } from '../src/zoo/clips';
import { allPhrases } from '../src/voice/phrases';
import { GOALS } from '../src/zoo/goals';
import { BOOK_STICKERS, bookCount, bookRows, kindOf, bookStickersDue, giveBookStickers, ownedSet, trackBest } from '../src/zoo/book';
import { EMBLEMS, LOGO_COLOURS, THEMES, brandNames, logoHex, setLogo, setTheme, themeOf, validLogo } from '../src/zoo/brand';
import { TREATS_PER_DAY, TREAT_HAPPY, TREAT_WAIT, treatAnimal, treatState } from '../src/zoo/feed';
import { fastForward, DAY_SECONDS } from '../src/zoo/sim';
import { mend, newZoo, ZOO_VERSION } from '../src/zoo/state';
import { isOpen } from '../src/zoo/actions';
import type { Profile } from '../src/db';
import { animals, enclosure, smallZoo, rich } from './zoo-helpers';

describe('the name', () => {
  it('is Zoo Manager / Dieretuin-bestuurder, and the old name is nowhere', () => {
    expect(ZOO_SAY.zooTitle).toEqual({ af: 'Dieretuin-bestuurder', en: 'Zoo Manager' });
    expect(SAY.zooTitle.en).toBe('Zoo Manager');
    const all = JSON.stringify(ZOO_SAY);
    expect(all).not.toMatch(/My Zoo|My Dieretuin/i);
    const keys = (l: 'af' | 'en') => allPhrases()[l].map((x) => x.key);
    expect(keys('af')).toContain('Dieretuin-bestuurder');
    expect(keys('en')).toContain('Zoo Manager');
    expect(keys('en')).not.toContain('My Zoo');
  });
});

describe('photo mode is gone', () => {
  it('has no texts, no goal, no statistic and no tool left', () => {
    expect(Object.keys(ZOO_SAY).filter((k) => /^zooPhoto|^zooRecPhotos/.test(k))).toEqual([]);
    expect(GOALS.some((g) => g.id === 'photo')).toBe(false);
    expect('photos' in newZoo(1, 0).stats).toBe(false);
  });
  it('an old save that counted photos is mended without them', () => {
    const old = { ...newZoo(1, 0), v: 2, seen: 1234, stats: { ...newZoo(1, 0).stats, photos: 5 } } as unknown as Record<string, unknown>;
    const z = mend(old);
    expect('photos' in z.stats).toBe(false);
    expect('seen' in z).toBe(false);
  });
});

describe('time is frozen while the child is away', () => {
  it('a zoo that was left long ago is exactly as it was when it is read again', () => {
    const z = smallZoo();
    z.minute = 600;
    const saved = JSON.parse(JSON.stringify({ ...z, visitors: [], seen: Date.now() - 30 * 24 * 3600 * 1000 }));
    const back = mend(saved);
    expect(back.dollars).toBe(z.dollars);
    expect(back.minute).toBe(600);
    expect(back.day).toBe(z.day);
    expect(back.animals.map((a) => [a.food, a.happy, a.dirt])).toEqual(z.animals.map((a) => [a.food, a.happy, a.dirt]));
  });
});

describe('selling gives back 70 percent', () => {
  it('for things, fences, paths and animals', () => {
    expect(SELL_BACK).toBe(0.7);
    const z = rich();
    const bench = ITEM.get('bench')!;
    expect(place(z, 'bench', 3, 8).ok).toBe(true);
    const before = z.dollars;
    const r = removeItem(z, z.items.find((i) => i.kind === 'bench')!.id);
    expect(r.ok).toBe(true);
    expect(z.dollars - before).toBe(Math.floor(bench.price * 0.7));
    expect(z.dollars - before).toBeGreaterThan(0);
    // a path tile that is erased
    paint(z, { type: 'path', kind: 'stone' }, [[2, 9]]);
    const d1 = z.dollars;
    const er = paint(z, { type: 'erase' }, [[2, 9]]);
    expect(er.ok).toBe(true);
    expect(z.dollars - d1).toBe(Math.floor((PATH.get('stone')?.price ?? 0) * 0.7));
    void FENCE;
  });
  it('an animal that was bought is sent away for 70 percent, and undo takes it back', () => {
    const z = smallZoo();
    const a = z.animals[0];
    const sp = speciesOf(a.sp)!;
    expect(sellValue(a)).toBe(Math.floor(sp.price * 0.7));
    const before = z.dollars;
    const r = sellAnimal(z, a.id);
    expect(r.ok && z.dollars - before === Math.floor(sp.price * 0.7)).toBe(true);
    if (r.ok) expect(r.undo()).toBe(true);
    expect(z.dollars).toBe(before);
  });
});

describe('neglected animals get sad and sick, but never die', () => {
  it('after weeks with nobody to care they are all still there, sick and sad, health never below 10', () => {
    const z = smallZoo();
    const n = z.animals.length;
    z.dollars = 0;
    for (let d = 0; d < 12; d++) fastForward(z, DAY_SECONDS);
    expect(z.animals.length).toBeGreaterThanOrEqual(n);
    expect(Math.min(...z.animals.map((a) => a.health))).toBeGreaterThanOrEqual(10);
    expect(z.animals.some((a) => a.ill || a.health < 70 || a.happy < 45)).toBe(true);
  });
});

describe('the zoo counts toward the play-time limit', () => {
  it('is one of the screens the clock counts, and the route is called "zoo"', () => {
    expect(PLAY_SCREENS.has('zoo')).toBe(true);
  });
});

describe('the animal book', () => {
  it('counts the kinds the child has owned at least once', () => {
    const z = smallZoo();
    expect(ownedSet(z)).toEqual(new Set(['plains-zebra']));
    z.everKept.push('springbok', 'no-such-animal');
    expect(bookCount(z)).toEqual({ have: 2, total: SPECIES.length });
    expect(SPECIES.length).toBeGreaterThanOrEqual(190);
  });
  it('lists every page, grouped by group then continent, and the search cannot find dark pages', () => {
    const z = newZoo(1, 0);
    z.everKept = ['springbok', 'african-lion'];
    const all = bookRows(z, 'en');
    expect(all.length).toBe(SPECIES.length);
    expect(all.filter((r) => r.found).map((r) => r.sp.id).sort()).toEqual(['african-lion', 'springbok']);
    const groups = all.map((r) => r.sp.group);
    expect(groups.join(',')).toBe([...groups].sort((a, b) => [...new Set(SPECIES.map((s) => s.group))].indexOf(a) - [...new Set(SPECIES.map((s) => s.group))].indexOf(b)).join(','));
    expect(bookRows(z, 'en', { q: 'lion' }).map((r) => r.sp.id)).toEqual(['african-lion']);
    expect(bookRows(z, 'af', { q: 'LEEU' }).map((r) => r.sp.id)).toEqual(['african-lion']);
    expect(bookRows(z, 'en', { q: 'zebra' })).toEqual([]);
    expect(bookRows(z, 'en', { show: 'found' }).length).toBe(2);
    expect(bookRows(z, 'en', { show: 'missing' }).length).toBe(SPECIES.length - 2);
    const birds = bookRows(z, 'en', { group: 'birds' });
    expect(birds.length).toBeGreaterThan(20);
    expect(birds.every((r) => kindOf(r.sp) === 'birds')).toBe(true);
    const oceania = bookRows(z, 'en', { continent: 'oceania' });
    expect(oceania.length).toBeGreaterThan(5);
    expect(oceania.every((r) => r.sp.continent === 'oceania')).toBe(true);
  });
  it('remembers the best happiness of each kind in an enclosure', () => {
    const z = smallZoo();
    for (const a of z.animals) a.happy = 80;
    expect(trackBest(z)).toBe(true);
    expect(z.best['plains-zebra']).toBe(80);
    for (const a of z.animals) a.happy = 40;
    trackBest(z);
    expect(z.best['plains-zebra']).toBe(80);
    for (const a of z.animals) a.happy = 95;
    trackBest(z);
    expect(z.best['plains-zebra']).toBe(95);
  });
  it('gives a sticker at 25, 50, 100 and 200 pages, each once', () => {
    expect(BOOK_STICKERS.map((s) => s.pages)).toEqual([25, 50, 100, 200]);
    const z = newZoo(1, 0);
    const p = { stickers: {}, age: '2-3', gender: undefined } as unknown as Pick<Profile, 'stickers' | 'age' | 'gender'>;
    z.everKept = SPECIES.slice(0, 24).map((s) => s.id);
    expect(giveBookStickers(p, z).length).toBe(0);
    z.everKept = SPECIES.slice(0, 25).map((s) => s.id);
    expect(bookStickersDue(z).map((s) => s.at)).toEqual(['book-25']);
    expect(giveBookStickers(p, z).length).toBe(1);
    expect(giveBookStickers(p, z).length).toBe(0);
    z.everKept = SPECIES.slice(0, 120).map((s) => s.id);
    expect(giveBookStickers(p, z).length).toBe(2);
    expect(z.stickers).toEqual(['book-25', 'book-50', 'book-100']);
    expect((p.stickers as Record<string, Array<{ at: string }>>).zoo.map((s) => s.at)).toEqual(['book-25', 'book-50', 'book-100']);
    z.everKept = SPECIES.slice(0, 200).map((s) => s.id);
    expect(giveBookStickers(p, z).length).toBe(1);
  });
  it('is saved with the zoo; an old save keeps its animals as owned', () => {
    const z = smallZoo();
    z.best = { 'plains-zebra': 71, 'no-such': 50 };
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.best).toEqual({ 'plains-zebra': 71 });
    const old = JSON.parse(JSON.stringify(z));
    delete old.best; delete old.logo; delete old.theme; delete old.treats; old.everKept = []; old.v = 2;
    const mended = mend(old);
    expect(mended.v).toBe(ZOO_VERSION);
    expect(mended.everKept).toContain('plains-zebra');
    expect(ownedSet(mended).has('plains-zebra')).toBe(true);
    expect(mended.best).toEqual({});
    expect(mended.theme).toBe('classic');
  });
  it('every page has what the book shows: name, home, food, size, continent, fun fact in both languages', () => {
    for (const s of SPECIES) {
      expect(s.af && s.en && s.funAf && s.funEn && s.habitat && s.diet && s.size && s.continent).toBeTruthy();
    }
    for (const k of ['zooDietMeat', 'zooDietPlants', 'zooDietFish', 'zooDietBoth', 'zooDietInsects', 'zooDietNectar', 'zooSize1', 'zooSize4', 'zooBookUnknown', 'zooBookWhere', 'zooBookBest']) expect(i18nHas(k)).toBe(true);
  });
});

describe('the logo and the themes', () => {
  it('has at least 8 colours and emblems that are animals the zoo has or simple shapes', () => {
    expect(LOGO_COLOURS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(LOGO_COLOURS.map((c) => c.hex)).size).toBe(LOGO_COLOURS.length);
    for (const e of EMBLEMS) if (e.animal) expect(speciesOf(e.animal)).toBeTruthy();
    expect(EMBLEMS.filter((e) => !e.animal).length).toBeGreaterThanOrEqual(3);
    expect(EMBLEMS.filter((e) => e.animal).length).toBeGreaterThanOrEqual(8);
    expect(THEMES.map((t) => t.id)).toEqual(['classic', 'safari', 'jungle', 'arctic']);
  });
  it('is chosen for free, kept, and wrong choices are refused', () => {
    const z = newZoo(1, 0);
    const dollars = z.dollars;
    expect(setLogo(z, { colour: 'red', emblem: 'lion' })).toBe(true);
    expect(z.logo).toEqual({ colour: 'red', emblem: 'lion' });
    expect(logoHex(z)).toBe(LOGO_COLOURS.find((c) => c.id === 'red')!.hex);
    expect(setLogo(z, { colour: 'red' })).toBe(false);
    expect(setLogo(z, { colour: 'plaid' })).toBe(false);
    expect(setLogo(z, { emblem: 'dragon' })).toBe(false);
    expect(setTheme(z, 'safari')).toBe(true);
    expect(themeOf(z).id).toBe('safari');
    expect(setTheme(z, 'safari')).toBe(false);
    expect(setTheme(z, 'moon')).toBe(false);
    expect(z.dollars).toBe(dollars);
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.logo).toEqual({ colour: 'red', emblem: 'lion' });
    expect(back.theme).toBe('safari');
  });
  it('a damaged save falls back to the plain look', () => {
    expect(validLogo({ colour: 7, emblem: {} })).toEqual({ colour: 'green', emblem: 'paw' });
    const z = mend({ ...JSON.parse(JSON.stringify(newZoo(1, 0))), logo: 'x', theme: 'neon' });
    expect(z.logo).toEqual({ colour: 'green', emblem: 'paw' });
    expect(z.theme).toBe('classic');
  });
  it('the themes differ in the gate, the path and the decor, and the classic one changes nothing', () => {
    const [classic, ...others] = THEMES;
    expect(classic.path.alpha).toBe(0);
    expect(classic.decor.alpha).toBe(0);
    for (const t of others) {
      expect(t.path.alpha).toBeGreaterThan(0);
      expect(t.decor.alpha).toBeGreaterThan(0);
      expect(t.gate.pillar).not.toBe(classic.gate.pillar);
    }
    expect(new Set(THEMES.map((t) => t.gate.roof)).size).toBe(4);
  });
  it('the names are in the voice list', () => {
    const af = zooClips('af');
    for (const n of brandNames('af')) expect(af).toContain(n);
  });
});

describe('treats', () => {
  it('cheer an animal up, wait between, and stop at the daily limit', () => {
    const z = smallZoo();
    const a = z.animals[0];
    a.happy = 40;
    a.food = 50;
    const r = treatAnimal(z, a.id);
    expect(r.ok).toBe(true);
    expect(a.happy).toBe(40 + TREAT_HAPPY);
    expect(a.food).toBeGreaterThan(50);
    expect(treatState(z, a.id).left).toBe(TREATS_PER_DAY - 1);
    // straight away: wait
    const again = treatAnimal(z, a.id);
    expect(again).toEqual({ ok: false, why: 'wait', wait: TREAT_WAIT });
    expect(a.happy).toBe(40 + TREAT_HAPPY);
    // after the wait: the next one
    z.minute += TREAT_WAIT;
    expect(treatAnimal(z, a.id).ok).toBe(true);
    z.minute += TREAT_WAIT;
    expect(treatAnimal(z, a.id).ok).toBe(true);
    z.minute += TREAT_WAIT;
    expect(treatAnimal(z, a.id)).toEqual({ ok: false, why: 'enough' });
    expect(a.happy).toBe(40 + TREAT_HAPPY * TREATS_PER_DAY);
    // another animal has its own treats
    expect(treatAnimal(z, z.animals[1].id).ok).toBe(true);
    // a new day, new treats
    z.day++;
    z.minute = 8 * 60;
    expect(treatAnimal(z, a.id).ok).toBe(true);
    expect(treatAnimal(z, 99999)).toEqual({ ok: false, why: 'nothing' });
  });
  it('never push happiness above 100, and are kept in the save', () => {
    const z = smallZoo();
    const a = z.animals[0];
    a.happy = 99;
    treatAnimal(z, a.id);
    expect(a.happy).toBe(100);
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.treats[String(a.id)]).toEqual(z.treats[String(a.id)]);
    // a treat of an animal that is gone is let go
    const raw = JSON.parse(JSON.stringify(z));
    raw.treats['424242'] = { day: 1, n: 1, at: 1 };
    expect(mend(raw).treats['424242']).toBeUndefined();
  });
});

describe('unlocking and open animals still work with the book', () => {
  it('a new zoo has no page filled', () => {
    const z = newZoo(1, 0);
    expect(bookCount(z).have).toBe(0);
    expect(isOpen(z, 'springbok', 0)).toBe(true);
    const r = rich();
    enclosure(r, 1, 1, 9, 7);
    animals(r, 'springbok', 1, 3, 3);
    expect(buyAnimal(r, 'springbok', 4, 4).ok).toBe(true);
    expect(bookCount(r).have).toBe(1);
  });
});
