// The mine: its own screen, reached from the farm. Five tabs along the bottom:
// Dig (the depths and the miners), Smelter, Forge, Market, Book. The rules are
// in mine.ts and the data in mine-data.ts; this file only shows and asks.
import './mine.css';
import { go, state, type Screen } from '../app';
import { saveProfile } from '../db';
import { hook } from '../hook';
import { lang, t, type SayKey } from '../i18n';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic, svg } from '../ui/dom';
import { KIND_PIC, general, pay, power, type PointKind } from '../wallet';
import { dialog, speaker, topBar, walletBadge, type Dialog } from '../ui/common';
import { art } from './art';
import { MAT } from './catalogue';
import { has, type Farm } from './logic';
import {
  BOOK_REWARD, DEPOTS, DEPTHS, FARM_MATS, FURNACES, GEARS, MARKET_DAILY, MOHS, PAGES, SEEDS, SMELTS, STUFF_BY, TIERS, WONDERS, WONDER_BY,
  type Items, type Name, type Stuff,
} from './mine-data';
import {
  CREW_CAP, MINE_LEVEL, amount, bookCount, canSend, canSmelt, claim, claimable, collectSmelts, crewAt, deepen, digPace, digSeconds, idleMiners, lackingItems, makeDepot, makeFurnace,
  makeGear, makePick, makePuzzle, makeSmall, makeWonder, maxBatches, mineOf, mineOpen, mineUnlocked, newDay, nextDepth, pageClaimed, pageDone, recall, rewardSum, room, seen, sell, sellValue,
  send, settle, slots, smeltOf, soldToday, startSmelt, buySeed, type Check, type Report, type Spent,
} from './mine';
import { loadFarm, saveFarm } from './store';

type Tab = 'dig' | 'smelter' | 'forge' | 'market' | 'book';

const TABS: Array<[Tab, string, SayKey]> = [
  ['dig', 'pick', 'mineTabDig'],
  ['smelter', 'fire', 'mineTabSmelter'],
  ['forge', 'hammer-and-wrench', 'mineTabForge'],
  ['market', 'money-bag', 'mineTabMarket'],
  ['book', 'open-book', 'mineTabBook'],
];

/** pictures of the set for the finds that are not drawn here */
const PICS: Record<string, string> = {
  ammonite: 'spiral-shell', trilobite: 'beetle', fern_fossil: 'herb', shark_tooth: 'tooth',
  bone_skull: 't-rex', bone_ribs: 'bone', bone_leg: 'bone', bone_tail: 'sauropod', bone_claw: 'paw-prints',
  lamp: 'flashlight', beam: 'wood',
};

const nameOf = (x: { name: Name }): string => x.name[lang()];
const KIND_OF_WONDER = (id: string): PointKind => (WONDER_BY.get(id)?.kind === 'building' ? 'building' : 'decor');

/** One find, as a little picture: a rock with coloured specks, a gem, a bar of metal. */
export function stuffIcon(id: string, cls = ''): Element {
  if (FARM_MATS.has(id)) {
    const m = MAT.get(id as 'wood')!;
    return m.pic.startsWith('art:') ? art(m.pic.slice(4), cls) : pic(m.pic, cls);
  }
  if (PICS[id]) return pic(PICS[id], cls);
  const s = STUFF_BY.get(id) as Stuff;
  const o = svg('svg', { viewBox: '0 0 100 100', class: `mine-ico ${cls}`.trim(), 'aria-hidden': 'true' });
  const poly = (d: string, fill: string, more: Record<string, string | number> = {}) => svg('path', { d, fill, stroke: '#3b2a1a', 'stroke-width': 4, 'stroke-linejoin': 'round', ...more });
  if (s.kind === 'ingot') {
    o.append(poly('M10 66 L22 42 H78 L90 66 Z', s.color), poly('M22 42 L30 30 H70 L78 42 Z', '#ffffff', { 'fill-opacity': 0.55 }), svg('path', { d: 'M24 58 H76', stroke: '#ffffff', 'stroke-opacity': 0.6, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  } else if (s.kind === 'gem') {
    o.append(poly('M28 26 H72 L92 46 L50 90 L8 46 Z', s.color), svg('path', { d: 'M8 46 H92 M28 26 L38 46 L50 90 M72 26 L62 46 L50 90 M38 46 L50 26 L62 46', fill: 'none', stroke: '#ffffff', 'stroke-opacity': 0.7, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
  } else {
    const base = s.id === 'coal' ? '#4a4f55' : s.id === 'quartz' ? '#ece7f3' : s.kind === 'ore' ? '#9aa0a6' : '#9aa0a6';
    o.append(poly('M12 72 L20 42 L42 22 L72 26 L90 50 L84 78 L50 88 Z', base));
    if (s.kind === 'ore') for (const [x, y] of [[36, 48], [58, 40], [66, 62], [44, 70], [28, 64]]) o.append(svg('circle', { cx: x, cy: y, r: 7, fill: s.color, stroke: '#3b2a1a', 'stroke-width': 2.5 }));
    if (s.id === 'quartz') o.append(svg('path', { d: 'M40 62 L50 30 L60 62 Z', fill: '#ffffff', 'fill-opacity': 0.8 }));
    if (s.id === 'coal') o.append(svg('path', { d: 'M34 44 L46 38 M56 56 L68 50', stroke: '#9aa0a6', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  }
  return o;
}

const wonderPic = (id: string, cls = ''): Element => pic(WONDER_BY.get(id)!.pic, cls);

/** The pickaxe of a tier: the picture of a pick on a disc of the colour of its metal. */
function tierIcon(n: number, cls = ''): Element {
  const disc = h('span', { class: `tier-icon ${cls}`.trim(), style: `--tier:${TIERS[n].color}` }, pic('pick'));
  return disc;
}

export async function mineScreen(): Promise<Screen> {
  const p = state.profile!;
  const farm: Farm = await loadFarm(p.id);
  let tab: Tab = 'dig';
  let open: Dialog | null = null;
  let disposed = false;
  let dirty = false;
  let readyBefore = 0;

  const coins = (kind: PointKind = 'building') => power(p, kind);
  const save = async () => {
    dirty = false;
    farm.seen = Math.max(farm.seen, Date.now());
    await saveFarm(p.id, farm);
  };
  const spend = async (stars: number, kind: PointKind = 'building') => {
    if (stars > 0) {
      pay(p, kind, stars);
      await saveProfile(p);
    }
    await save();
  };
  const close = () => {
    open?.close();
    open = null;
  };

  const stockBar = h('div', { class: 'mine-stock' });
  const body = h('div', { class: 'mine-body' });
  const tabs = h('nav', { class: 'farm-tools mine-tabs' });
  const toasts = h('div', { class: 'mine-toasts' });
  const wallet = h('span', { class: 'farm-stars' });
  const el = h('main', { class: 'screen mine' }, topBar({ title: t('mineTitle'), say: t('mineTitle'), right: [wallet], back: () => void leave() }), stockBar, body, tabs, toasts);

  async function leave(): Promise<void> {
    await save();
    go('/farm');
  }

  // ----- small parts -----

  function toast(cls: string, ...content: Array<Node | string | null>): void {
    const b = button(`mine-toast ${cls}`, () => b.remove(), ...content);
    toasts.append(b);
    setTimeout(() => b.remove(), 9000);
  }

  const chip = (id: string, n: number | string, need?: number): HTMLElement => {
    const short = need !== undefined && amount(farm, id) < need;
    return h('span', { class: `mat-cost mine-chip ${short ? 'short' : ''}`.trim(), 'data-item': id, 'data-need': need ?? '' }, stuffIcon(id), String(n));
  };

  function costRow(cost: Items, stars = 0, kind: PointKind = 'building'): HTMLElement {
    const row = h('span', { class: 'cost-row' });
    if (stars > 0) row.append(h('span', { class: `price ${coins(kind) < stars ? 'short' : ''}`.trim(), 'data-price': stars, 'data-kind': kind }, pic(KIND_PIC[kind], 'wallet-pic'), String(stars)));
    for (const [id, n] of Object.entries(cost)) row.append(chip(id, n, n));
    return row;
  }

  function bars(): void {
    wallet.replaceChildren(walletBadge(p, true));
    const mine = mineOf(farm);
    const items = Object.entries(mine.stock).filter(([, n]) => n > 0).sort((a, b) => [...STUFF_BY.keys()].indexOf(a[0]) - [...STUFF_BY.keys()].indexOf(b[0]));
    stockBar.replaceChildren(
      ...(['stone', 'wood', 'plank', 'brick'] as const).filter((m) => amount(farm, m) > 0).map((m) => stockChip(m)),
      ...items.map(([id]) => stockChip(id)),
      h('span', { class: 'mat-room' }, `/${room(mine)}`),
    );
    stockBar.hidden = !mineOpen(farm);
    tabs.replaceChildren();
    for (const [id, picName, title] of TABS) {
      const badge = id === 'smelter' ? mine.smelting.filter((j) => j.until <= Date.now()).length : id === 'book' ? claimable(farm).length : 0;
      const b = button(`farm-tool ${tab === id ? 'on' : ''}`.trim(), () => {
        void say(t(title));
        tab = id;
        draw();
      }, pic(picName), h('span', { class: 'tool-name' }, t(title)), badge ? h('span', { class: 'badge' }, String(badge)) : null);
      b.dataset.tab = id;
      b.dataset.badge = String(badge);
      tabs.append(b);
    }
  }

  function stockChip(id: string): HTMLElement {
    const b = button('mat-chip stock-chip', () => void say(nameOf(FARM_MATS.has(id) ? MAT.get(id as 'wood')! : STUFF_BY.get(id)!)), stuffIcon(id), h('span', { class: 'mat-n' }, String(amount(farm, id))));
    b.dataset.item = id;
    b.dataset.count = String(amount(farm, id));
    b.setAttribute('aria-label', nameOf(FARM_MATS.has(id) ? MAT.get(id as 'wood')! : STUFF_BY.get(id)!));
    return b;
  }

  function why(c: Check | Spent | string, extra?: string): void {
    const code = typeof c === 'string' ? c : 'ok' in c ? (c.ok ? 'ok' : c.why) : c;
    sfx('tap');
    if (code === 'stars') void say(t('farmNoStars'));
    else if (code === 'items') void say(t('mineNoItems'));
    else if (code === 'level') void say(t('mineLocked'));
    else if (code === 'locked') void say(t('minePickNeeded'));
    else if (code === 'have') void say(t('farmHaveIt'));
    else if (code === 'top') void say(t('mineTop'));
    else if (code === 'full') void say(extra === 'crew' ? t('mineCrewFull') : t('mineSmeltBusy'));
    else if (code === 'none') void say(t('mineNoMiner'));
  }

  /** The little window that asks "make it?": what it costs, and (for a bonus) a small sum. */
  function ask(o: { id: string; picture: Element; name: string; cost: Items; stars: number; kind?: PointKind; sum?: boolean; qty?: { max: number }; clips?: string[]; done: (bonus: boolean, qty: number) => Promise<void> | void }): void {
    close();
    let bonus = false;
    let qty = 1;
    const kind = o.kind ?? 'building';
    const costBox = h('div', { class: 'ask-cost' });
    const puzzle = h('div', { class: 'ask-sum' });
    const x = button('round panel-close', close, icon('close'));
    x.dataset.action = 'close';
    x.setAttribute('aria-label', lang() === 'af' ? 'Maak toe' : 'Close');
    const total = (): Items => Object.fromEntries(Object.entries(o.cost).map(([k, n]) => [k, n * qty]));
    const refresh = () => {
      const c = total();
      costBox.replaceChildren(costRow(c, o.stars * qty, kind));
      go2.classList.toggle('dim', lackingItems(farm, c).length > 0 || coins(kind) < o.stars * qty);
    };
    const go2 = button('pill primary big ask-make', async () => {
      const c = total();
      if (coins(kind) < o.stars * qty) return why('stars');
      if (lackingItems(farm, c).length) return why('items');
      close();
      await o.done(bonus, qty);
    }, icon('check'), h('span', {}, t('mineMake')));
    go2.dataset.action = 'ask-make';
    const head = h('header', { class: 'panel-head' }, h('h2', {}, o.name), speaker(() => o.clips ?? [o.name]), x);
    const mid = h('div', { class: 'panel-note ask-what' }, o.picture);
    if (o.qty) {
      const less = button('round qty-less', () => { qty = Math.max(1, qty - 1); show(); }, '−');
      const more = button('round qty-more', () => { qty = Math.min(o.qty!.max, qty + 1); show(); }, '+');
      less.dataset.action = 'qty-less';
      more.dataset.action = 'qty-more';
      less.setAttribute('aria-label', '−');
      more.setAttribute('aria-label', '+');
      const n = h('span', { class: 'qty-n', 'data-qty': 1 }, '1');
      mid.append(h('div', { class: 'qty' }, less, n, more));
      var show = () => {
        n.textContent = String(qty);
        n.dataset.qty = String(qty);
        refresh();
      };
    }
    if (o.sum) {
      const pz = makePuzzle(o.cost, Math.random);
      const question = pz.kind === 'sum' ? `${pz.parts[0]} + ${pz.parts[1]} = ?` : `${pz.parts[0]} m × ${pz.parts[1]} = ? m`;
      const speak = (): string[] => (pz.kind === 'sum' ? [t('mineSumAsk'), String(pz.parts[0]), t('plus'), String(pz.parts[1])] : [t('mineBeamPre'), String(pz.parts[0]), t('mineMeters'), t('mineBeamPost'), String(pz.parts[1]), t('mineBeamPost2')]);
      const note = h('span', { class: 'sum-note' });
      const row = h('div', { class: 'sum-choices' });
      for (const c of pz.choices) {
        const b = button('pill sum-choice', () => {
          if (bonus) return;
          if (c === pz.answer) {
            bonus = true;
            row.querySelectorAll('button').forEach((q) => q.classList.add('off'));
            b.classList.add('right');
            note.textContent = t('mineSumRight');
            sfx('win');
            void say(t('mineSumRight'));
          } else {
            b.classList.add('again');
            note.textContent = t('mineSumAgain');
            void say(t('mineSumAgain'));
          }
        }, String(c));
        b.dataset.choice = String(c);
        b.dataset.right = String(c === pz.answer);
        row.append(b);
      }
      puzzle.append(h('div', { class: 'sum-ask' }, speaker(speak), h('span', { class: 'sum-q' }, `${t('mineBonus')}: ${question}`)), row, note);
    }
    open = dialog('farm-panel ask-panel', head, mid, costBox, o.sum ? puzzle : null, go2);
    open.el.addEventListener('click', (e) => {
      if (e.target === open?.el) close();
    });
    refresh();
    void say(o.clips ?? [o.name]);
  }

  /** A row of the lists: picture, name, cost, and a button. */
  function line(o: { action: string; id: string; picture: Element; name: string; sub?: string; cost?: Items; stars?: number; kind?: PointKind; state: string; onTap: () => void }): HTMLElement {
    const b = button(`row mine-line ${o.state}`, o.onTap, o.picture, h('span', { class: 'line-text' }, h('span', { class: 'line-name' }, o.name), o.sub ? h('span', { class: 'line-sub' }, o.sub) : null, o.cost ? costRow(o.cost, o.stars ?? 0, o.kind) : null));
    b.dataset.action = o.action;
    b.dataset.id = o.id;
    b.dataset.state = o.state;
    return b;
  }

  const stateOf = (cost: Items, stars: number, kind: PointKind = 'building'): string => (coins(kind) < stars ? 'stars' : lackingItems(farm, cost).length ? 'items' : 'ok');

  async function done(r: Spent, stars: number, kind: PointKind, after?: () => void): Promise<void> {
    if (!r.ok) return;
    await spend(stars, kind);
    sfx('win');
    after?.();
    draw();
  }

  // ----- the report of the digging -----

  function showReport(r: Report, away: boolean): void {
    const finds = Object.entries(r.finds);
    if (away && finds.length) {
      toast('away', pic('construction-worker', 'toast-pic'), ...finds.slice(0, 8).map(([id, n]) => chip(id, `+${n}`)));
      void say(t('mineAway'), { after: true });
    }
    if (r.fresh.length) toast('fresh', pic('open-book', 'toast-pic'), ...r.fresh.slice(0, 6).map((id) => stuffIcon(id, 'toast-ico')), h('span', {}, t('mineNew')));
    if (r.newDay && mineOpen(farm)) toast('lucky', pic('four-leaf-clover', 'toast-pic'), h('span', {}, t('mineLucky')));
    if (r.chest) {
      toast('chest', pic('wrapped-gift', 'toast-pic'), h('span', {}, `${t('mineChest')}`), ...Object.entries(r.chest.items).map(([id, n]) => chip(id, `+${n}`)), r.chest.stars ? h('span', { class: 'price' }, h('span', { class: 'star on' }, '★'), `+${r.chest.stars}`) : null);
      p.stars += r.chest.stars;
      void saveProfile(p);
    }
    if (r.full.length) toast('full', pic('package', 'toast-pic'), h('span', {}, t('mineFull')));
  }

  // ----- the tabs -----

  function draw(): void {
    bars();
    body.replaceChildren();
    body.scrollTop = 0;
    if (tab === 'dig') drawDig();
    else if (tab === 'smelter') drawSmelter();
    else if (tab === 'forge') drawForge();
    else if (tab === 'market') drawMarket();
    else drawBook();
    body.dataset.tab = tab;
  }

  function drawDig(): void {
    const mine = mineOf(farm);
    if (!mineUnlocked(farm)) {
      body.append(h('div', { class: 'mine-lock panel-note' }, pic('locked', 'note-pic'), h('p', {}, t('mineLocked'))));
      void say(t('mineLocked'));
      return;
    }
    if (!mineOpen(farm)) {
      const d = DEPTHS[0];
      const st = stateOf(d.cost, d.stars);
      const b = button(`pill primary big build-mine ${st}`, () => {
        if (st !== 'ok') return why(st);
        ask({ id: 'mine', picture: pic('mountain', 'note-pic'), name: t('mineBuild'), cost: d.cost, stars: d.stars, clips: [t('mineBuild')], done: async () => done(deepen(farm, coins()), d.stars, 'building', () => {
          mine.last = Date.now();
        }) });
      }, pic('hammer-and-pick'), h('span', {}, t('mineBuild')));
      b.dataset.action = 'build-mine';
      b.dataset.state = st;
      body.append(h('div', { class: 'mine-lock panel-note' }, pic('mountain', 'note-pic'), h('p', {}, t('mineIntro')), costRow(d.cost, d.stars), b));
      return;
    }
    // the status line: lucky vein and safe days
    body.append(h('div', { class: 'mine-status' },
      h('span', { class: 'status-chip lucky', 'data-lucky': mine.lucky }, pic('four-leaf-clover'), h('span', {}, `${t('mineLuckyChip')} ×${mine.lucky}`)),
      h('span', { class: 'status-chip days', 'data-days': mine.visits }, pic('sun'), h('span', {}, `${t('mineSafeDays')}: ${mine.visits}`)),
      h('span', { class: 'status-chip pick', 'data-pick': mine.pick }, tierIcon(mine.pick), h('span', {}, nameOf(TIERS[mine.pick]))),
    ));
    const list = h('div', { class: 'rows depths' });
    for (let n = 1; n <= mine.depth; n++) list.append(depthRow(n));
    const next = nextDepth(farm);
    if (next) {
      const locked = mine.pick < next.tier;
      const st = locked ? 'locked' : stateOf(next.cost, next.stars);
      list.append(h('div', { class: `row mine-depth next ${st}`, 'data-next': next.n },
        h('span', { class: 'depth-n' }, String(next.n)),
        h('span', { class: 'line-text' }, h('span', { class: 'line-name' }, nameOf(next)),
          h('span', { class: 'line-sub need' }, tierIcon(next.tier, 'small'), h('span', {}, nameOf(TIERS[next.tier]))),
          costRow(next.cost, next.stars),
        ),
        button(`pill act deeper ${st}`, () => {
          if (st === 'locked') return why('locked');
          if (st !== 'ok') return why(st);
          ask({ id: 'deeper', picture: pic('ladder', 'note-pic'), name: `${t('mineDepth')} ${next.n}: ${nameOf(next)}`, cost: next.cost, stars: next.stars, clips: [t('mineDeeper'), nameOf(next)], done: () => done(deepen(farm, coins()), next.stars, 'building') });
        }, pic('ladder'), h('span', {}, t('mineDeeper'))),
      ));
      (list.lastElementChild!.querySelector('.deeper') as HTMLElement).dataset.action = 'deeper';
    }
    body.append(list);
  }

  function depthRow(n: number): HTMLElement {
    const mine = mineOf(farm);
    const d = DEPTHS[n - 1];
    const crew = crewAt(farm, n);
    const canDig = mine.pick >= d.tier;
    const items = d.loot.map(([id]) => id).filter((id, i, a) => a.indexOf(id) === i);
    const finds = h('span', { class: 'loot' });
    for (const id of items.slice(0, 7)) {
      if (id === 'fossil' || id === 'bone') finds.append(pic(id === 'bone' ? 'bone' : 'spiral-shell', 'loot-pic'));
      else finds.append(stuffIcon(id, 'loot-pic'));
    }
    const minus = button('round crew-btn crew-minus', () => {
      if (recall(farm, n, Date.now()) === null) return;
      dirty = true;
      void save();
      draw();
    }, '−');
    const plus = button('round crew-btn crew-plus', () => {
      const c = canSend(farm, n);
      if (c !== 'ok') return why(c, 'crew');
      send(farm, n, Date.now());
      dirty = true;
      void save();
      sfx('win');
      draw();
    }, '+');
    minus.dataset.action = 'recall';
    plus.dataset.action = 'send';
    minus.dataset.depth = String(n);
    plus.dataset.depth = String(n);
    minus.setAttribute('aria-label', t('mineRecall'));
    plus.setAttribute('aria-label', t('mineSend'));
    minus.classList.toggle('dim', crew.length === 0);
    plus.classList.toggle('dim', !canDig || crew.length >= CREW_CAP);
    const miners = h('span', { class: 'crew-icons' });
    for (const id of crew) {
      const w = farm.workers.find((q) => q.id === id)!;
      const secs = digSeconds(n, digPace(farm, id, n));
      miners.append(h('span', { class: 'crew-one', 'data-worker': id }, pic('construction-worker'), h('span', { class: 'prog' }, h('span', { class: 'prog-fill', 'data-worker': id, 'data-secs': secs, style: `width:${Math.min(100, Math.round(((mine.acc[id] ?? 0) / secs) * 100))}%` }))));
      void w;
    }
    const row = h('div', { class: `row mine-depth ${canDig ? '' : 'locked'}`.trim(), 'data-depth': n, 'data-crew': crew.length },
      h('span', { class: 'depth-n' }, String(n)),
      h('span', { class: 'line-text' },
        h('span', { class: 'line-name' }, nameOf(d)),
        finds,
        canDig ? miners : h('span', { class: 'line-sub need' }, tierIcon(d.tier, 'small'), h('span', {}, nameOf(TIERS[d.tier]))),
      ),
      h('span', { class: 'crew' }, minus, h('span', { class: 'crew-n' }, String(crew.length)), plus),
    );
    row.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('button')) return;
      void say(nameOf(d));
    });
    return row;
  }

  function drawSmelter(): void {
    const mine = mineOf(farm);
    if (!mineOpen(farm)) return void body.append(h('p', { class: 'panel-empty' }, t('mineBuild')));
    if (mine.furnace < 1) {
      const f = FURNACES[1];
      const st = stateOf(f.cost, f.stars);
      const b = button(`pill primary big build-furnace ${st}`, () => {
        if (st !== 'ok') return why(st);
        ask({ id: 'furnace', picture: pic('fire', 'note-pic'), name: t('mineFurnace'), cost: f.cost, stars: f.stars, clips: [t('mineFurnace')], done: () => done(makeFurnace(farm, coins()), f.stars, 'building') });
      }, pic('fire'), h('span', {}, t('mineFurnace')));
      b.dataset.action = 'build-furnace';
      b.dataset.state = st;
      return void body.append(h('div', { class: 'mine-lock panel-note' }, pic('fire', 'note-pic'), h('p', {}, t('mineTabSmelter')), costRow(f.cost, f.stars), b));
    }
    const now = Date.now();
    const places = h('div', { class: 'places' });
    for (let i = 0; i < slots(mine); i++) {
      const j = mine.smelting[i];
      if (!j) {
        places.append(h('span', { class: 'place empty', 'data-slot': i }, pic('fire', 'place-pic')));
        continue;
      }
      const s = smeltOf(j.r)!;
      const ready = j.until <= now;
      places.append(h('span', { class: `place ${ready ? 'ready' : 'busy'}`, 'data-slot': i, 'data-recipe': j.r, 'data-ready': String(ready) }, stuffIcon(s.out, 'place-pic'), h('span', { class: 'place-n' }, `×${s.n * (j.q ?? 1) + (j.extra ? 1 : 0)}`),
        h('span', { class: 'place-time', 'data-until': j.until }, ready ? t('mineReady') : clock(j.until - now))));
    }
    const take = button(`pill act take ${mine.smelting.some((j) => j.until <= now) ? '' : 'dim'}`.trim(), () => {
      const got = collectSmelts(farm, Date.now());
      if (!Object.keys(got).length) return void say(t('mineSmeltBusy'));
      dirty = true;
      void save();
      sfx('win');
      toast('away', ...Object.entries(got).map(([id, n]) => chip(id, `+${n}`)));
      draw();
    }, pic('package'), h('span', {}, t('mineTake')));
    take.dataset.action = 'take';
    body.append(places, take);
    const list = h('div', { class: 'rows recipes' });
    for (const s of SMELTS) {
      const c = canSmelt(farm, s.id);
      const out = STUFF_BY.get(s.out)!;
      const b = button(`row mine-line recipe ${c}`, () => {
        if (c !== 'ok') return why(c === 'full' ? 'full' : c);
        const max = Math.max(1, maxBatches(farm, s.id));
        ask({
          id: s.id, picture: stuffIcon(s.out, 'ask-ico'), name: `${t('mineSmelt')}: ${nameOf(out)}`, cost: s.needs, stars: 0, sum: true, qty: { max },
          clips: [t('mineSmelt'), nameOf(out)],
          done: (bonus, qty) => {
            if (!startSmelt(farm, s.id, Date.now(), bonus, qty)) return;
            if (bonus) rewardSum(farm);
            dirty = true;
            void save();
            sfx('stroke');
            draw();
          },
        });
      }, stuffIcon(s.out, 'row-pic'), h('span', { class: 'line-text' }, h('span', { class: 'line-name' }, nameOf(out)), h('span', { class: 'cost-row' },
        ...Object.entries(s.needs).map(([id, n]) => chip(id, n, n)), pic('right-arrow', 'row-arrow'), h('span', { class: 'mat-cost' }, stuffIcon(s.out), `${s.n}`), h('span', { class: 'line-sub' }, clock(s.secs * 1000)))));
      b.dataset.action = `smelt-${s.id}`;
      b.dataset.state = c;
      list.append(b);
    }
    body.append(list);
    const nextF = FURNACES[mine.furnace + 1];
    if (nextF) body.append(upgradeLine('furnace-more', pic('fire'), t('mineFurnaceMore'), nextF.cost, nextF.stars, () => done(makeFurnace(farm, coins()), nextF.stars, 'building')));
  }

  function upgradeLine(action: string, picture: Element, name: string, cost: Items, stars: number, make: () => Promise<void> | void, kind: PointKind = 'building'): HTMLElement {
    const st = stateOf(cost, stars, kind);
    const b = line({ action, id: action, picture, name, cost, stars, kind, state: st, onTap: () => {
      if (st !== 'ok') return why(st);
      ask({ id: action, picture, name, cost, stars, kind, clips: [name], done: () => make() });
    } });
    return b;
  }

  const clock = (ms: number): string => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.ceil((s % 3600) / 60)} min` : s >= 60 ? `${Math.ceil(s / 60)} min` : `${s} s`;
  };

  function drawForge(): void {
    const mine = mineOf(farm);
    if (!mineOpen(farm)) return void body.append(h('p', { class: 'panel-empty' }, t('mineBuild')));
    const sec = (title: SayKey) => h('h3', { class: 'forge-h' }, t(title));
    const rows = h('div', { class: 'rows forge' });
    body.append(rows);
    // pickaxes
    rows.append(sec('minePicks'));
    const nt = TIERS[mine.pick + 1];
    if (nt) rows.append(upgradeLine('make-pick', tierIcon(nt.n, 'row-pic'), nameOf(nt), nt.cost, nt.stars, () => done(makePick(farm, coins()), nt.stars, 'building')));
    else rows.append(h('p', { class: 'panel-empty' }, t('mineTop')));
    rows.append(sec('mineGear'));
    const ng = GEARS[mine.gear];
    if (ng) rows.append(upgradeLine('make-gear', pic(ng.pic, 'row-pic'), `${nameOf(ng)} ×${ng.pace}`, ng.cost, ng.stars, () => done(makeGear(farm, coins()), ng.stars, 'building')));
    else rows.append(h('p', { class: 'panel-empty' }, t('mineTop')));
    rows.append(sec('mineSmall'));
    for (const id of ['lamp', 'beam'] as const) {
      const need: Items = id === 'lamp' ? { coal: 3, wood: 1 } : { plank: 3, stone: 2 };
      const st = lackingItems(farm, need).length ? 'items' : 'ok';
      const b = line({ action: `make-${id}`, id, picture: stuffIcon(id, 'row-pic'), name: `${nameOf(STUFF_BY.get(id)!)} (${amount(farm, id)})`, cost: need, state: st, onTap: () => {
        const r = makeSmall(farm, id);
        if (r !== 'ok') return why(r === 'full' ? 'items' : r);
        dirty = true;
        void save();
        sfx('stroke');
        draw();
      } });
      rows.append(b);
    }
    const nd = DEPOTS[mine.depot + 1];
    if (nd) rows.append(upgradeLine('make-depot', pic('package', 'row-pic'), `${t('mineStoreMore')} ${DEPOTS[mine.depot].room} → ${nd.room}`, nd.cost, nd.stars, () => done(makeDepot(farm, coins()), nd.stars, 'building')));
    rows.append(sec('mineThings'));
    for (const w of WONDERS.filter((q) => !q.reward)) {
      const have = has(farm, w.id);
      const kind = KIND_OF_WONDER(w.id);
      const st = w.single && have ? 'have' : stateOf(w.cost, w.stars, kind);
      rows.append(line({ action: `make-${w.id}`, id: w.id, picture: wonderPic(w.id, 'row-pic'), name: nameOf(w), cost: w.cost, stars: w.stars, kind, state: st, onTap: () => {
        if (st === 'have') return why('have');
        if (st !== 'ok') return why(st);
        ask({ id: w.id, picture: wonderPic(w.id), name: nameOf(w), cost: w.cost, stars: w.stars, kind, sum: true, clips: [nameOf(w)], done: async (bonus) => {
          const r = makeWonder(farm, coins(kind), w.id);
          if (!r.ok) return;
          if (bonus) rewardSum(farm);
          await spend(r.stars, kind);
          sfx('win');
          toast('away', wonderPic(w.id, 'toast-pic'), h('span', {}, t('mineInShed')));
          void say(t('mineInShed'));
          draw();
        } });
      } }));
    }
  }

  function drawMarket(): void {
    const mine = mineOf(farm);
    if (!mineOpen(farm)) return void body.append(h('p', { class: 'panel-empty' }, t('mineBuild')));
    const now = Date.now();
    const today = soldToday(farm, now);
    body.append(h('div', { class: 'market-head' }, h('p', {}, t('mineSellHint')),
      h('span', { class: 'sold-today', 'data-sold': today }, h('span', { class: 'star on' }, '★'), `${today} / ${MARKET_DAILY}`),
      h('span', { class: 'prog' }, h('span', { class: 'prog-fill', style: `width:${Math.round((100 * today) / MARKET_DAILY)}%` }))));
    const grid = h('div', { class: 'card-grid sells' });
    const ids = Object.keys(mine.stock).filter((id) => mine.stock[id] > 0 && sellValue(id) > 0);
    for (const id of ids) {
      const s = STUFF_BY.get(id)!;
      const card = h('div', { class: 'good-card sell-card', 'data-item': id, 'data-count': mine.stock[id] },
        button('sell-one', () => {
          const got = sell(farm, id, 1, Date.now());
          if (!got) return void say(t('mineMarketFull'));
          p.stars += got;
          void saveProfile(p);
          dirty = true;
          void save();
          sfx('win');
          draw();
        }, stuffIcon(id), h('span', { class: 'good-count' }, String(mine.stock[id])), h('span', { class: 'sell-price' }, h('span', { class: 'star on' }, '★'), String(s.value))),
        button('pill sell-all', () => {
          const got = sell(farm, id, mine.stock[id] ?? 0, Date.now());
          if (!got) return void say(t('mineMarketFull'));
          p.stars += got;
          void saveProfile(p);
          dirty = true;
          void save();
          sfx('win');
          draw();
        }, t('mineSell')));
      (card.firstElementChild as HTMLElement).dataset.action = 'sell-one';
      (card.lastElementChild as HTMLElement).dataset.action = 'sell-all';
      (card.firstElementChild as HTMLElement).dataset.item = id;
      (card.lastElementChild as HTMLElement).dataset.item = id;
      grid.append(card);
    }
    body.append(ids.length ? grid : h('p', { class: 'panel-empty' }, t('mineSellHint')));
    body.append(h('h3', { class: 'forge-h' }, t('mineSeeds')));
    const rows = h('div', { class: 'rows seeds' });
    for (const s of SEEDS) {
      const st = stateOf(s.cost, s.stars);
      rows.append(line({ action: `seed-${s.id}`, id: s.id, picture: pic(goodPic(s.good), 'row-pic'), name: `${goodName(s.good)} ×${s.n}`, cost: s.cost, stars: s.stars, state: st, onTap: () => {
        if (st !== 'ok') return why(st);
        ask({ id: s.id, picture: pic(goodPic(s.good), 'ask-ico'), name: `${t('mineBuy')}: ${goodName(s.good)} ×${s.n}`, cost: s.cost, stars: s.stars, clips: [t('mineBuy'), goodName(s.good)], done: () => done(buySeed(farm, coins(), s.id), s.stars, 'building') });
      } }));
    }
    body.append(rows);
  }

  function drawBook(): void {
    const [found, all] = bookCount(farm);
    body.append(h('div', { class: 'book-head' }, h('p', {}, t('mineBookHint')), h('span', { class: 'book-count', 'data-found': found, 'data-all': all }, pic('open-book'), `${found} / ${all}`),
      h('span', { class: 'prog' }, h('span', { class: 'prog-fill', style: `width:${Math.round((100 * found) / all)}%` }))));
    // the hardness scale
    const scale = h('div', { class: 'mohs' });
    for (const m of MOHS) scale.append(h('span', { class: 'mohs-step', 'data-mohs': m.n }, String(m.n)));
    const info = button('mohs-info', () => void say(t('mineMohsInfo')), h('span', { class: 'mohs-title' }, t('mineMohs')), scale);
    body.append(info);
    for (const page of PAGES) {
      const done = pageDone(farm, page.id);
      const taken = pageClaimed(farm, page.id);
      const grid = h('div', { class: 'book-grid' });
      for (const id of page.entries) {
        const s = STUFF_BY.get(id)!;
        const got = seen(farm, id);
        const c = button(`book-entry ${got ? 'got' : 'unknown'}`, () => (got ? entry(id) : void say(t('mineBookHint'))), got ? stuffIcon(id, 'book-ico') : h('span', { class: 'book-ico-q' }, '?'), h('span', { class: 'book-name' }, got ? nameOf(s) : '???'));
        c.dataset.entry = id;
        c.dataset.found = String(got);
        grid.append(c);
      }
      const prize = page.reward;
      const reward = done && !taken
        ? button('pill primary claim', () => {
          const r = claim(farm, `page:${page.id}`);
          if (!r) return;
          p.stars += r.stars;
          void saveProfile(p);
          dirty = true;
          void save();
          sfx('win');
          void say(t('mineClaimed'));
          if (r.wonder) toast('chest', wonderPic(r.wonder, 'toast-pic'), h('span', {}, t('mineInShed')));
          draw();
        }, pic('wrapped-gift'), h('span', {}, t('mineClaim')))
        : h('span', { class: `reward ${taken ? 'taken' : ''}`.trim() }, pic(taken ? 'check-mark-button' : 'wrapped-gift'), prize.stars ? h('span', {}, `★${prize.stars}`) : null, ...Object.entries(prize.items ?? {}).map(([id, n]) => chip(id, n)), prize.wonder ? wonderPic(prize.wonder) : null);
      (reward as HTMLElement).dataset.action = done && !taken ? 'claim' : 'reward';
      reward.dataset.page = page.id;
      body.append(h('section', { class: `book-page ${done ? 'done' : ''}`.trim(), 'data-page': page.id }, h('h3', { class: 'forge-h' }, pic(page.pic, 'page-pic'), nameOf(page)), grid, reward));
    }
    if (claimable(farm).includes('book')) {
      const b = button('pill primary claim claim-book', () => {
        const r = claim(farm, 'book');
        if (!r) return;
        p.stars += r.stars;
        void saveProfile(p);
        dirty = true;
        void save();
        sfx('win');
        void say(t('mineClaimed'));
        draw();
      }, pic('crown'), h('span', {}, t('mineClaim')), h('span', { class: 'price' }, h('span', { class: 'star on' }, '★'), String(BOOK_REWARD.stars)));
      b.dataset.action = 'claim-book';
      body.append(b);
    }
  }

  function entry(id: string): void {
    const s = STUFF_BY.get(id)!;
    close();
    const x = button('round panel-close', close, icon('close'));
    x.dataset.action = 'close';
    x.setAttribute('aria-label', lang() === 'af' ? 'Maak toe' : 'Close');
    const clips = [nameOf(s), ...(s.where ? [t('mineWhere'), s.where[lang()]] : []), s.fact![lang()]];
    const head = h('header', { class: 'panel-head' }, h('h2', {}, nameOf(s)), speaker(() => clips), x);
    const hardness = s.mohs
      ? h('div', { class: 'mohs-line' }, h('span', {}, t('mineMohs')), h('span', { class: 'mohs' }, ...MOHS.map((m) => h('span', { class: `mohs-step ${m.n === s.mohs ? 'on' : ''}`.trim(), 'data-mohs': m.n }, String(m.n)))))
      : null;
    open = dialog('farm-panel entry-panel', head, h('div', { class: 'entry-body', 'data-entry': id }, stuffIcon(id, 'entry-ico'), h('p', { class: 'entry-fact' }, s.fact![lang()]), s.where ? h('p', { class: 'entry-where' }, pic('world-map'), `${t('mineWhere')}: ${s.where[lang()]}`) : null, hardness, h('p', { class: 'entry-n' }, found(id))));
    open.el.addEventListener('click', (e) => {
      if (e.target === open?.el) close();
    });
    void say(clips);
  }
  const found = (id: string): string => `×${mineOf(farm).found[id] ?? 0}`;

  const goodPic = (good: string): string => ({ pineapple: 'pineapple', watermelon: 'watermelon', grapes: 'grapes', honey: 'honey-pot', coconut: 'coconut', cookies: 'cookie' } as Record<string, string>)[good] ?? 'basket';
  const goodName = (good: string): string => (({ pineapple: ['pynappel', 'pineapple'], watermelon: ['waatlemoen', 'watermelon'], grapes: ['druiwe', 'grapes'], honey: ['heuning', 'honey'], coconut: ['klapper', 'coconut'], cookies: ['koekies', 'cookies'] } as Record<string, string[]>)[good] ?? [good, good])[lang() === 'af' ? 0 : 1];

  // ----- time passes -----

  function tick(): void {
    if (disposed) return;
    const now = Date.now();
    const r = settle(farm, now);
    const mine = mineOf(farm);
    const readyNow = mine.smelting.filter((j) => j.until <= now).length;
    if (r.digs > 0 || r.newDay || readyNow !== readyBefore) {
      readyBefore = readyNow;
      dirty = true;
      void save();
      showReport(r, false);
      if (!open) draw();
      return;
    }
    // only the little bars and clocks
    body.querySelectorAll<HTMLElement>('.prog-fill[data-worker]').forEach((f) => {
      const id = Number(f.dataset.worker);
      const secs = Number(f.dataset.secs);
      f.style.width = `${Math.min(100, Math.round(((mine.acc[id] ?? 0) / secs) * 100))}%`;
    });
    body.querySelectorAll<HTMLElement>('.place-time[data-until]').forEach((f) => {
      f.textContent = Number(f.dataset.until) <= now ? t('mineReady') : clock(Number(f.dataset.until) - now);
    });
  }
  const timer = setInterval(tick, 2000);
  const leaving = () => {
    if (dirty) void save();
  };
  window.addEventListener('pagehide', leaving);

  // ----- start -----

  if (mineUnlocked(farm) && !mineOpen(farm)) {
    // nothing is counted before the mine is built; only the day
    newDay(farm, Date.now());
  }
  const first = settle(farm, Date.now());
  readyBefore = mineOf(farm).smelting.filter((j) => j.until <= Date.now()).length;
  dirty = true;
  void save();
  draw();
  showReport(first, true);

  hook().mine = () => {
    const m = mineOf(farm);
    return {
      tab,
      level: MINE_LEVEL,
      depth: m.depth, pick: m.pick, gear: m.gear, depot: m.depot, furnace: m.furnace,
      stock: { ...m.stock }, mats: { ...farm.mats }, found: { ...m.found }, crew: { ...m.crew }, smelting: m.smelting.map((j) => ({ ...j })),
      lucky: m.lucky, visits: m.visits, claimed: [...m.claimed], sold: m.sold, digs: m.digs, shed: { ...farm.shed },
      idle: idleMiners(farm).length, stars: general(p), pts: { ...p.pts }, used: { ...p.used }, goods: { ...farm.goods }, xp: farm.xp,
    };
  };
  /** For the automatic tests: lets time pass (what is dug and smelted goes back in time), and shows the tab. */
  hook().mineApi = {
    skip: (seconds: number) => {
      const m = mineOf(farm);
      m.last -= seconds * 1000;
      for (const j of m.smelting) j.until -= seconds * 1000;
      tick();
      draw();
    },
    tab: (id: Tab) => {
      tab = id;
      draw();
    },
  };

  return {
    el,
    dispose() {
      disposed = true;
      clearInterval(timer);
      window.removeEventListener('pagehide', leaving);
      if (dirty) void save();
      close();
      delete hook().mine;
      delete hook().mineApi;
    },
  };
}
