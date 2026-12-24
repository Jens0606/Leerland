// The world map: one island for each area of learning.
import { isTest } from '../testmode-core';
import { go, state, type Screen } from '../app';
import { t, ui, type SayKey, type UiKey } from '../i18n';
import { say } from '../voice/player';
import { listProgress } from '../db';
import { GAMES, ISLANDS, gamesFor, type IslandId } from '../games/registry';
import { button, h, pic, svg } from './dom';
import { langSwitch, playerChip, speaker, topBar } from './common';
import { countOf } from '../content/stickers';
import { parentsButton } from './profiles';
import { mapShortcuts } from './daily';

/** The picture of an island: sand, grass, and something growing on it. */
function islandArt(id: IslandId | 'farm' | 'zoo' | 'stickers'): SVGSVGElement {
  const palette: Record<string, [string, string]> = {
    reading: ['#7cc56a', '#4f9f46'],
    afrikaans: ['#ffd27a', '#e08a3c'],
    english: ['#f4a8a0', '#c9605a'],
    zulu: ['#f0c27a', '#b9783a'],
    maths: ['#9bd06a', '#5fa83f'],
    science: ['#8fd3e8', '#2f8fb5'],
    biology: ['#a6d86e', '#4c9c5a'],
    technology: ['#c3c9d6', '#7a8499'],
    geography: ['#e6d28a', '#b08a3a'],
    history: ['#d9b08c', '#9b6b45'],
    social: ['#c9b3f0', '#7a5fc4'],
    lifeskills: ['#f6b9d0', '#d0678f'],
    arts: ['#ffd27a', '#f08a4b'],
    thinking: ['#86c98a', '#3f9a66'],
    bible: ['#ffe38a', '#d4a017'],
    together: ['#a9d977', '#58a55c'],
    farm: ['#b7d66a', '#c98a4a'],
    zoo: ['#a3d977', '#7a9a45'],
    stickers: ['#f2b8d8', '#c77dff'],
  };
  const [grass, dark] = palette[id];
  const art = svg('svg', { viewBox: '0 0 300 200', class: 'island-art', 'aria-hidden': 'true' });
  art.append(
    svg('ellipse', { cx: 150, cy: 168, rx: 146, ry: 26, fill: '#bfe9f5', opacity: 0.7 }),
    svg('path', { d: 'M12 160 Q150 196 288 160 Q262 118 150 114 Q38 118 12 160 Z', fill: '#f2d9a0' }),
    svg('path', { d: 'M34 150 Q80 62 150 70 Q226 60 266 150 Q150 178 34 150 Z', fill: grass }),
    svg('path', { d: 'M70 150 Q120 96 176 108 Q230 104 252 150 Q150 172 70 150 Z', fill: dark, opacity: 0.55 }),
  );
  {
    // An acacia tree, as on the bushveld.
    art.append(
      svg('path', { d: 'M222 122 L220 92 L206 78 M221 96 L238 78', fill: 'none', stroke: '#5a3a1c', 'stroke-width': 6, 'stroke-linecap': 'round' }),
      svg('ellipse', { cx: 222, cy: 72, rx: 44, ry: 13, fill: '#2f7d32' }),
      svg('ellipse', { cx: 206, cy: 66, rx: 24, ry: 9, fill: '#3c9a3f' }),
    );
  }
  return art;
}

/** The regions of a map with many islands (only a soft label over each group: every island stays where a tap finds it). */
const REGIONS: Array<{ id: string; label: UiKey; islands: string[] }> = [
  { id: 'language', label: 'regionLanguage', islands: ['reading', 'afrikaans', 'english', 'zulu'] },
  { id: 'maths', label: 'regionMaths', islands: ['maths', 'thinking'] },
  { id: 'world', label: 'regionWorld', islands: ['science', 'biology', 'technology', 'geography', 'history', 'social', 'lifeskills', 'bible'] },
  { id: 'play', label: 'regionPlay', islands: ['arts', 'together', 'farm', 'zoo', 'stickers'] },
];

function journeyButton(): HTMLElement {
  const b = button('round journey-btn', () => {
    void say(t('journeyTitle'));
    go('/journey');
  }, pic('world-map'));
  b.setAttribute('aria-label', t('journeyTitle'));
  b.dataset.action = 'journey';
  return b;
}

/** The test tools button, in a strip of its own under the title (only for the test profile). */
async function testStrip(): Promise<HTMLElement | null> {
  if (!isTest(state.profile)) return null;
  const { testToolsButton } = await import('./testtools');
  const b = testToolsButton();
  return b ? h('div', { class: 'test-strip' }, b) : null;
}

export async function mapScreen(): Promise<Screen> {
  const p = state.profile!;
  const progress = await listProgress(p.id);
  const starsOf = (island: IslandId) => {
    const ids = new Set(GAMES.filter((g) => g.island === island).map((g) => g.id));
    return progress.filter((x) => ids.has(x.game)).reduce((sum, x) => sum + x.stars, 0);
  };
  const sea = h('div', { class: 'sea' });
  const tiles: HTMLButtonElement[] = [];
  // A little life on the water.
  for (const [name, cls] of [['sailboat', 'drift-1'], ['spouting-whale', 'drift-2'], ['dolphin', 'drift-3']] as const) sea.append(pic(name, `drift ${cls}`));
  for (const island of ISLANDS) {
    const games = gamesFor(island.id, p.age);
    const count = games.length;
    // an island is only there when it has games for this age
    if (count === 0) continue;
    const b = button(`island island-${island.id}`, () => {
      void say(t(island.title));
      // (an island with a single game opens that game)
      // the island for two first asks who plays together
      if (island.id === 'together' && !state.together) go('/together');
      else go(count === 1 ? `/game/${games[0].id}` : `/island/${island.id}`);
    },
      islandArt(island.id),
      pic(island.pic, 'island-animal'),
      h('span', { class: 'island-sign' }, h('span', { class: 'island-name' }, t(island.title)), island.quiet ? null : h('span', { class: 'island-stars' }, h('span', { class: 'star on' }, '★'), String(starsOf(island.id)))),
    );
    b.dataset.island = island.id;
    b.dataset.games = String(count);
    tiles.push(b);
  }
  // The child's own farm, built with the stars and the water from the games.
  const farm = await import('../farm/store').then((m) => m.loadFarm(p.id));
  const farmButton = button('island island-farm', () => {
    void say(t('farmTitle'));
    go('/farm');
  },
    islandArt('farm'),
    pic('tractor', 'island-animal'),
    h('span', { class: 'island-sign' }, h('span', { class: 'island-name' }, t('farmTitle')), h('span', { class: 'island-stars water' }, pic('droplet'), String(farm.water))),
  );
  farmButton.dataset.island = 'farm';
  farmButton.dataset.water = String(farm.water);
  tiles.push(farmButton);
  // The child's own zoo, built with the dollars that every finished activity pays.
  const zoo = await import('../zoo/state').then((m) => m.loadZoo(p.id));
  const zooButton = button('island island-zoo', () => {
    void say(t('zooTitle'));
    go('/zoo');
  },
    islandArt('zoo'),
    pic('lion', 'island-animal'),
    h('span', { class: 'island-sign' }, h('span', { class: 'island-name' }, t('zooTitle')), h('span', { class: 'island-stars dollars' }, pic('dollar-banknote'), String(zoo.dollars))),
  );
  zooButton.dataset.island = 'zoo';
  zooButton.dataset.dollars = String(zoo.dollars);
  tiles.push(zooButton);
  // The sticker book beside the farm: stickers come from rounds with three stars.
  const stickerButton = button('island island-stickers', () => {
    void say(t('stickerBook'));
    go('/stickers');
  },
    islandArt('stickers'),
    pic('framed-picture', 'island-animal'),
    h('span', { class: 'island-sign' }, h('span', { class: 'island-name' }, t('stickerBook')), h('span', { class: 'island-stars' }, pic('sparkles'), String(countOf(p.stickers)))),
  );
  stickerButton.dataset.island = 'stickers';
  tiles.push(stickerButton);
  // (the rows of the map go by how many there are)
  sea.dataset.tiles = String(tiles.length);
  // With many islands the map keeps a readable size and scrolls, and the islands sit in regions under a soft
  // label (language, maths and thinking, the world, play), so a child finds the way; nothing else changes.
  if (tiles.length > 12) {
    sea.dataset.many = '1';
    for (const r of REGIONS) {
      const mine = tiles.filter((b) => r.islands.includes(b.dataset.island!));
      if (mine.length === 0) continue;
      sea.append(h('div', { class: 'sea-region', 'data-region': r.id }, h('div', { class: 'sea-label' }, h('span', {}, ui(r.label))), ...mine));
    }
    for (const b of tiles) if (!b.parentElement) sea.append(b);
  } else sea.append(...tiles);
  const title: SayKey = 'chooseIsland';
  const el = h('main', { class: 'screen map' },
    topBar({ back: () => go('/profiles'), right: [playerChip(), journeyButton(), langSwitch(), parentsButton()] }),
    h('div', { class: 'spoken hero' }, h('h1', {}, t(title)), speaker(() => t(title))),
    await mapShortcuts(),
    await testStrip(),
    sea,
  );
  return { el };
}
