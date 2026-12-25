// "My Sticker Book": every game has a page of 50. Stickers come only from rounds
// with three stars. Two ways to look: the guided pages (a numbered slot for each
// sticker, filled as they are won) or a free board, where stickers are put
// anywhere and moved about.
import { go, state, type Screen } from '../app';
import { getValue, setValue } from '../db';
import { PER_GAME, THEMES, TIER_NAME, countOf, type Sticker } from '../content/stickers';
import { lang, t, ui } from '../i18n';
import { GAMES, offeredAt, type Game } from '../games/registry';
import { say } from '../voice/player';
import { button, h, pic } from './dom';
import { playerChip, speaker, topBar } from './common';
import { stickerArt, stickerDefs } from './sticker-art';

type Mode = 'guided' | 'free';
const MODE_KEY = 'leerland-sticker-mode';

interface Placed {
  game: string;
  i: number;
  x: number;
  y: number;
}

const themeName = (s: Sticker): string => THEMES.find((x) => x.id === s.theme)![lang()];

export async function stickerScreen(): Promise<Screen> {
  const p = state.profile!;
  const col = p.stickers ?? {};
  let mode: Mode = (localStorage.getItem(MODE_KEY) as Mode | null) ?? 'guided';
  const boardKey = `stickerboard:${p.id}`;
  let placed = (await getValue<Placed[]>(boardKey)) ?? [];
  const body = h('div', { class: 'sticker-body' });
  const games: Array<Pick<Game, 'id' | 'title' | 'pic'>> = GAMES.filter((g) => offeredAt(g, p.age) || (col[g.id]?.length ?? 0) > 0);
  // the stickers of the daily challenge (streaks) have a page of their own
  if ((col.daily?.length ?? 0) > 0) games.push({ id: 'daily', title: 'dailyTitle', pic: 'fire' });
  // and the zoo has a page too (a star, a big goal)
  if ((col.zoo?.length ?? 0) > 0) games.push({ id: 'zoo', title: 'zooTitle', pic: 'lion' });

  // and so do the zoo's trophies (milestones and the goals of the grade)
  if ((col.zootrophy?.length ?? 0) > 0) games.push({ id: 'zootrophy', title: 'tpPage', pic: 'trophy' });

  const toggle = h('div', { class: 'sticker-toggle' });
  for (const m of ['guided', 'free'] as const) {
    const b = button(`seg${mode === m ? ' on' : ''}`, () => {
      mode = m;
      localStorage.setItem(MODE_KEY, m);
      draw();
    }, ui(m === 'guided' ? 'stickerGuided' : 'stickerFree'));
    b.dataset.mode = m;
    toggle.append(b);
  }

  function guided(): HTMLElement {
    const list = h('div', { class: 'sticker-pages' });
    for (const g of games) {
      const mine = col[g.id] ?? [];
      const grid = h('div', { class: 'sticker-grid' });
      for (let i = 0; i < Math.max(PER_GAME, mine.length); i++) {
        const s = mine[i];
        const slot = h('div', { class: `sticker-slot${s ? ' have' : ''}`, 'data-i': i + 1 }, s ? stickerArt(s) : h('span', { class: 'slot-n' }, String(i + 1)));
        if (s) {
          slot.dataset.tier = TIER_NAME[s.tier];
          slot.title = themeName(s);
          slot.addEventListener('click', () => void say(themeName(s)));
        }
        grid.append(slot);
      }
      list.append(h('section', { class: 'sticker-page', 'data-game': g.id, 'data-count': mine.length },
        h('header', {}, pic(g.pic, 'sticker-page-pic'), h('h2', {}, t(g.title)), h('span', { class: 'sticker-count' }, `${mine.length} / ${Math.max(PER_GAME, mine.length)}`)),
        grid));
    }
    return list;
  }

  function free(): HTMLElement {
    const board = h('div', { class: 'sticker-board' });
    const save = () => void setValue(boardKey, placed);
    const drawBoard = () => {
      board.replaceChildren();
      placed.forEach((pl, idx) => {
        const s = col[pl.game]?.[pl.i];
        if (!s) return;
        const el = h('div', { class: 'placed', style: `left:${pl.x}%;top:${pl.y}%` }, stickerArt(s));
        el.dataset.idx = String(idx);
        let dragging = false;
        let moved = false;
        el.addEventListener('pointerdown', (e) => {
          dragging = true;
          moved = false;
          el.setPointerCapture(e.pointerId);
          // brought to the front
          placed.push(placed.splice(idx, 1)[0]);
          el.style.zIndex = '9';
          e.preventDefault();
        });
        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const r = board.getBoundingClientRect();
          pl.x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
          pl.y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
          el.style.left = `${pl.x}%`;
          el.style.top = `${pl.y}%`;
          moved = true;
        });
        const end = () => {
          if (!dragging) return;
          dragging = false;
          // dragged off the board (or a plain tap on it twice) takes it back
          if (moved && (pl.x <= 1 || pl.x >= 99 || pl.y <= 1 || pl.y >= 99)) placed = placed.filter((x) => x !== pl);
          save();
          drawBoard();
        };
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
        el.addEventListener('dblclick', () => {
          placed = placed.filter((x) => x !== pl);
          save();
          drawBoard();
        });
        board.append(el);
      });
      board.dataset.count = String(placed.length);
    };
    const tray = h('div', { class: 'sticker-tray' });
    for (const g of games) {
      (col[g.id] ?? []).forEach((s, i) => {
        const b = button('tray-item', () => {
          placed.push({ game: g.id, i, x: 20 + Math.random() * 60, y: 20 + Math.random() * 60 });
          save();
          drawBoard();
        }, stickerArt(s));
        b.dataset.game = g.id;
        b.dataset.i = String(i);
        tray.append(b);
      });
    }
    const clear = button('plain', () => {
      placed = [];
      save();
      drawBoard();
    }, ui('stickerClear'));
    clear.dataset.action = 'clear-board';
    drawBoard();
    return h('div', { class: 'sticker-free' }, board, h('p', { class: 'note' }, ui('stickerFreeHint')), tray, clear);
  }

  function draw() {
    [...toggle.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.mode === mode));
    body.replaceChildren(mode === 'guided' ? guided() : free());
    body.dataset.mode = mode;
  }

  const title = t('stickerBook');
  const el = h('main', { class: 'screen stickers' },
    topBar({ back: () => go('/map'), title, say: [title], right: [playerChip()] }),
    h('div', { class: 'sticker-head' }, toggle, h('span', { class: 'sticker-total', 'data-total': countOf(col) }, countOf(col) === 1 ? ui('stickerTotalOne') : ui('stickerTotal', { n: countOf(col) }))),
    body,
    stickerDefs());
  draw();
  void say(title);
  void speaker;
  return { el };
}
