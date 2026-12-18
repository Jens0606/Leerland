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
import { playerChip, speaker, topBar } from './common';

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
  const cards = h('div', { class: games.length > 8 ? 'game-grid many' : 'game-grid' });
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
    cards.append(b);
  }
  // a big island (many subjects) can be narrowed down to one subject
  const subjects = [...new Set(games.map((g) => subjectOf(g.id, g.island, lang())).filter((x): x is NonNullable<typeof x> => !!x))];
  let filter: HTMLElement | null = null;
  if (games.length >= 6 && subjects.length >= 2) {
    filter = h('div', { class: 'island-filter', role: 'group', 'aria-label': ui('bySubject') });
    const pick = (id: string) => {
      [...filter!.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.subject === id));
      cards.querySelectorAll<HTMLElement>('.game-card').forEach((c) => (c.hidden = id !== '' && c.dataset.subject !== id));
    };
    for (const id of ['', ...subjects]) {
      const chip = button(id === '' ? 'plain on' : 'plain', () => pick(id), id === '' ? t('filterAll') : ui(SUBJECT_NAME[id as keyof typeof SUBJECT_NAME]));
      chip.dataset.subject = id;
      chip.dataset.action = 'filter';
      filter.append(chip);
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
    h('div', { class: 'island-hero' }, pic(island.pic, 'hero-animal'), h('div', { class: 'spoken' }, h('h2', {}, t('chooseGame')), speaker(() => t('chooseGame')))),
    filter,
    offline,
    cards,
  );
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
