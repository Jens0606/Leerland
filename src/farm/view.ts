// "My Farm": the screen. The child's own piece of land, built up with the
// stars and the water earned in the learning games.
import { go, state, type Screen } from '../app';
import { saveProfile } from '../db';
import { hook } from '../hook';
import { lang, t, type SayKey } from '../i18n';
import { ISLANDS } from '../games/registry';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic } from '../ui/dom';
import { dialog, speaker, starBadge, topBar, type Dialog } from '../ui/common';
import { art } from './art';
import {
  CATEGORIES, CROPS, GOOD, GOODS, KINDS, MEDALS, ORDERS_LEVEL, PLOTS_X, PLOTS_Y, PLOT_H, PLOT_W, RECIPES, WORLD_H, WORLD_W,
  kind, type Category, type Kind,
} from './catalogue';
import {
  buyPlot, canBuy, canCook, canDeliver, canStore, claimJob, collect, cook, count, deliver, farmLevel, feed, fillJobs, fillOrders,
  fits, harvest, has, house, levelOf, medalsWon, move, news, nextHouse, nextPlot, placeNew, plant, plotOrigin, plotsForSale, priceOf, shopList,
  statOf, store, thirst, tractor, unlockedAt, unstore, upgradeHouse, water, type Farm, type Gain, type Job, type Placed,
} from './logic';
import { loadFarm, playContext, saveFarm } from './store';

type Mode =
  | { type: 'play' }
  | { type: 'place'; kind: Kind; from: 'shop' | 'shed' }
  | { type: 'move'; picked?: number };

const CAT_TITLE: Record<Category, SayKey> = { plants: 'catPlants', animals: 'catAnimals', buildings: 'catBuildings', fun: 'catFun' };
const CAT_PIC: Record<Category, string> = { plants: 'seedling', animals: 'chicken', buildings: 'hut', fun: 'balloon' };

/** A picture of the picture set, or one of the farm's own drawings. */
export function farmPic(name: string, cls = ''): Element {
  return name.startsWith('art:') ? art(name.slice(4), cls) : pic(name, cls);
}

const nameOf = (x: { name: Record<'af' | 'en', string> }) => x.name[lang()];
const goodName = (id: string) => nameOf(GOOD.get(id)!);

export async function farmScreen(): Promise<Screen> {
  const p = state.profile!;
  const farm: Farm = await loadFarm(p.id);
  const ctx = playContext(p.age);
  fillJobs(farm, ctx, Math.random);
  fillOrders(farm, Math.random);
  let mode: Mode = { type: 'play' };
  let open: Dialog | null = null;
  let disposed = false;

  const coins = () => p.stars - p.spent;
  const save = () => saveFarm(p.id, farm);
  const spend = async (stars: number) => {
    p.spent += stars;
    await saveProfile(p);
  };
  const close = () => {
    open?.close();
    open = null;
  };

  // ----- the frame -----

  const levelChip = button('pill farm-chip level-chip', () => album());
  const waterChip = button('pill farm-chip water-chip', () => void say(t('farmJobsHint')));
  const starChip = h('span', { class: 'farm-stars' });
  const world = h('div', { class: 'farm-world' });
  const wrap = h('div', { class: 'farm-wrap' }, world);
  // Close by (big, and pushed around with a finger) or the whole farm at once.
  let near = true;
  const zoom = button('round farm-zoom', () => {
    near = !near;
    sfx('tap');
    size(true);
  });
  zoom.dataset.action = 'zoom';
  zoom.setAttribute('aria-label', 'Zoom');
  const stage = h('div', { class: 'farm-stage' }, wrap, zoom);
  const modeBar = h('div', { class: 'farm-modebar', hidden: true });
  const tools = h('nav', { class: 'farm-tools' });
  const toasts = h('div', { class: 'farm-toasts' });
  const el = h('main', { class: 'screen farm' },
    topBar({ title: t('farmTitle'), say: t('farmTitle'), right: [levelChip, waterChip, starChip] }),
    stage, modeBar, tools, toasts,
  );

  /** Brings the child's own land to the middle of the screen. */
  const centre = (tile: number) => {
    const xs = farm.plots.map((plot) => plotOrigin(plot).x);
    const ys = farm.plots.map((plot) => plotOrigin(plot).y);
    const cx = (Math.min(...xs) + Math.max(...xs) + PLOT_W) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys) + PLOT_H) / 2;
    wrap.scrollLeft = world.offsetLeft + cx * tile - wrap.clientWidth / 2;
    wrap.scrollTop = world.offsetTop + cy * tile - wrap.clientHeight / 2;
  };
  let tileNow = 0;
  const size = (recentre = false) => {
    if (!wrap.clientWidth || !wrap.clientHeight) return;
    const far = Math.max(44, Math.min(110, Math.floor(Math.min((wrap.clientWidth - 8) / WORLD_W, (wrap.clientHeight - 8) / WORLD_H))));
    const close = Math.max(56, Math.min(100, Math.floor(Math.min(wrap.clientWidth / 6, wrap.clientHeight / 6.2))));
    zoom.hidden = close <= far;
    const tile = near && close > far ? close : far;
    zoom.replaceChildren(pic('magnifying-glass-tilted-left'), h('span', { class: 'zoom-sign' }, near ? '−' : '+'));
    zoom.dataset.near = String(near);
    const first = tileNow === 0;
    if (tile !== tileNow) {
      tileNow = tile;
      world.style.setProperty('--tile', `${tile}px`);
    }
    if (first || recentre) centre(tile);
  };
  const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver(() => size()) : null;
  watcher?.observe(wrap);

  // ----- drawing the land -----

  const area = (x: number, y: number, w: number, hh: number) => `grid-column:${x + 1} / span ${w};grid-row:${y + 1} / span ${hh}`;

  function drops(n: number): HTMLElement {
    const row = h('span', { class: 'thirst', 'data-thirst': n });
    for (let i = 0; i < Math.min(n, 6); i++) row.append(pic('droplet'));
    return row;
  }

  function itemEl(item: Placed): HTMLButtonElement {
    const k = kind(item.kind);
    const b = h('button', { class: `fitem cat-${k.cat} k-${k.id}`, type: 'button', 'data-id': item.id, 'data-kind': k.id, 'data-x': item.x, 'data-y': item.y, style: area(item.x, item.y, k.w, k.h) });
    b.setAttribute('aria-label', nameOf(k));
    let stateName = '';
    if (k.field) {
      b.append(art('field'));
      const need = thirst(item);
      if (!item.crop) stateName = 'empty';
      else if (need === 0) {
        stateName = 'ripe';
        b.append(pic(GOOD.get(item.crop)!.pic, 'crop ripe'));
      } else {
        stateName = 'growing';
        b.append(pic((item.stage ?? 0) === 0 ? 'seedling' : 'herb', 'crop'), drops(need));
      }
      if (item.crop) b.dataset.crop = item.crop;
    } else if (k.fruit) {
      b.append(farmPic(k.pic));
      const need = thirst(item);
      if (need === 0) {
        stateName = 'ripe';
        b.append(h('span', { class: 'fruits' }, pic(GOOD.get(k.fruit)!.pic), pic(GOOD.get(k.fruit)!.pic)));
      } else {
        stateName = 'growing';
        b.append(drops(need));
      }
    } else if (k.eats) {
      b.append(farmPic(k.pic, 'animal'));
      stateName = item.ready ? 'ready' : 'idle';
      if (item.ready && k.makes) b.append(h('span', { class: 'bubble' }, pic(GOOD.get(k.makes)!.pic)));
    } else {
      b.append(farmPic(k.pic));
    }
    b.dataset.state = stateName;
    if (mode.type === 'move' && mode.picked === item.id) b.classList.add('picked');
    if (!farm.stats.harvests && stateName === 'empty' && mode.type === 'play') b.classList.add('hint');
    b.addEventListener('click', () => void onItem(item));
    return b;
  }

  function draw(): void {
    if (disposed) return;
    world.replaceChildren();
    const sale = plotsForSale(farm);
    const next = nextPlot(farm);
    const level = farmLevel(farm);
    for (let plot = 0; plot < PLOTS_X * PLOTS_Y; plot++) {
      const o = plotOrigin(plot);
      const where = area(o.x, o.y, PLOT_W, PLOT_H);
      if (farm.plots.includes(plot)) {
        world.append(h('div', { class: 'plot mine', style: where, 'data-plot': plot }));
      } else if (next && sale.includes(plot)) {
        const locked = level < next.level;
        const sign = h('span', { class: `land-sign ${locked ? 'locked' : ''}`.trim() },
          locked ? pic('locked') : h('span', { class: 'star on' }, '★'),
          locked ? `${t('farmLevel')} ${next.level}` : String(next.price));
        const b = h('button', { class: 'plot sale', type: 'button', style: where, 'data-plot': plot, 'data-price': next.price, 'data-level': next.level }, pic('deciduous-tree', 'wild-tree'), sign);
        b.addEventListener('click', () => void askLand(plot));
        world.append(b);
      } else {
        world.append(h('div', { class: 'plot wild', style: where, 'data-plot': plot }, pic('deciduous-tree', 'wild-tree'), pic('evergreen-tree', 'wild-tree two')));
      }
    }
    for (const item of farm.items) world.append(itemEl(item));
    const placing = mode.type === 'place' ? mode.kind : mode.type === 'move' && mode.picked !== undefined ? kind(farm.items.find((i) => i.id === (mode as { picked: number }).picked)!.kind) : null;
    if (placing) {
      const ignore = mode.type === 'move' ? mode.picked : undefined;
      for (let y = 0; y < WORLD_H; y++) {
        for (let x = 0; x < WORLD_W; x++) {
          if (!fits(farm, placing, x, y, ignore)) continue;
          const spot = h('button', { class: 'spot', type: 'button', style: area(x, y, 1, 1), 'data-x': x, 'data-y': y });
          spot.addEventListener('click', () => void onSpot(x, y));
          world.append(spot);
        }
      }
    }
    world.dataset.mode = mode.type;
    bars();
  }

  function bars(): void {
    const lv = levelOf(farm.xp);
    levelChip.replaceChildren(pic('glowing-star'), h('span', { class: 'chip-text' }, `${t('farmLevel')} ${lv.level}`),
      h('span', { class: 'xp-bar' }, h('span', { class: 'xp-fill', style: `width:${lv.need ? Math.round((100 * lv.into) / lv.need) : 100}%` })));
    levelChip.dataset.level = String(lv.level);
    waterChip.replaceChildren(pic('droplet'), h('span', { class: 'chip-text' }, String(farm.water)));
    waterChip.dataset.water = String(farm.water);
    starChip.replaceChildren(starBadge(coins()));

    // the bar for placing and moving
    modeBar.hidden = mode.type === 'play';
    modeBar.replaceChildren();
    if (mode.type === 'place') {
      const k = mode.kind;
      modeBar.append(h('span', { class: 'mode-what' }, farmPic(k.pic), h('span', {}, t('farmWhere'))));
      if (mode.from === 'shop') modeBar.append(h('span', { class: 'price' }, h('span', { class: 'star on' }, '★'), String(priceOf(farm, k))));
      modeBar.append(doneButton());
    } else if (mode.type === 'move') {
      const picked = farm.items.find((i) => i.id === (mode as { picked?: number }).picked);
      modeBar.append(h('span', { class: 'mode-what' }, pic('raised-hand'), h('span', {}, t('farmMoveHint'))));
      if (picked && canStore(picked)) {
        const away = button('pill put-away', () => void putAway(picked.id), pic('basket'), t('farmPutAway'));
        away.dataset.action = 'put-away';
        modeBar.append(away);
      }
      modeBar.append(doneButton());
    }

    // the buttons at the bottom
    tools.hidden = mode.type !== 'play';
    tools.replaceChildren();
    const tool = (id: string, picName: string, title: SayKey, onTap: () => void, badge = 0) => {
      const b = button('farm-tool', () => {
        void say(t(title));
        onTap();
      }, pic(picName), h('span', { class: 'tool-name' }, t(title)), badge ? h('span', { class: 'badge' }, String(badge)) : null);
      b.dataset.tool = id;
      b.dataset.badge = String(badge);
      tools.append(b);
    };
    tool('shop', 'shopping-cart', 'farmShop', () => shop('plants'));
    tool('jobs', 'clipboard', 'farmJobs', jobs, farm.jobs.filter((j) => j.done >= j.goal).length);
    if (lv.level >= ORDERS_LEVEL) tool('orders', 'package', 'farmOrders', orders, farm.orders.filter((o) => canDeliver(farm, o)).length);
    if (has(farm, 'oven')) tool('kitchen', 'cooking', 'farmKitchen', kitchen, RECIPES.filter((r) => canCook(farm, r.id)).length);
    tool('store', 'basket', 'farmStore', storeRoom);
    tool('album', 'open-book', 'farmAlbum', album);
    tool('move', 'raised-hand', 'farmMove', () => {
      mode = { type: 'move' };
      draw();
      void say(t('farmMoveHint'));
    });
  }

  function doneButton(): HTMLButtonElement {
    const b = button('round primary mode-done', () => {
      mode = { type: 'play' };
      draw();
    }, icon('check'));
    b.dataset.action = 'mode-done';
    b.setAttribute('aria-label', 'OK');
    return b;
  }

  // ----- little shows -----

  const find = (id: number) => world.querySelector<HTMLElement>(`.fitem[data-id="${id}"]`);

  function bump(id: number, cls: string): void {
    const node = find(id);
    if (!node) return;
    node.classList.add(cls);
    setTimeout(() => node.classList.remove(cls), 700);
  }

  /** Something floats up from a thing on the farm: "+3 carrots", a heart. */
  function float(id: number, ...content: Array<Node | string>): void {
    const node = find(id);
    if (!node) return;
    const f = h('span', { class: 'float', style: node.getAttribute('style') ?? '' }, ...content);
    world.append(f);
    setTimeout(() => f.remove(), 1300);
  }

  const gained = (id: number, gain: Gain) => float(id, `+${gain.count}`, pic(GOOD.get(gain.good)!.pic));

  function toast(cls: string, ...content: Array<Node | string | null>): void {
    const box = h('button', { class: `farm-toast ${cls}`, type: 'button' });
    for (const c of content) if (c) box.append(c);
    box.addEventListener('click', () => box.remove());
    toasts.append(box);
    setTimeout(() => box.remove(), 6000);
  }

  /** A new level or a new medal is shown and said, once. */
  function celebrate(): void {
    const n = news(farm);
    if (!n.level && n.medals.length === 0) return;
    void save();
    const clips: string[] = [];
    if (n.level) {
      const fresh = h('span', { class: 'toast-new' });
      for (const k of unlockedAt(n.level).filter((x) => !x.hidden).slice(0, 6)) fresh.append(farmPic(k.pic));
      toast('level-up', pic('glowing-star', 'toast-pic'), h('strong', { 'data-new-level': n.level }, `${t('farmLevel')} ${n.level}`), fresh);
      clips.push(t('farmLevelUp'));
      sfx('win');
    }
    for (const m of n.medals.slice(0, 3)) {
      toast('medal-won', h('span', { class: 'medal won', 'data-medal': m.id }, pic(m.pic), h('span', { class: 'medal-goal' }, String(m.goal))));
    }
    if (n.medals.length) clips.push(t('farmNewMedal'));
    if (!n.level) sfx('star');
    void say(clips, { after: true });
    bars();
  }

  // ----- pop-ups -----

  function panel(cls: string, title: SayKey, clips: string | string[], ...content: Array<Node | null>): Dialog {
    close();
    const x = button('round panel-close', close, icon('close'));
    x.dataset.action = 'close';
    x.setAttribute('aria-label', lang() === 'af' ? 'Maak toe' : 'Close');
    const head = h('header', { class: 'panel-head' }, h('h2', {}, t(title)), speaker(() => clips), x);
    open = dialog(`farm-panel ${cls}`, head, ...content);
    open.el.addEventListener('click', (e) => {
      if (e.target === open?.el) close();
    });
    return open;
  }

  function noWater(): void {
    const play = button('pill primary big', () => {
      close();
      go('/map');
    }, pic('right-arrow'), t('farmPlay'));
    play.dataset.action = 'play';
    panel('no-water', 'farmTitle', t('farmNoWater'), h('div', { class: 'panel-note' }, pic('droplet', 'note-pic'), h('p', {}, t('farmNoWater'))), play);
    void say(t('farmNoWater'));
  }

  function seeds(item: Placed): void {
    const grid = h('div', { class: 'card-grid seeds' });
    const level = farmLevel(farm);
    for (const crop of CROPS) {
      const good = GOOD.get(crop.id)!;
      const locked = crop.level > level;
      const card = button(`shop-card ${locked ? 'level' : 'ok'}`, () => {
        if (locked) {
          void say([nameOf(good), t('farmLater')]);
          return;
        }
        plant(farm, item.id, crop.id);
        void save();
        close();
        draw();
        bump(item.id, 'pop');
        void say(nameOf(good));
      }, pic(good.pic), h('span', { class: 'shop-name' }, nameOf(good)),
        locked ? h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${crop.level}`) : h('span', { class: 'seed-info' }, drops(crop.water), h('span', { class: 'gives' }, `×${crop.gives}`)));
      card.dataset.crop = crop.id;
      card.dataset.check = locked ? 'level' : 'ok';
      grid.append(card);
    }
    panel('seeds-panel', 'farmWhatPlant', t('farmWhatPlant'), grid);
    void say(t('farmWhatPlant'));
  }

  function priceTag(k: Kind): HTMLElement {
    const check = canBuy(farm, k, coins());
    if (check === 'have') return h('span', { class: 'price have' }, icon('check'));
    if (check === 'level') return h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${k.level}`);
    return h('span', { class: `price ${check === 'stars' ? 'short' : ''}`.trim(), 'data-price': priceOf(farm, k) }, h('span', { class: 'star on' }, '★'), String(priceOf(farm, k)));
  }

  const anySpot = (k: Kind) => {
    for (let y = 0; y < WORLD_H; y++) for (let x = 0; x < WORLD_W; x++) if (fits(farm, k, x, y)) return true;
    return false;
  };

  function startPlacing(k: Kind, from: 'shop' | 'shed'): void {
    if (!anySpot(k)) {
      void say([nameOf(k), t('farmNoRoom')]);
      return;
    }
    close();
    mode = { type: 'place', kind: k, from };
    draw();
    void say([nameOf(k), t('farmWhere')]);
  }

  function choose(k: Kind): void {
    const check = canBuy(farm, k, coins());
    if (check === 'have') void say([nameOf(k), t('farmHaveIt')]);
    else if (check === 'level') void say([nameOf(k), t('farmLater')]);
    else if (check === 'stars') void say([nameOf(k), t('farmNoStars')]);
    else startPlacing(k, 'shop');
  }

  function shop(cat: Category): void {
    const tabs = h('div', { class: 'tabs' });
    for (const c of CATEGORIES) {
      const tab = button(`tab ${c === cat ? 'on' : ''}`.trim(), () => {
        void say(t(CAT_TITLE[c]));
        shop(c);
      }, pic(CAT_PIC[c]), h('span', { class: 'tab-name' }, t(CAT_TITLE[c])));
      tab.dataset.cat = c;
      tabs.append(tab);
    }
    const grid = h('div', { class: 'card-grid' });
    // things that were put away come first: they are free to put back
    for (const [id, n] of Object.entries(farm.shed)) {
      const k = kind(id);
      if (k.cat !== cat) continue;
      const card = button('shop-card ok stored', () => startPlacing(k, 'shed'), farmPic(k.pic), h('span', { class: 'shop-name' }, nameOf(k)), h('span', { class: 'price have' }, pic('basket'), `×${n}`));
      card.dataset.stored = id;
      grid.append(card);
    }
    for (const k of shopList(cat)) {
      const card = button(`shop-card ${canBuy(farm, k, coins())}`, () => choose(k), farmPic(k.pic), h('span', { class: 'shop-name' }, nameOf(k)), priceTag(k));
      card.dataset.kind = k.id;
      card.dataset.check = canBuy(farm, k, coins());
      if (k.note) {
        const note = k.note;
        const info = button('round info', (e) => {
          e.stopPropagation();
          void say([nameOf(k), t(note)]);
        }, icon('speaker'));
        info.setAttribute('aria-label', t(note));
        card.append(info);
      }
      grid.append(card);
    }
    const d = panel('shop-panel', 'farmShop', [t('farmShop'), t(CAT_TITLE[cat])], tabs, grid);
    (d.el.firstElementChild as HTMLElement).dataset.cat = cat;
  }

  function houseDialog(): void {
    const now = house(farm);
    const next = nextHouse(farm);
    const body = h('div', { class: 'house-row' }, h('div', { class: 'house-now' }, farmPic(now.pic), h('span', {}, nameOf(now))));
    if (next) {
      const check = farmLevel(farm) < next.level ? 'level' : coins() < next.price ? 'stars' : 'ok';
      const build = button(`shop-card ${check}`, async () => {
        if (check === 'level') return void say([nameOf(next), t('farmLater')]);
        if (check === 'stars') return void say([nameOf(next), t('farmNoStars')]);
        const built = upgradeHouse(farm);
        if (!built) return;
        await spend(next.price);
        await save();
        close();
        draw();
        sfx('win');
        const item = farm.items.find((i) => i.kind === built.id);
        if (item) bump(item.id, 'pop');
        void say(nameOf(built));
        celebrate();
      }, farmPic(next.pic), h('span', { class: 'shop-name' }, t('farmBigger')),
        check === 'level' ? h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${next.level}`) : h('span', { class: `price ${check === 'stars' ? 'short' : ''}`.trim() }, h('span', { class: 'star on' }, '★'), String(next.price)));
      build.dataset.action = 'bigger';
      build.dataset.check = check;
      body.append(pic('right-arrow', 'house-arrow'), build);
    }
    panel('house-panel', 'farmTitle', [nameOf(now)], body);
    void say(nameOf(now));
  }

  function wantRow(wants: Array<{ good: string; count: number }>): HTMLElement {
    const row = h('span', { class: 'wants' });
    for (const w of wants) {
      const have = farm.goods[w.good] ?? 0;
      const one = button(`want ${have >= w.count ? 'enough' : 'short'}`, (e) => {
        e.stopPropagation();
        void say(goodName(w.good));
      }, pic(GOOD.get(w.good)!.pic), h('span', { class: 'want-count' }, `${Math.min(have, w.count)}/${w.count}`));
      one.dataset.good = w.good;
      row.append(one);
    }
    return row;
  }

  function orders(): void {
    const list = h('div', { class: 'rows' });
    for (const order of farm.orders) {
      const ready = canDeliver(farm, order);
      const send = button(`round big ${ready ? 'primary' : 'dim'} deliver`, async () => {
        if (!canDeliver(farm, order)) return void say(t('farmOrderNeed'));
        deliver(farm, order.id, Math.random);
        await save();
        sfx('win');
        void say(t('farmOrderDone'));
        orders();
        bars();
        celebrate();
      }, icon('check'));
      send.dataset.action = 'deliver';
      send.setAttribute('aria-label', 'OK');
      const row = h('div', { class: `row order ${ready ? 'ready' : ''}`.trim(), 'data-order': order.id, 'data-ready': String(ready) },
        pic('package', 'row-pic'), wantRow(order.wants), h('span', { class: 'reward' }, pic('glowing-star'), `+${order.xp}`), send);
      list.append(row);
    }
    panel('orders-panel', 'farmOrders', t('farmOrders'), list);
  }

  function kitchen(): void {
    const list = h('div', { class: 'rows' });
    const level = farmLevel(farm);
    for (const r of RECIPES) {
      if (r.level > level + 3) continue;
      const good = GOOD.get(r.id)!;
      const locked = r.level > level;
      const ready = !locked && canCook(farm, r.id);
      const make = button(`round big ${ready ? 'primary' : 'dim'} cook`, async () => {
        if (locked) return void say([nameOf(good), t('farmLater')]);
        const gain = cook(farm, r.id);
        if (!gain) return void say([nameOf(good), t('farmCookNeed')]);
        await save();
        sfx('star');
        void say([nameOf(good), t('farmCooked')]);
        kitchen();
        bars();
        celebrate();
      }, locked ? pic('locked') : icon('check'));
      make.dataset.action = 'cook';
      make.setAttribute('aria-label', 'OK');
      const name = button('recipe-name', () => void say(nameOf(good)), pic(good.pic, 'row-pic'), h('span', {}, nameOf(good)), h('span', { class: 'have-count' }, `×${farm.goods[r.id] ?? 0}`));
      list.append(h('div', { class: `row recipe ${ready ? 'ready' : ''} ${locked ? 'locked' : ''}`.trim(), 'data-recipe': r.id, 'data-ready': String(ready) },
        name, pic('right-arrow', 'row-arrow flip'), wantRow(r.needs.map(([g, n]) => ({ good: g, count: n }))),
        locked ? h('span', { class: 'price locked' }, `${t('farmLevel')} ${r.level}`) : null, make));
    }
    panel('kitchen-panel', 'farmKitchen', t('farmKitchen'), list);
  }

  function storeRoom(): void {
    const grid = h('div', { class: 'card-grid goods' });
    for (const g of GOODS) {
      const n = farm.goods[g.id] ?? 0;
      if (n <= 0) continue;
      const card = button('good-card', () => void say(nameOf(g)), pic(g.pic), h('span', { class: 'good-count' }, String(n)));
      card.dataset.good = g.id;
      card.dataset.count = String(n);
      grid.append(card);
    }
    const empty = grid.children.length === 0;
    panel('store-panel', 'farmStore', empty ? [t('farmStore'), t('farmEmptyStore')] : t('farmStore'), empty ? h('p', { class: 'panel-empty' }, t('farmEmptyStore')) : grid);
    if (empty) void say(t('farmEmptyStore'), { after: true });
  }

  function jobClips(job: Job): string[] {
    if (job.type === 'island') return [t('farmJobIsland'), t(ISLANDS.find((i) => i.id === job.island)!.title)];
    return [t(job.type === 'stars' ? 'farmJobStars' : job.type === 'three' ? 'farmJobThree' : 'farmJobGames')];
  }

  function jobs(): void {
    const list = h('div', { class: 'rows' });
    for (const job of farm.jobs) {
      const done = job.done >= job.goal;
      const island = ISLANDS.find((i) => i.id === job.island);
      const what = job.type === 'island' ? pic(island!.pic, 'row-pic')
        : job.type === 'stars' ? pic('glowing-star', 'row-pic')
        : job.type === 'three' ? h('span', { class: 'three-stars row-pic' }, '★★★')
        : pic('puzzle-piece', 'row-pic');
      const claim = button(`round big ${done ? 'primary' : 'dim'} claim`, async () => {
        if (job.done < job.goal) return void say([...jobClips(job), t('farmJobNotYet')]);
        claimJob(farm, job.id, ctx, Math.random);
        await save();
        sfx('win');
        void say(t('farmJobDone'));
        jobs();
        bars();
        celebrate();
      }, icon('check'));
      claim.dataset.action = 'claim';
      claim.setAttribute('aria-label', 'OK');
      const text = job.type === 'island' ? `${t('farmJobIsland')} ${t(island!.title)}` : jobClips(job)[0];
      list.append(h('div', { class: `row job ${done ? 'ready' : ''}`.trim(), 'data-job': job.type, 'data-done': job.done, 'data-goal': job.goal },
        what, h('span', { class: 'job-text' }, h('span', {}, text), h('span', { class: 'job-bar' }, h('span', { class: 'job-fill', style: `width:${Math.round((100 * job.done) / job.goal)}%` })), h('span', { class: 'job-count' }, `${job.done}/${job.goal}`)),
        speaker(() => jobClips(job)), h('span', { class: 'reward' }, pic('droplet'), `+${job.water}`), claim));
    }
    const play = button('pill primary big', () => {
      close();
      go('/map');
    }, pic('right-arrow'), t('farmPlay'));
    play.dataset.action = 'play';
    panel('jobs-panel', 'farmJobs', t('farmJobsHint'), list, play);
    void say(t('farmJobsHint'), { after: true });
  }

  function album(): void {
    const lv = levelOf(farm.xp);
    const got = Object.keys(farm.owned).length;
    const head = h('div', { class: 'album-head' },
      h('span', { class: 'album-level' }, pic('glowing-star'), `${t('farmLevel')} ${lv.level}`),
      h('span', { class: 'xp-bar wide' }, h('span', { class: 'xp-fill', style: `width:${lv.need ? Math.round((100 * lv.into) / lv.need) : 100}%` })),
      h('span', { class: 'album-count', 'data-got': got, 'data-all': KINDS.length }, `${got} / ${KINDS.length}`));
    const grid = h('div', { class: 'album-grid' });
    for (const k of [...KINDS].sort((a, b) => a.level - b.level)) {
      const mine = Boolean(farm.owned[k.id]);
      const cell = button(`album-cell ${mine ? 'got' : 'not'}`, () => void say(mine ? nameOf(k) : [nameOf(k), t('farmLater')]), farmPic(k.pic), mine ? (count(farm, k.id) > 1 ? h('span', { class: 'cell-count' }, `×${count(farm, k.id)}`) : null) : h('span', { class: 'cell-level' }, String(k.level)));
      cell.dataset.kind = k.id;
      grid.append(cell);
    }
    const won = new Set(medalsWon(farm).map((m) => m.id));
    const medals = h('div', { class: 'medal-grid' });
    for (const m of MEDALS) {
      medals.append(h('span', { class: `medal ${won.has(m.id) ? 'won' : ''}`.trim(), 'data-medal': m.id, title: `${Math.min(statOf(farm, m.stat), m.goal)} / ${m.goal}` }, pic(m.pic), h('span', { class: 'medal-goal' }, String(m.goal))));
    }
    panel('album-panel', 'farmAlbum', t('farmAlbum'), head, h('div', { class: 'album-body' }, grid, h('h3', { class: 'medal-title' }, t('farmMedals')), medals));
  }

  // ----- what a tap does -----

  async function askLand(plot: number): Promise<void> {
    const next = nextPlot(farm);
    if (!next || mode.type !== 'play') return;
    if (farmLevel(farm) < next.level) return void say(t('farmLater'));
    if (coins() < next.price) return void say(t('farmNoStars'));
    const yes = button('round big primary', async () => {
      if (!buyPlot(farm, plot)) return;
      await spend(next.price);
      await save();
      close();
      draw();
      sfx('win');
      void say(t('farmNewLand'));
      celebrate();
    }, icon('check'));
    yes.dataset.action = 'buy-land';
    yes.setAttribute('aria-label', 'OK');
    panel('land-panel', 'farmTitle', t('farmBuyLand'), h('div', { class: 'panel-note' }, pic('world-map', 'note-pic'), h('p', {}, t('farmBuyLand')), h('span', { class: 'price' }, h('span', { class: 'star on' }, '★'), String(next.price))), yes);
    void say(t('farmBuyLand'));
  }

  async function onItem(item: Placed): Promise<void> {
    const k = kind(item.kind);
    if (mode.type === 'place') return void say(t('farmWhere'));
    if (mode.type === 'move') {
      mode = { type: 'move', picked: mode.picked === item.id ? undefined : item.id };
      sfx('tap');
      draw();
      return;
    }
    if (k.field || k.fruit) {
      const need = thirst(item);
      if (need < 0) return seeds(item);
      if (need === 0) {
        const gain = harvest(farm, item.id)!;
        await save();
        sfx('star');
        draw();
        gained(item.id, gain);
        bump(item.id, 'pop');
        celebrate();
        return;
      }
      const result = water(farm, item.id);
      if (result === 'dry') return noWater();
      await save();
      sfx('stroke');
      draw();
      float(item.id, pic('droplet'));
      bump(item.id, 'wet');
      if (thirst(item) === 0 && farm.stats.harvests < 2) void say(t('farmRipe'));
      return;
    }
    if (k.eats) {
      if (item.ready) {
        const gain = collect(farm, item.id)!;
        await save();
        sfx('star');
        draw();
        gained(item.id, gain);
        bump(item.id, 'hop');
        celebrate();
        return;
      }
      const result = feed(farm, item.id);
      if (!result.ok) {
        // hungry, and nothing to give: show and say what it eats
        sfx('oops');
        bump(item.id, 'hop');
        float(item.id, pic(GOOD.get(k.eats)!.pic), '?');
        void say([nameOf(k), t('farmHungry'), goodName(k.eats)]);
        return;
      }
      await save();
      sfx('right');
      draw();
      bump(item.id, 'hop');
      float(item.id, pic('red-heart'), result.pet ? `+${result.xp}` : '');
      if (result.pet) void say(t('farmYum'));
      celebrate();
      return;
    }
    if (k.hidden && k.single) return houseDialog();
    if (k.id === 'tractor') {
      const work = tractor(farm);
      if (work.harvested.length === 0 && work.watered.length === 0) {
        if (farm.items.some((i) => thirst(i) > 0)) return noWater();
        bump(item.id, 'hop');
        return void say([nameOf(k), t('noteTractor')]);
      }
      await save();
      sfx('win');
      draw();
      bump(item.id, 'drive');
      for (const { id, gain } of work.harvested) gained(id, gain);
      for (const id of work.watered) float(id, pic('droplet'));
      celebrate();
      return;
    }
    if (k.id === 'truck' && farmLevel(farm) >= ORDERS_LEVEL) return orders();
    if (k.id === 'oven') return kitchen();
    if (k.id === 'barn' || k.id === 'silo') return storeRoom();
    bump(item.id, 'hop');
    void say(k.note ? [nameOf(k), t(k.note)] : nameOf(k));
  }

  async function onSpot(x: number, y: number): Promise<void> {
    if (mode.type === 'move' && mode.picked !== undefined) {
      const id = mode.picked;
      if (!move(farm, id, x, y)) return;
      await save();
      mode = { type: 'move' };
      sfx('stroke');
      draw();
      bump(id, 'pop');
      return;
    }
    if (mode.type !== 'place') return;
    const k = mode.kind;
    let placed: Placed | null;
    if (mode.from === 'shed') {
      placed = unstore(farm, k.id, x, y);
    } else {
      const price = priceOf(farm, k);
      if (canBuy(farm, k, coins()) !== 'ok') {
        mode = { type: 'play' };
        draw();
        return;
      }
      placed = placeNew(farm, k, x, y);
      if (placed) await spend(price);
    }
    if (!placed) return;
    await save();
    sfx('star');
    // Small things for fun can be put down one after the other.
    const more = mode.from === 'shed' ? (farm.shed[k.id] ?? 0) > 0 : k.cat === 'fun' && k.price <= 4 && canBuy(farm, k, coins()) === 'ok';
    if (!more || !anySpot(k)) mode = { type: 'play' };
    draw();
    bump(placed.id, 'pop');
    celebrate();
  }

  async function putAway(id: number): Promise<void> {
    if (!store(farm, id)) return;
    await save();
    mode = { type: 'move' };
    sfx('stroke');
    draw();
  }

  // ----- start -----

  draw();
  requestAnimationFrame(() => size());
  if (!farm.welcomed) {
    farm.welcomed = true;
    void save();
    void say([t('farmWelcome'), t('farmTapField')], { after: true });
  }
  celebrate();

  hook().farm = () => ({
    mode: mode.type,
    near,
    tile: tileNow,
    placing: mode.type === 'place' ? mode.kind.id : null,
    water: farm.water,
    xp: farm.xp,
    level: farmLevel(farm),
    stars: coins(),
    plots: [...farm.plots],
    goods: { ...farm.goods },
    shed: { ...farm.shed },
    items: farm.items.map((i) => ({ ...i, thirst: thirst(i) })),
    orders: farm.orders.map((o) => ({ ...o, ready: canDeliver(farm, o) })),
    jobs: farm.jobs.map((j) => ({ ...j })),
    stats: { ...farm.stats },
    owned: Object.keys(farm.owned),
  });

  return {
    el,
    dispose() {
      disposed = true;
      watcher?.disconnect();
      close();
      delete hook().farm;
    },
  };
}
