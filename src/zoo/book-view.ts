// The animal book: every kind of animal of the zoo on a page. A page that the child has not earned yet (by owning that
// animal once) is a dark shape and "???"; an earned page shows the picture in colour, the name, the home, what it eats,
// its size, the fun fact (read aloud), where in the world it lives and how happy it was in the child's best enclosure.
import { lang, t, ui, type SayKey, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { ANIMAL_KINDS, BOOK_STICKERS, bookCount, bookRows, type AnimalKind, type BookQuery } from './book';
import { CONTINENTS, type Diet, type Species } from './types';
import { SPECIES } from './data';
import type { PanelCtx } from './panels';
import { drawAnimalPicture } from './render';

const GROUP_KEY: Record<string, SayKey> = {
  africa: 'zooGrAfrica', asia: 'zooGrAsia', europe: 'zooGrEurope', oceania: 'zooGrOceania', americas: 'zooGrAmericas', polar: 'zooGrPolar', ocean: 'zooGrOcean', birds: 'zooGrBirds', reptiles: 'zooGrReptiles',
};
const CONT_KEY: Record<string, SayKey> = {
  africa: 'zooCoAfrica', asia: 'zooCoAsia', europe: 'zooCoEurope', 'north-america': 'zooCoNorthAmerica', 'south-america': 'zooCoSouthAmerica', oceania: 'zooCoOceania',
  antarctica: 'zooCoAntarctica', arctic: 'zooCoArctic', ocean: 'zooCoOcean', world: 'zooCoWorld',
};
const HABITAT_KEY: Record<string, SayKey> = {
  savanna: 'zooHaSavanna', forest: 'zooHaForest', jungle: 'zooHaJungle', desert: 'zooHaDesert', arctic: 'zooHaArctic', ocean: 'zooHaOcean', wetland: 'zooHaWetland', grass: 'zooHaGrass', rock: 'zooHaRock', aviary: 'zooHaAviary', reptile: 'zooHaReptile', farm: 'zooHaFarm',
};
const DIET_KEY: Record<Diet, SayKey> = { meat: 'zooDietMeat', plants: 'zooDietPlants', fish: 'zooDietFish', both: 'zooDietBoth', insects: 'zooDietInsects', nectar: 'zooDietNectar' };
const SIZE_KEY: Record<1 | 2 | 3 | 4, SayKey> = { 1: 'zooSize1', 2: 'zooSize2', 3: 'zooSize3', 4: 'zooSize4' };

export const groupName = (g: string): string => (GROUP_KEY[g] ? t(GROUP_KEY[g]) : g);
export const continentName = (c: string): string => (CONT_KEY[c] ? t(CONT_KEY[c]) : c);
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const spFact = (s: Species): string => (lang() === 'af' ? s.funAf : s.funEn);

/** How many pages are drawn at first, and added by "Show more". */
const PAGE = 36;
/** What the book remembers between two openings. */
/** The words of the kinds of animal in the first row of filters. */
export const ANIMAL_KIND_WORD: Record<AnimalKind, UiKey> = { mammals: 'zuxKindMammals', birds: 'zuxKindBirds', reptiles: 'zuxKindReptiles', ocean: 'zuxKindOcean', prehistoric: 'zuxKindPrehistoric' };

const state: Required<BookQuery> & { shown: number } = { q: '', group: 'all', continent: 'all', show: 'all', shown: PAGE };

/** An animal picture of a size, in colour or as a dark shape. */
export function animalCanvas(sp: Species, size: number, dark = false): HTMLCanvasElement {
  const c = h('canvas', { class: `zoo-thumb ${dark ? 'zoo-dark' : ''}`.trim(), width: size * 2, height: size * 2 });
  c.style.width = `${size}px`;
  c.style.height = `${size}px`;
  const paint = (first: boolean): void => {
    const g = c.getContext('2d');
    if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    g.scale(2, 2);
    try {
      drawAnimalPicture(g, sp, size, first ? () => paint(false) : undefined, dark);
      if (dark) {
        // a silhouette: everything that was painted becomes one dark colour
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = '#2d2a36';
        g.fillRect(0, 0, size, size);
      }
    } catch { /* a missing picture is simply not drawn */ }
  };
  paint(true);
  return c;
}

/** Opens the book (the list). */
export function bookPanel(ctx: PanelCtx, cards?: { open: () => void; unseen: number; extras?: () => void }): void {
  const zoo = ctx.zoo;
  const count = bookCount(zoo);
  const next = BOOK_STICKERS.find((s) => count.have < s.pages);
  const head = h('div', { class: 'zoo-book-head', 'data-have': count.have, 'data-total': count.total },
    h('strong', { class: 'book-count' }, `${count.have}/${count.total}`), h('span', { class: 'zoo-sub' }, t('zooBookPages')),
    h('span', { class: 'meter-bar book-bar' }, h('span', { class: 'meter-fill good', style: `width:${(100 * count.have) / Math.max(1, count.total)}%` })),
    next ? h('small', { class: 'zoo-sub book-next' }, `${t('zooBookSticker')} ${next.pages}: ${count.have}/${next.pages}`) : null);
  const search = h('input', { class: 'zoo-book-search', type: 'search', placeholder: t('zooBookSearch'), 'aria-label': t('zooBookSearch'), value: state.q }) as HTMLInputElement;
  const chips = h('div', { class: 'zoo-groups zoo-book-show' });
  const groups = h('div', { class: 'zoo-groups zoo-book-groups' });
  const conts = h('div', { class: 'zoo-groups zoo-book-conts' });
  const grid = h('div', { class: 'card-grid zoo-grid zoo-book-grid' });
  const more = button('pill act zoo-book-more', () => { state.shown += PAGE; drawGrid(); }, t('zooBookMore'));
  more.dataset.action = 'book-more';
  const chip = (label: string, on: boolean, attr: [string, string], pick: () => void): HTMLButtonElement => {
    const b = button(`pill act ${on ? 'on' : ''}`.trim(), () => { state.shown = PAGE; pick(); drawAll(); }, label);
    b.dataset[attr[0]] = attr[1];
    return b;
  };
  const drawChips = (): void => {
    chips.replaceChildren(...(['all', 'found', 'missing'] as const).map((k) => chip(k === 'all' ? t('zooAll') : k === 'found' ? t('zooBookFound') : t('zooBookMissing'), state.show === k, ['show', k], () => { state.show = k; })));
    groups.replaceChildren(h('span', { class: 'zoo-groups-name' }, ui('zuxKind')), ...['all', ...ANIMAL_KINDS].map((g) => chip(g === 'all' ? t('zooAll') : ui(ANIMAL_KIND_WORD[g as AnimalKind]), state.group === g, ['group', g], () => { state.group = g; })));
    conts.replaceChildren(h('span', { class: 'zoo-groups-name' }, ui('zuxLives')), ...['all', ...CONTINENTS.filter((c) => SPECIES.some((s) => s.continent === c))].map((c) => chip(c === 'all' ? t('zooAll') : continentName(c), state.continent === c, ['continent', c], () => { state.continent = c; })));
  };
  const drawGrid = (): void => {
    const rows = bookRows(zoo, lang(), state);
    const part = rows.slice(0, state.shown);
    grid.dataset.rows = String(rows.length);
    grid.dataset.shown = String(part.length);
    grid.replaceChildren(...(rows.length === 0 ? [h('p', { class: 'panel-note book-none' }, t('zooBookNone'))] : part.map((r) => {
      const c = button(`shop-card zoo-card book-card ${r.found ? 'found' : 'dark'}`, () => {
        if (r.found) detail(r.sp.id);
        else { sfx('tap'); void say(t('zooBookUnknown')); }
      }, animalCanvas(r.sp, 84, !r.found), h('span', { class: 'shop-name' }, r.found ? spName(r.sp) : '???'));
      c.dataset.kind = r.sp.id;
      c.dataset.found = r.found ? '1' : '0';
      if (!r.found) c.setAttribute('aria-label', t('zooBookUnknown'));
      return c;
    })));
    more.hidden = rows.length <= part.length;
    if (!more.hidden) grid.append(more);
  };
  const drawAll = (): void => { drawChips(); drawGrid(); };
  let timer = 0;
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => { state.q = search.value; state.shown = PAGE; drawGrid(); }, 150);
  });
  const cardsBtn = cards ? button('pill act b3-cards-open', () => cards.open(), pic('card-index-dividers'), h('span', {}, ui('b3Cards')), cards.unseen ? h('span', { class: 'badge' }, String(cards.unseen)) : null) : null;
  if (cardsBtn) cardsBtn.dataset.action = 'cards-open';
  const extrasBtn = cards?.extras ? button('pill act b5-extras-open', () => cards.extras!(), pic('sparkles'), h('span', {}, ui('b5Open'))) : null;
  if (extrasBtn) extrasBtn.dataset.action = 'extras-open';
  ctx.panel('zoo-book zoo-tall', t('zooBook'), [t('zooBook')], head, cardsBtn || extrasBtn ? h('div', { class: 'zoo-groups b5-book-row' }, cardsBtn, extrasBtn) : null, search, h('div', { class: 'zoo-book-filters' }, chips, groups, conts), h('div', { class: 'zoo-scroll' }, grid));
  drawAll();

  /** One page of the book. */
  function detail(id: string): void {
    const sp = SPECIES.find((s) => s.id === id);
    if (!sp) return;
    const best = zoo.best[sp.id] ?? 0;
    const clips = [spName(sp), spFact(sp)];
    const row = (label: string, value: string, extra: Record<string, string> = {}): HTMLElement => h('div', { class: 'zoo-fact-row book-row', ...extra }, h('span', {}, label), h('strong', {}, value));
    const back = button('pill act', () => bookPanel(ctx, cards), t('zooBookBack'));
    back.dataset.action = 'book-back';
    const dd = ctx.panel('zoo-book-page zoo-animal', spName(sp), clips,
      h('div', { class: 'zoo-card-head' }, animalCanvas(sp, 120), h('div', {}, h('p', { class: 'zoo-fact book-fact' }, spFact(sp)))),
      h('div', { class: 'zoo-facts' },
        row(t('zooBookHome'), t(HABITAT_KEY[sp.habitat] ?? 'zooHaGrass')),
        row(t('zooBookEats'), t(DIET_KEY[sp.diet] ?? 'zooDietPlants')),
        row(t('zooBookSize'), t(SIZE_KEY[sp.size] ?? 'zooSize2')),
        row(t('zooBookWhere'), continentName(sp.continent), { 'data-continent': sp.continent }),
        row(t('zooBookGroup'), groupName(sp.group))),
      h('p', { class: 'zoo-sub book-best', 'data-best': best }, best > 0 ? `${t('zooBookBest')}: ${best}%` : t('zooBookNotYet')),
      best > 0 ? h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${best >= 66 ? 'good' : best >= 36 ? 'mid' : 'bad'}`, style: `width:${best}%` })) : null,
      h('div', { class: 'dialog-actions' }, back));
    dd.el.dataset.species = sp.id;
    void say(clips);
  }
}

