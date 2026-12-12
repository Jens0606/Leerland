// The parent's test tools: free currency, materials and levels for the test
// profile, so that a parent can try buying things on the farm. They open only
// while the test profile is playing and the parent PIN has been entered.
import { refresh, parentIsUnlocked, state, unlockParent } from '../app';
import { saveProfile, type Profile } from '../db';
import { GOODS, MATS } from '../farm/catalogue';
import { type Farm } from '../farm/logic';
import { STUFF } from '../farm/mine-data';
import { loadFarm, saveFarm } from '../farm/store';
import { loadZoo, saveZoo } from '../zoo/state';
import type { Zoo } from '../zoo/types';
import { lang, ui, type UiKey } from '../i18n';
import {
  addDollars, unlockAllZoo, setDollars, addFarmXp, addPoints, addStars, addStock, addWater, farmLevelOf, giveALot, resetFarm, setFarmLevel, setPoints, setStars, setStock, setWater,
  stockItems, stockOf, isTest, type StockItem,
} from '../testmode';
import { POINT_KINDS, general, have, type PointKind } from '../wallet';
import { button, h } from './dom';
import { dialog } from './common';
import { askPin } from './pinpad';
import { hook } from '../hook';
import { PREVIEWS, type Preview } from '../zoo/preview';

const KIND_LABEL: Record<PointKind, UiKey> = { plant: 'testKindPlant', animal: 'testKindAnimal', building: 'testKindBuilding', decor: 'testKindDecor' };

const EVENT_LABEL: Record<Preview, UiKey> = {
  christmas: 'fbEvChristmas', easter: 'fbEvEaster', heritage: 'fbEvHeritage', newyear: 'fbEvNewyear', trip: 'fbEvTrip', bonus: 'fbEvBonus', baby: 'fbEvBaby', rescue: 'fbEvRescue', none: 'fbEvNone',
};

/** The button that opens the tools, or nothing when the player is not the test profile. */
export function testToolsButton(onClosed?: () => void | Promise<void>, getFarm?: () => Farm, getZoo?: () => Zoo): HTMLElement | null {
  if (!isTest(state.profile)) return null;
  const b = button('pill test-tools-btn', () => void openTestTools(onClosed, getFarm, getZoo), ui('testTools'));
  b.dataset.action = 'test-tools';
  return b;
}

export async function openTestTools(onClosed?: () => void | Promise<void>, getFarm?: () => Farm, getZoo?: () => Zoo): Promise<void> {
  const p = state.profile;
  if (!p || !isTest(p)) return;
  if (!parentIsUnlocked() && !(await askPin())) return;
  unlockParent();
  const farm = getFarm ? getFarm() : await loadFarm(p.id);
  const zoo = getZoo ? getZoo() : await loadZoo(p.id);
  let changed = false;

  const amount = h('input', { class: 'test-amount', type: 'number', inputmode: 'numeric', value: '100', min: '0', 'aria-label': ui('testAmount') }) as HTMLInputElement;
  const n = (): number => Math.max(0, Math.floor(Number(amount.value) || 0));
  const refreshers: Array<() => void> = [];

  const persist = async () => {
    changed = true;
    farm.seenLevel = farmLevelOf(farm);
    await Promise.all([saveProfile(p), saveFarm(p.id, farm), saveZoo(p.id, zoo)]);
    refreshers.forEach((f) => f());
  };

  /** One line: a name, what there is now, and Add / Set. */
  function line(key: string, label: Node | string, now: () => number, add: (k: number) => void, set: (k: number) => void, picker?: HTMLElement): HTMLElement {
    const value = h('span', { class: 'test-now' });
    const draw = () => { value.textContent = ui('testHave', { n: now() }); };
    refreshers.push(draw);
    draw();
    const addB = button('plain test-add', async () => { add(n()); await persist(); }, ui('testAdd'));
    const setB = button('plain test-set', async () => { set(n()); await persist(); }, ui('testSet'));
    addB.dataset.action = `add-${key}`;
    setB.dataset.action = `set-${key}`;
    const row = h('div', { class: 'test-row', 'data-row': key }, h('span', { class: 'test-label' }, label), picker ?? null, value, addB, setB);
    return row;
  }

  /** A list of things (materials, goods, mine items) behind one chooser. */
  function stockLine(key: string, label: string, items: Array<{ item: StockItem; name: string }>): HTMLElement {
    const sel = h('select', { class: 'test-pick', 'aria-label': label, 'data-pick': key }) as HTMLSelectElement;
    for (const { item, name } of items) sel.append(h('option', { value: item.id }, name));
    const cur = (): StockItem => items.find((x) => x.item.id === sel.value)!.item;
    const row = line(key, label, () => stockOf(farm, cur()), (k) => addStock(farm, cur(), k), (k) => setStock(farm, cur(), k), sel);
    sel.addEventListener('change', () => refreshers.forEach((f) => f()));
    return row;
  }

  const l = lang();
  const placed = stockItems();
  const named = (place: StockItem['place']) => placed.filter((i) => i.place === place).map((item) => {
    const src = place === 'mat' ? MATS.find((m) => m.id === item.id)! : place === 'good' ? GOODS.find((g) => g.id === item.id)! : STUFF.find((s) => s.id === item.id)!;
    return { item, name: src.name[l] };
  });

  const body = h('div', { class: 'test-body' },
    h('div', { class: 'test-amount-row' }, h('label', {}, ui('testAmount')), amount),
    h('section', {}, h('h3', {}, ui('testGeneralStars')),
      line('stars', ui('testGeneralStars'), () => general(p), (k) => addStars(p, k), (k) => setStars(p, k))),
    h('section', {}, line('dollars', ui('testZooDollars'), () => zoo.dollars, (k) => addDollars(p, zoo, k), (k) => setDollars(p, zoo, k)),
      (() => { const b = button('pill test-unlock', async () => { if (unlockAllZoo(p, zoo)) await persist(); }, ui('testZooUnlock')); b.dataset.action = 'unlock-zoo'; return b; })()),
    h('section', { class: 'test-events' }, h('h3', {}, ui('testZooEvents')), h('div', { class: 'test-event-row' }, ...PREVIEWS.map((id) => {
      const b = button('pill act test-event', () => {
        const api = hook().zooApi as { preview?: (w: Preview) => unknown } | undefined;
        if (api?.preview) { api.preview(id); void close(); }
      }, ui(EVENT_LABEL[id]));
      b.dataset.action = `try-event-${id}`;
      return b;
    }))),
    h('section', {}, ...POINT_KINDS.map((kind) => line(`pts-${kind}`, ui(KIND_LABEL[kind]), () => have(p, kind), (k) => addPoints(p, kind, k), (k) => setPoints(p, kind, k)))),
    h('section', {},
      line('water', ui('testWater'), () => farm.water, (k) => addWater(farm, k), (k) => setWater(farm, k)),
      line('level', ui('testFarmLevel'), () => farmLevelOf(farm), (k) => setFarmLevel(farm, farmLevelOf(farm) + k), (k) => setFarmLevel(farm, k)),
      line('xp', ui('testFarmXp'), () => farm.xp, (k) => addFarmXp(farm, k), (k) => { farm.xp = k; })),
    h('section', {},
      stockLine('mat', ui('testMaterials'), named('mat')),
      stockLine('good', ui('testGoods'), named('good')),
      stockLine('mine', ui('testMine'), named('mine'))),
  );

  const dlg = dialog('test-dialog');
  const close = async () => {
    dlg.close();
    if (changed) {
      await (onClosed ? onClosed() : Promise.resolve());
      if (!onClosed) await refresh();
    }
  };
  const lot = button('primary test-lot', async () => {
    giveALot(p, farm);
    addDollars(p, zoo, 10000);
    unlockAllZoo(p, zoo);
    await persist();
  }, ui('testGiveLot'));
  lot.dataset.action = 'give-lot';
  const reset = button('plain danger test-reset', () => {
    const ask = dialog('confirm-dialog', h('p', {}, ui('testResetAsk')), h('div', { class: 'dialog-actions' },
      button('plain', () => ask.close(), ui('cancel')),
      button('danger', async () => {
        ask.close();
        for (const k of Object.keys(farm)) delete (farm as unknown as Record<string, unknown>)[k];
        Object.assign(farm, resetFarm());
        await persist();
      }, ui('removeYes'))));
  }, ui('testResetFarm'));
  reset.dataset.action = 'reset-farm';
  const done = button('plain test-close', () => void close(), ui('testToolsClose'));
  done.dataset.action = 'close-tools';
  dlg.el.firstElementChild!.append(
    h('h2', {}, ui('testToolsTitle')),
    body,
    h('div', { class: 'dialog-actions test-actions' }, lot, reset, done),
  );
}

export type { Profile };
