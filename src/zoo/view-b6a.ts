// The parts of the zoo screen that belong to batch 6, part a: the wall block on a pen's card (level chip, what the wall is, the safety hint for the
// animals that live there, the upgrade button, the colour picker) and a picture of a wall level. The actions themselves are run by the screen
// (view.ts), so that they are in the undo list like everything else the child does.
import { lang, ui } from '../i18n';
import { button, h } from '../ui/dom';
import { animalsIn } from './habitat';
import { speciesOf } from './data';
import { WALL_LEVELS, WALL_MAX, WALL_PALETTE, WALL_TRACK, penWall, upgradeQuote, wallLevelName, wallNeed } from './b6a-wall';
import type { Layout } from './layout';
import type { Zoo } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;

export interface WallHooks {
  upgrade(): void;
  paint(colour: number): void;
}

/** The level chip: "Level 2" in a little pill (the same pill as the staff's level chip, so that the zoo has one way of showing a level). */
export function wallChip(level: number): HTMLElement {
  return h('span', { class: 'b4-lvl-chip b6a-chip', 'data-level': level }, ui('b6aWallLevel', { n: level }));
}

/** A row of stars that fill up with the level. */
const starsOf = (level: number): string => '★'.repeat(level) + '☆'.repeat(WALL_MAX - level);

/** The wall of a pen as a block of its card: null when the pen has no wall to speak of (an open pen). */
export function wallBlock(zoo: Zoo, L: Layout, exId: number, hooks: WallHooks): HTMLElement | null {
  const ex = L.exhibits[exId];
  if (!ex) return null;
  const pw = penWall(zoo, L, ex);
  if (!pw.tiles.length) return null;
  const lang2 = lang();
  const info = WALL_LEVELS[Math.max(1, Math.min(WALL_MAX, pw.level)) - 1];
  if (!pw.levelled) {
    return h('div', { class: 'b6a-wall b6a-special', 'data-level': pw.level, 'data-special': '1' },
      h('div', { class: 'b6a-wall-head' }, h('strong', {}, ui('b6aWallTitle')), wallChip(pw.level)),
      h('small', { class: 'zoo-sub' }, ui('b6aWallSpecial')));
  }
  const q = upgradeQuote(zoo, L, exId);
  const dead = !q || q.why === 'max' || q.why === 'none';
  let up: HTMLElement;
  if (!q || q.why === 'max') {
    up = h('p', { class: 'zoo-sub b6a-max' }, ui('b6aWallMax'));
  } else {
    const next = WALL_LEVELS[q.to - 1][lang2];
    const blocked = q.why !== 'ok';
    const b = button(`pill act primary b6a-up ${blocked ? 'dim' : ''}`.trim(), () => hooks.upgrade(), h('span', {}, ui('b6aWallUp', { name: next, cost: money(q.cost) })));
    b.dataset.action = 'wall-upgrade';
    b.dataset.cost = String(q.cost);
    b.dataset.to = String(q.to);
    b.dataset.why = q.why;
    up = h('div', { class: 'b6a-up-row' }, b,
      q.why === 'stars' ? h('small', { class: 'dim b6a-why' }, ui('b6aWallStars', { n: WALL_TRACK.stars[q.to] ?? 0 })) : q.why === 'money' ? h('small', { class: 'dim b6a-why' }, ui('b6aWallMoney')) : null);
  }
  // what the animals here need
  const need = Math.max(1, ...animalsIn(zoo, L, ex).map((a) => { const sp = speciesOf(a.sp); return sp ? wallNeed(sp) : 1; }));
  const needNote = need > 1
    ? h('small', { class: `b6a-need ${pw.level >= need ? 'ok' : 'bad'}`, 'data-need': need, 'data-ok': pw.level >= need ? '1' : '0' },
      pw.level >= need ? `✓ ${ui('b6aWallNeedOk')}` : `✗ ${ui('b6aWallNeedBad', { n: need, name: wallLevelName(need, lang2) })}`)
    : null;
  const swatches = WALL_PALETTE.map((c) => {
    const b = button(`b6a-swatch ${pw.colour === c.id ? 'on' : ''}`.trim(), () => hooks.paint(c.id));
    b.style.background = c.id === 0 ? `repeating-linear-gradient(45deg, ${c.hex} 0 6px, #8a6a3a 6px 12px)` : c.hex;
    b.dataset.action = 'wall-colour';
    b.dataset.colour = String(c.id);
    b.setAttribute('aria-label', c[lang2]);
    b.setAttribute('aria-pressed', pw.colour === c.id ? 'true' : 'false');
    b.title = c[lang2];
    return b;
  });
  void dead;
  return h('div', { class: 'b6a-wall', 'data-level': pw.level, 'data-colour': pw.colour, 'data-tiles': pw.tiles.length },
    h('div', { class: 'b6a-wall-head' }, h('strong', {}, ui('b6aWallNow', { name: info[lang2] })), wallChip(pw.level), h('span', { class: 'b4-level-stars', 'aria-hidden': 'true' }, starsOf(pw.level))),
    h('small', { class: 'zoo-sub' }, `${info.about[lang2]} · ${ui('b6aTiles', { n: pw.tiles.length })}`),
    needNote,
    up,
    h('div', { class: 'b6a-colour-title' }, h('strong', {}, ui('b6aColour'))),
    h('div', { class: 'b6a-swatches' }, ...swatches));
}
