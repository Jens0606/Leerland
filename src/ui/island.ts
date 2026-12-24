// One island: its games, as big cards.
import { go, replace, state, type Screen } from '../app';
import { listProgress } from '../db';
import { lang, t, ui } from '../i18n';
import { SUBJECT_NAME } from '../subjects-text';
import { subjectOf } from '../subjects';
import { playersOfSeats } from '../games/duel/seats';
import { avatar } from './common';
import { say } from '../voice/player';
import { ISLANDS, gamesFor, rememberIsland, type IslandId } from '../games/registry';
import { button, h, pic, stars } from './dom';
import { areaOf, areasFor, rememberArea, rememberedArea } from './island-areas';
import { playerChip, topBar } from './common';

export async function islandScreen(args: string[]): Promise<Screen> {
  const island = ISLANDS.find((i) => i.id === (args[0] as IslandId));
  const p = state.profile!;
  if (!island) {
    replace('/map');
    return { el: h('main', {}) };
  }
  rememberIsland(island.id);
  const progress = await listProgress(p.id);
  const games = gamesFor(island.id, p.age);
  // The course (the headline of its island) has a wide tile of its own above everything else; the practice games are a grid.
  const courses = h('div', { class: games.length <= 6 ? 'game-grid few course-row' : 'game-grid course-row' });
  const cards = h('div', { class: games.length <= 6 ? 'game-grid few' : 'game-grid' });
  for (const g of games) {
    const mine = progress.filter((x) => x.game === g.id);
    // Writing games show the stars of all letters together; the others show the best round at this age level.
    const earned = g.picker ? mine.reduce((sum, x) => sum + x.stars, 0) : (mine.find((x) => x.item === p.age)?.stars ?? 0);
    const badge = g.picker
      ? h('span', { class: 'game-count' }, h('span', { class: 'star on' }, '★'), `${earned}`)
      : stars(earned);
    const b = button('game-card', () => {
      void say(t(g.title));
      go(`/game/${g.id}`);
    }, pic(g.pic, 'game-pic'), h('span', { class: 'game-name' }, t(g.title)), g.course ? h('span', { class: 'game-sub' }, ui('courseTile')) : null, island.quiet ? null : badge);
    if (g.course) b.classList.add('course-card');
    b.dataset.game = g.id;
    b.dataset.subject = subjectOf(g.id, g.island, lang()) ?? '';
    const area = g.course ? undefined : areaOf(island.id, g.id);
    if (area) b.dataset.area = area;
    (g.course ? courses : cards).append(b);
  }
  // A big island is split into areas (a row of big chips: the grid shows one area at a time), and an island with
  // games of more than one subject can be narrowed down to one subject. Both kinds of chip share one row.
  const areas = areasFor(island.id, games);
  const subjects = [...new Set(games.map((g) => subjectOf(g.id, g.island, lang())).filter((x): x is NonNullable<typeof x> => !!x))];
  const bySubject = games.length >= 6 && subjects.length >= 2;
  let filter: HTMLElement | null = null;
  if (areas.length || bySubject) {
    filter = h('div', { class: areas.length ? 'island-filter has-areas' : 'island-filter', role: 'group', 'aria-label': ui('bySubject') });
    const chips: HTMLButtonElement[] = [];
    const subjectChips: HTMLButtonElement[] = [];
    const show = (chip: HTMLElement, keep: (c: HTMLElement) => boolean) => {
      for (const c of [...chips, ...subjectChips]) c.classList.toggle('on', c === chip);
      let n = 0;
      cards.querySelectorAll<HTMLElement>('.game-card').forEach((c) => {
        c.hidden = !keep(c);
        if (!c.hidden) n++;
      });
      cards.classList.toggle('few', n <= 6);
      cards.dataset.shown = String(n);
    };
    for (const a of areas) {
      const chip = button('plain area-chip', () => {
        show(chip, (c) => c.dataset.area === a.id);
        cards.dataset.area = a.id;
        rememberArea(p.id, island.id, a.id);
      }, h('span', { class: 'area-name' }, ui(a.label)), h('span', { class: 'area-count' }, String(a.games.length)));
      chip.dataset.action = 'area';
      chip.dataset.area = a.id;
      chips.push(chip);
    }
    if (bySubject) {
      // (with areas, "All" is not offered: the areas are the way to see everything, a few games at a time)
      for (const id of areas.length ? subjects : ['', ...subjects]) {
        const chip = button(id === '' ? 'plain on' : 'plain', () => {
          show(chip, (c) => id === '' || c.dataset.subject === id);
          delete cards.dataset.area;
        }, id === '' ? t('filterAll') : ui(SUBJECT_NAME[id as keyof typeof SUBJECT_NAME]));
        chip.dataset.subject = id;
        chip.dataset.action = 'filter';
        subjectChips.push(chip);
      }
    }
    filter.append(...chips, ...(chips.length && subjectChips.length ? [h('span', { class: 'chip-gap', 'aria-hidden': 'true' })] : []), ...subjectChips);
    if (areas.length) {
      // the area opened last time (or the first)
      const last = rememberedArea(p.id, island.id);
      const start = areas.find((a) => a.id === last) ?? areas[0];
      filter.querySelector<HTMLButtonElement>(`[data-action="area"][data-area="${start.id}"]`)?.click();
    }
  }
  // the island for two shows who plays, and lets them change
  const pair = island.id === 'together' ? playersOfSeats(state.together?.seats) : null;
  const who = pair
    ? h('div', { class: 'together-who' },
        ...pair.flatMap((pl, i) => [i ? h('span', { class: 'together-and' }, '&') : null, h('span', { class: 'together-chip', 'data-side': i }, avatar(pl, 'small'), h('strong', {}, pl.name))]),
        (() => {
          const b = button('plain together-change', () => go('/together'), h('span', {}, ui('togetherChange')));
          b.dataset.action = 'change-players';
          return b;
        })())
    : null;
  const offline = await import('./offline-tasks').then((m) => m.offlineCard(island.id, p));
  const el = h('main', { class: `screen island-screen island-bg-${island.id}` },
    topBar({ title: t(island.title), say: [t(island.title), t('chooseGame')], right: [playerChip()] }),
    who,
    courses.children.length ? courses : null,
    filter,
    cards,
    offline,
  );
  // a small island animal beside the title (the games come first, not a big picture)
  el.querySelector('.bar-mid')?.prepend(pic(island.pic, 'island-mini'));
  void go;
  // The drawing code builds its pictures when it is first loaded (a second or more on a slow tablet): do it now, while the child
  // looks at the island, and not when they tap "colour" (a game of the drawing island may be opened straight away: then it just waits).
  let warm = 0;
  if (island.id === 'arts') {
    warm = window.setTimeout(() => {
      const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      const load = () => void import('../draw/views').catch(() => undefined);
      if (idle) idle.call(window, load, { timeout: 2500 });
      else load();
    }, 700);
  }
  return { el, dispose: () => window.clearTimeout(warm) };
}
