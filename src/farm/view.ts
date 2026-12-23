// "My Farm": the screen. The child's own land, seen from an angle, built up
// with the stars from the learning games and the wood and stone that the
// workers bring in. A canvas shows the farm; things are tapped, held and put
// down; panels open for the shop, the workers, the store and the rest.
import { go, refresh, state, type Screen } from '../app';
import { testToolsButton } from '../ui/testtools';
import { saveProfile } from '../db';
import { hook } from '../hook';
import { lang, t, ui, type SayKey } from '../i18n';
import { ISLANDS } from '../games/registry';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic, svg } from '../ui/dom';
import { KIND_PIC, POINT_KINDS, general, have, pay, power, totalHave, type PointKind } from '../wallet';
import { dialog, speaker, topBar, type Dialog } from '../ui/common';
import { art } from './art';
import {
  CATEGORIES, CROPS, GROWING_PIC, UPGRADE_PIC, upgradePrice, GOOD, GOODS, KIND, KINDS, MAT, MATS, MEDALS, ORDERS_LEVEL, PLOT, RECIPES, WORKER, WORKER_TYPES, WORKS,
  kind, workerPrice, type Category, type Cost, type Job2, type Kind, type Mat,
} from './catalogue';
import { clampZoom, fit, fromScreen, pan, tileAt, toScreen, zoomAt, type Cam } from './iso';
import { hit as chop, key, nodeAt, plotOf, wildKind } from './land';
import {
  addMat, buildPen, buyPlot, canBuy, canCook, canDeliver, canHire, canStore, claimJob, collect, cook, count, craft, deliver, farmLevel, feed, fillJobs,
  fillOrders, fits, harvest, has, hire, house, itemAt, lacking, levelOf, matCount, medalsWon, move, news, nextHouse, penCost, placeNew, plant, plotCost, plotsForSale,
  canUpgrade, groupCorner, growing, movable, moveGroup, wholePen, minutesLeft, priceOf, shopList, statOf, store, storeRoom, thirst, tractor, unlockedAt, unstore, upgrade, upgradeHouse, water, type Farm, type Gain, type Job, type Placed,
} from './logic';
import { penAt, planRing, pensOf, roomOf, type Pen } from './pens';
import { canMove, fenceAround, needsOf, penOf, readyPenOffer, sourceOf, tilesFor, whyNot, worstOf, type Need, type ReadyOffer, type WhyNot } from './needs';
import { pick, render, type Fx, type Hit, type Mover, type SceneState, type Sel } from './scene';
import { loadFarm, playContext, saveFarm } from './store';
import { catchUp, newRun, stepWorker, wander, STROKE, type Run } from './workers';
import { whenPictureLoads } from './paint';
import { MINE_LEVEL } from './mine';
import { BUILDING_MAX, buildingLevel, extraOf, isUpgradable, rainAt, roomAt } from './blevels';
import { canUpgradeBuilding, nextBuildingLevel, upgradeBuilding } from './upgrade-building';
import { pinsFor, tappable, visiblePins, type Pin } from './pins';
import { currentStep, showSteps, stepTarget, stepsOf } from './firststeps';
import { fly, flights } from './fly';
import { brush, canPet, noteHand } from './care';
import { checkTasks, dayNumber, DAY_BONUS, ensureDaily, taskRows, type Reward } from './daily';
import './farm-polish.css';

type Mode =
  | { type: 'play' }
  | { type: 'place'; kind: Kind; from: 'shop' | 'shed' | 'move'; id?: number }
  | { type: 'multi'; step: 'pick' | 'drop' }
  | { type: 'pen'; a?: { x: number; y: number }; b?: { x: number; y: number } };

/** The four areas of the dock: what builds, what works, what is kept, and the album. */
type Tab = 'build' | 'work' | 'things' | 'album';
const TABS: Array<{ id: Tab; pic: string; name: () => string }> = [
  { id: 'build', pic: 'hammer-and-wrench', name: () => ui('farmTabBuild') },
  { id: 'work', pic: 'construction-worker', name: () => ui('farmTabWork') },
  { id: 'things', pic: 'basket', name: () => ui('farmTabThings') },
  { id: 'album', pic: 'open-book', name: () => t('farmAlbum') },
];

const CAT_TITLE: Record<Category, SayKey> = { plants: 'catPlants', animals: 'catAnimals', buildings: 'catBuildings', fun: 'catFun' };
const CAT_PIC: Record<Category, string> = { plants: 'seedling', animals: 'chicken', buildings: 'hut', fun: 'balloon' };

/** A picture of the picture set, or one of the farm's own drawings. */
export function farmPic(name: string, cls = ''): Element {
  return name.startsWith('art:') ? art(name.slice(4), cls) : pic(name, cls);
}

const nameOf = (x: { name: Record<'af' | 'en', string> }) => x.name[lang()];
/** A name as a label starts with a capital (the voice says it as it is). */
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const goodName = (id: string) => nameOf(GOOD.get(id)!);

export async function farmScreen(): Promise<Screen> {
  const p = state.profile!;
  const farm: Farm = await loadFarm(p.id);
  const ctx = playContext(p.age);
  // the day is the real local date (a test may choose another one)
  let dayOverride: number | null = null;
  const testDay = (): number | null => {
    try {
      const n = Number(localStorage.getItem('leerland-day'));
      return Number.isInteger(n) && n > 20000101 ? n : null;
    } catch {
      return null;
    }
  };
  const today = (): number => dayOverride ?? testDay() ?? dayNumber(new Date());
  fillJobs(farm, ctx, Math.random, today());
  ensureDaily(farm, today());
  fillOrders(farm, Math.random);
  let mode: Mode = { type: 'play' };
  /** the area of the dock whose row of tools is open, and the tool each area used last */
  let drawerTab: Tab | null = null;
  /** the row that was on the screen the last time the dock was drawn (the row only slides out when it is new) */
  let drawerShown: Tab | null = null;
  /** what the dock showed the last time it was built (it is built again only when this changes) */
  let dockWas = '';
  const lastTool: Partial<Record<Tab, string>> = {};
  let open: Dialog | null = null;
  let disposed = false;
  let dirty = false;
  /** the child has tapped a place for the held thing (or the group): the hint then says what comes next */
  let touched = false;
  /** the last move, so that it can be undone with one tap (everything moves back by the same distance) */
  let lastMove: { ids: number[]; dx: number; dy: number; at: number } | null = null;
  /** a thing held down and dragged about (a long press picks it up) */
  let drag: { id: number; pointerId: number } | null = null;
  /** an animal that was petted by a hold: moving the finger on carries it */
  let armed: Placed | null = null;
  /** (for the tests) what happened to the finger while something was dragged */
  const dragLog: string[] = [];
  const logDrag = (what: string) => {
    if (dragLog.length < 40) dragLog.push(what);
  };

  /** what a child can pay for something of a kind: its points and the general stars */
  const coins = (kind: PointKind = 'building') => power(p, kind);
  const kindOf = (k: Kind): PointKind => (k.cat === 'plants' ? 'plant' : k.cat === 'animals' ? 'animal' : k.cat === 'fun' ? 'decor' : 'building');
  const save = async () => {
    farm.seen = Date.now();
    dirty = false;
    await saveFarm(p.id, farm);
  };
  const spend = async (stars: number, kind: PointKind = 'building') => {
    pay(p, kind, stars);
    await saveProfile(p);
  };
  const close = () => {
    open?.close();
    open = null;
    syncCare();
    setTimeout(pumpToasts, 250);
  };

  // ----- what happened while the farm was closed -----

  const away = farm.seen > 0 ? catchUp(farm, (Date.now() - farm.seen) / 1000, Date.now()) : { wood: 0, stone: 0, clay: 0 };
  const awayTotal = away.wood + away.stone + away.clay;

  // ----- the frame -----

  const levelChip = button('pill farm-chip level-chip', () => album());
  const waterChip = button('pill farm-chip water-chip', () => jobs());
  const starChip = h('span', { class: 'farm-stars' });
  // the store chip: the four kinds of points and the materials are folded into it, and open under the bar on a tap
  const stashChip = button('pill farm-chip stash-chip', () => toggleStash());
  stashChip.dataset.action = 'stash';
  stashChip.setAttribute('aria-label', ui('farmStashOpen'));
  stashChip.setAttribute('aria-expanded', 'false');
  const stash = h('div', { class: 'farm-stash', hidden: true });
  const mats = h('div', { class: 'farm-mats' });
  let stashOpen = false;
  function toggleStash(force?: boolean): void {
    const want = force ?? !stashOpen;
    if (want === stashOpen) return;
    stashOpen = want;
    if (stashOpen) {
      // one thing over the farm at a time: a card that is open closes, and a note that is showing steps aside until the pocket folds
      if (open) {
        open.close();
        open = null;
        syncCare();
      }
    }
    toasts.hidden = stashOpen;
    // (the pocket hangs from the bottom of the bar, whatever height the bar has on this screen)
    if (stashOpen) stash.style.top = `${Math.max(0, (el.querySelector('.topbar') as HTMLElement | null)?.offsetHeight ?? 0) - 6}px`;
    stash.hidden = !stashOpen;
    stashChip.classList.toggle('on', stashOpen);
    stashChip.setAttribute('aria-expanded', String(stashOpen));
    if (stashOpen) sfx('tap');
    else setTimeout(pumpToasts, 250);
  }
  // (a tap anywhere else folds the pocket again)
  document.addEventListener('pointerdown', (e) => {
    if (stashOpen && !stash.contains(e.target as Node) && !stashChip.contains(e.target as Node)) toggleStash(false);
  }, true);
  const canvas = h('canvas', { class: 'farm-canvas', 'aria-label': t('farmTitle') });
  const pinsLayer = h('div', { class: 'farm-pins' });
  const flyLayer = h('div', { class: 'farm-fly-layer' });
  const steps = h('div', { class: 'farm-steps', hidden: true });
  const care = h('div', { class: 'farm-care', hidden: true });
  const stage = h('div', { class: 'farm-stage' }, canvas, pinsLayer, steps, care);
  const actions = h('div', { class: 'farm-actions', hidden: true });
  const modeBar = h('div', { class: 'farm-modebar', hidden: true });
  const tools = h('nav', { class: 'farm-tools' });
  const toasts = h('div', { class: 'farm-toasts' });
  const zoomIn = button('round farm-zoom plus', () => zoomBy(1.3), '+');
  const zoomOut = button('round farm-zoom minus', () => zoomBy(1 / 1.3), '−');
  zoomIn.dataset.action = 'zoom-in';
  zoomOut.dataset.action = 'zoom-out';
  zoomIn.setAttribute('aria-label', 'Zoom in');
  zoomOut.setAttribute('aria-label', 'Zoom out');
  // a third button brings the whole farm back into view (a child who has dragged the picture away is never lost)
  const zoomFit = button('round farm-zoom fit', () => fitAll(), icon('fit'));
  zoomFit.dataset.action = 'zoom-fit';
  zoomFit.setAttribute('aria-label', ui('farmFitAll'));
  zoomFit.title = ui('farmFitAll');
  stage.append(h('div', { class: 'farm-zooms' }, zoomIn, zoomOut, zoomFit), actions);
  // (the parent's test tools: only for the test profile, floating on the picture so that the top bar stays as it is)
  const testBtn = testToolsButton(() => refresh(), () => farm);
  if (testBtn) {
    testBtn.classList.add('test-float');
    stage.append(testBtn);
  }
  const el = h('main', { class: 'screen farm' },
    topBar({ title: t('farmTitle'), say: t('farmTitle'), right: [levelChip, waterChip, starChip, stashChip] }),
    stash, stage, modeBar, tools, toasts, flyLayer,
  );

  // ----- the picture -----

  const g = canvas.getContext('2d')!;
  const size = { w: 800, h: 500 };
  let dpr = 1;
  const home = farm.items.find((i) => KIND.get(i.kind)?.hidden && KIND.get(i.kind)?.single);
  let cam: Cam = { x: 0, y: 150, zoom: 1 };
  let placed = false;
  const scene: SceneState = {
    farm,
    t: 0,
    now: Date.now(),
    cam,
    size,
    movers: new Map<number, Mover>(),
    runs: new Map<number, Run>(),
    bump: new Map<string, number>(),
    selected: null,
    ghost: null,
    group: null,
    valid: null,
    pen: null,
    fx: [],
    stars: 0,
    landPrice: 0,
    gateOpen: new Set<number>(),
  };

  const resize = () => {
    const r = stage.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    size.w = r.width;
    size.h = r.height;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    canvas.style.width = `${r.width}px`;
    canvas.style.height = `${r.height}px`;
    if (!placed) {
      placed = true;
      const c = fit(size, 0, 0, PLOT, PLOT, 0.92);
      cam = { ...c, zoom: Math.min(1.25, Math.max(0.75, c.zoom)) };
      void home;
    }
  };
  const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  watcher?.observe(stage);

  function zoomBy(f: number): void {
    cam = zoomAt(cam, size, size.w / 2, size.h / 2, f);
    sfx('tap');
  }

  /** Looks at all the land of the farm at once. */
  function fitAll(): void {
    const xs = farm.plots.map((q) => Number(q.split(',')[0]));
    const ys = farm.plots.map((q) => Number(q.split(',')[1]));
    const c = fit(size, Math.min(...xs) * PLOT, Math.min(...ys) * PLOT, (Math.max(...xs) + 1) * PLOT, (Math.max(...ys) + 1) * PLOT, 0.92);
    cam = { ...c, zoom: Math.min(1.25, c.zoom) };
    sfx('tap');
  }

  // ----- signs over what wants something (real buttons on top of the picture) -----

  const pinEls = new Map<string, HTMLButtonElement>();
  let pinSig = '';
  let pinAt = 0;

  /** Where, on the page, the sign of something stands (the animal's own walking spot when it walks). */
  function itemScreen(item: Placed, up = 0): { x: number; y: number } {
    const k = kind(item.kind);
    const m = scene.movers.get(item.id);
    const s = toScreen(cam, size, (m && (k.size || k.eats) ? m.x : item.x) + k.w / 2, (m && (k.size || k.eats) ? m.y : item.y) + k.h / 2);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + s.x, y: r.top + s.y - up * cam.zoom };
  }

  function pinButton(p: Pin): HTMLButtonElement {
    const live = tappable(p);
    const b = h('button', { class: `farm-pin pin-${p.kind}`, type: 'button', 'data-pin': p.kind, 'data-item': p.id, tabindex: live ? 0 : -1, 'aria-hidden': live ? null : 'true' },
      h('span', { class: 'pin-in' }, pic(p.pic), p.text ? h('b', { class: 'pin-text' }, p.text) : null));
    if (live) {
      // A finger that goes down on a sign is a finger on the picture: it may be the start of a pinch or a drag, so the picture is told
      // (and keeps the finger); if it lifts without moving, the picture calls pinTap for the sign under it.
      b.addEventListener('pointerdown', (e) => {
        // (food on a sign can also be dragged to an animal: the picture sees the finger move and takes the food along)
        if (p.kind === 'hungry') pendingFood = { pointerId: e.pointerId, good: kind(farm.items.find((i) => i.id === p.id)?.kind ?? 'chicken').eats ?? 'corn' };
        canvas.dispatchEvent(new PointerEvent('pointerdown', { pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, clientX: e.clientX, clientY: e.clientY, bubbles: true }));
      });
      // (a key press on a sign, for those who use one)
      b.addEventListener('click', (e) => {
        if (e.detail === 0) pinTap(p.id);
      });
    }
    return b;
  }

  function pinTap(id: number): void {
    const item = farm.items.find((i) => i.id === id);
    if (!item || mode.type !== 'play') return;
    sfx('tap');
    scene.selected = { type: 'item', id: item.id } satisfies Sel;
    showActions();
    void onItem(item);
  }

  /** The sign (if any) under a page position (what the browser itself finds there, as a sign's badge pokes out of its box). */
  function pinUnder(x: number, y: number): number | null {
    if (pinsLayer.hidden) return null;
    const under = document.elementFromPoint(x, y);
    let best: { id: number; d: number } | null = null;
    for (const p of pinList) {
      const el2 = pinEls.get(p.key);
      if (!el2 || !tappable(p) || el2.style.display === 'none') continue;
      if (under && el2.contains(under)) return p.id;
      const r = el2.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
      if (!best || d < best.d) best = { id: p.id, d };
    }
    return best?.id ?? null;
  }

  /** Puts the signs where they belong: made when something starts to want, moved with the picture, taken away when it is done. */
  function syncPins(): void {
    const show = mode.type === 'play' && !open;
    pinsLayer.hidden = !show;
    if (!show) return;
    const t0 = performance.now();
    if (t0 - pinAt > 150) {
      pinAt = t0;
      const want = visiblePins(pinsFor(farm), cam.zoom);
      const sig = want.map((p) => `${p.key}${p.text ?? ''}`).join('|');
      if (sig !== pinSig) {
        pinSig = sig;
        const keep = new Set(want.map((p) => p.key));
        for (const [k, el2] of pinEls) {
          if (!keep.has(k)) {
            el2.remove();
            pinEls.delete(k);
          }
        }
        for (const p of want) {
          let el2 = pinEls.get(p.key);
          if (!el2) {
            el2 = pinButton(p);
            pinEls.set(p.key, el2);
            pinsLayer.append(el2);
          } else {
            const txt = el2.querySelector('.pin-text');
            if (txt && p.text) txt.textContent = p.text;
          }
        }
        pinList = want;
        // the step to do now pulses
        markStep();
      }
    }
    const r = canvas.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    for (const p of pinList) {
      const el2 = pinEls.get(p.key);
      const item = farm.items.find((i) => i.id === p.id);
      if (!el2 || !item) continue;
      const at = itemScreen(item, p.up);
      const x = at.x - sr.left;
      const y = at.y - sr.top;
      // a sign above or beyond the edge of the picture is not shown (it comes back when the picture is moved)
      const inside = x >= -4 && y >= 58 && x <= r.width + 4 && y <= r.height - 4;
      el2.style.display = inside ? '' : 'none';
      // next to the edge the sign leans in, so that it is whole
      const px = Math.min(r.width - 26, Math.max(26, x));
      el2.style.transform = `translate(${Math.round(px)}px, ${Math.round(y)}px)`;
    }
  }
  let pinList: Pin[] = [];

  // ----- the first steps, in pictures -----

  function markStep(): void {
    const cur = showSteps(farm, farmLevel(farm)) ? currentStep(farm) : null;
    const target = cur ? stepTarget(farm, cur.id) : null;
    for (const [k2, el2] of pinEls) {
      const p = pinList.find((q) => q.key === k2);
      el2.classList.toggle('pin-next', Boolean(p && target !== null && p.id === target && tappable(p)));
    }
  }

  function stepsBar(): void {
    const on = showSteps(farm, farmLevel(farm)) && mode.type === 'play';
    steps.hidden = !on;
    if (!on) return void steps.replaceChildren();
    const cur = currentStep(farm);
    steps.replaceChildren(...stepsOf(farm).map((st, n) => {
      const b = button(`farm-step ${st.done ? 'done' : st.id === cur?.id ? 'now' : ''}`.trim(), () => {
        const target = stepTarget(farm, st.id);
        const item = farm.items.find((i) => i.id === target);
        if (item) lookAt(item);
      }, pic(st.pic), st.done ? icon('check', 'step-check') : h('span', { class: 'step-n' }, String(n + 1)));
      b.dataset.step = st.id;
      b.dataset.done = String(st.done);
      b.setAttribute('aria-label', st.id);
      return b;
    }));
    markStep();
  }

  /** Moves the picture so that something is in the middle. */
  function lookAt(item: Placed): void {
    const k = kind(item.kind);
    const c = toScreen({ x: 0, y: 0, zoom: 1 }, { w: 0, h: 0 }, item.x + k.w / 2, item.y + k.h / 2);
    cam = { x: c.x, y: c.y - 30, zoom: Math.max(cam.zoom, 0.9) };
    sfx('tap');
  }

  /** Things picked up fly to where they are kept (and the points to the level). */
  function flyGain(item: Placed, gain: Gain): void {
    const from = itemScreen(item, 30);
    const n = Math.min(gain.count, 4);
    for (let i = 0; i < n; i++) fly(flyLayer, GOOD.get(gain.good)!.pic, { x: from.x + (i - (n - 1) / 2) * 14, y: from.y }, stashChip, i * 90, i === 0 && gain.count > 1 ? `×${gain.count}` : undefined);
    if (gain.xp > 0) fly(flyLayer, 'glowing-star', from, levelChip, 160);
  }


  // ----- the three tasks of the day -----

  const rewardChips = (r: Reward): HTMLElement => {
    const row = h('span', { class: 'reward daily-reward' });
    if (r.water) row.append(h('span', { class: 'mat-cost' }, pic('droplet'), `+${r.water}`));
    if (r.mat) row.append(h('span', { class: 'mat-cost' }, farmPic(MAT.get(r.mat[0])!.pic), `+${r.mat[1]}`));
    return row;
  };

  /** Pays what the child has finished (once each) and says so; also starts a new day when the date has changed while the farm was open. */
  function tasksTick(): void {
    if (ensureDaily(farm, today())) dirty = true;
    const r = checkTasks(farm);
    if (!r.tasks.length && !r.bonus) return;
    dirty = true;
    sfx('win');
    for (const task of r.tasks) toast('task', icon('check', 'step-check'), pic(task.pic, 'toast-pic'), h('span', {}, task[lang()]), rewardChips(task.reward));
    if (r.bonus) toast('task bonus', pic('sparkles', 'toast-pic'), h('span', {}, ui('farmDailyAll')), rewardChips(DAY_BONUS));
    void save();
  }

  function dailyBody(compact = false): HTMLElement {
    const wrap = h('div', { class: 'daily-rows' });
    const rows = taskRows(farm);
    for (const r of rows) {
      wrap.append(h('div', { class: `daily-row ${r.done ? 'done' : ''}`.trim(), 'data-task': r.task.id, 'data-have': r.have, 'data-need': r.need, 'data-paid': String(r.paid) },
        pic(r.task.pic, 'row-pic'),
        h('span', { class: 'daily-text' }, h('span', {}, r.task[lang()]),
          h('span', { class: 'job-bar' }, h('span', { class: 'job-fill', style: `width:${Math.round((100 * r.have) / r.need)}%` })),
          h('span', { class: 'job-count' }, `${r.have}/${r.need}`)),
        rewardChips(r.task.reward),
        r.done ? icon('check', 'daily-tick') : h('span', { class: 'daily-tick-gap' })));
    }
    const all = rows.length === 3 && rows.every((r) => r.paid);
    if (compact) return wrap;
    wrap.append(h('div', { class: `daily-row daily-bonus ${all ? 'done' : ''}`.trim(), 'data-bonus': String(all) }, pic('sparkles', 'row-pic'), h('span', { class: 'daily-text' }, h('span', {}, ui('farmDailyAll'))), rewardChips(DAY_BONUS), all ? icon('check', 'daily-tick') : h('span', { class: 'daily-tick-gap' })));
    return wrap;
  }

  function dailyPanel(): void {
    const p2 = panelText('daily-panel', ui('farmDailyTitle'), null, h('p', { class: 'panel-note daily-hint' }, ui('farmDailyHint')), dailyBody());
    p2.el.dataset.panel = 'daily';
  }

  /** On opening (once a day) a small card says what the three tasks are; it does not stop the play and goes away by itself. */
  function dailyToast(): void {
    if (!farm.daily || farm.daily.seen === today()) return;
    farm.daily.seen = today();
    dirty = true;
    // (it only shows, and does not take taps: the picture below stays free; the "today" button opens the full card)
    const box = h('div', { class: 'daily-toast', 'data-toast': 'daily' }, h('strong', {}, ui('farmDailyTitle')), dailyBody(true));
    dailyBox = box;
    queueToast(box, 7000);
  }

  // ----- hands-on care: the watering can, the brush, food from a sign, a hold to pet -----

  type CareTool = 'can' | 'brush' | 'food';
  interface CareDrag {
    tool: CareTool;
    pointerId: number;
    /** where the finger went down: the tray (a tool dragged out of it) or the picture (a tool that is held, or food from a sign) */
    source: 'token' | 'canvas';
    ghost: HTMLElement;
    lastX: number;
    lastY: number;
    /** how far the brush has gone over each animal, how often it turned (a rub goes to and fro; passing over is not a rub), the way it went last */
    rub: Map<number, { dist: number; turns: number; dir: number; spark: number }>;
    done: Set<number>;
  }
  let held: 'can' | 'brush' | null = null;
  let careDrag: CareDrag | null = null;
  let pendingFood: { pointerId: number; good: string } | null = null;
  let holdTimer = 0;
  let holdFired = false;
  let dailyBox: HTMLElement | null = null;
  /** (for the tests) how many times an animal was petted */
  let petted = 0;

  /** The tools, drawn with a few shapes. */
  function careArt(tool: CareTool, good?: string): Element {
    if (tool === 'food') return pic(GOOD.get(good ?? 'corn')?.pic ?? 'carrot', 'care-food');
    const s = svg('svg', { viewBox: '0 0 64 64', class: `care-art ${tool}`, 'aria-hidden': 'true' });
    if (tool === 'can') {
      s.append(
        svg('path', { d: 'M46 36 L58 18 L62 21 L51 41 Z', fill: '#4aa3e8', stroke: '#1c5d99', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
        svg('ellipse', { cx: 59, cy: 17, rx: 5, ry: 3.5, fill: '#7ad0ff', stroke: '#1c5d99', 'stroke-width': 2.5, transform: 'rotate(-40 59 17)' }),
        svg('path', { d: 'M14 28 C2 28 2 46 15 44', fill: 'none', stroke: '#1c5d99', 'stroke-width': 4.5, 'stroke-linecap': 'round' }),
        svg('rect', { x: 12, y: 24, width: 36, height: 32, rx: 8, fill: '#5db4f2', stroke: '#1c5d99', 'stroke-width': 3 }),
        svg('rect', { x: 16, y: 30, width: 8, height: 18, rx: 4, fill: '#ffffff', opacity: 0.45 }),
        svg('rect', { x: 12, y: 36, width: 36, height: 5, fill: '#2f8fd8', opacity: 0.55 }),
      );
    } else {
      s.append(
        svg('g', { transform: 'rotate(-35 32 32)' },
          svg('rect', { x: 25, y: 4, width: 14, height: 34, rx: 7, fill: '#c88a45', stroke: '#5b3416', 'stroke-width': 3 }),
          svg('rect', { x: 22, y: 36, width: 20, height: 8, rx: 3, fill: '#e4503f', stroke: '#8a1f14', 'stroke-width': 3 }),
          svg('rect', { x: 23, y: 43, width: 18, height: 16, rx: 3, fill: '#ffd44d', stroke: '#b98a00', 'stroke-width': 3 }),
          svg('path', { d: 'M28 46 V57 M32 46 V57 M36 46 V57', stroke: '#b98a00', 'stroke-width': 2, 'stroke-linecap': 'round' })),
      );
    }
    return s;
  }

  function careToken(tool: 'can' | 'brush'): HTMLButtonElement {
    const b = h('button', { class: `care-tool ${tool}`, type: 'button', 'data-care': tool, 'aria-label': tool === 'can' ? ui('farmCareCan') : ui('farmCareBrush'), title: tool === 'can' ? ui('farmCareCan') : ui('farmCareBrush') }, careArt(tool));
    let from: { x: number; y: number; id: number } | null = null;
    b.addEventListener('pointerdown', (e) => {
      if (mode.type !== 'play' || careDrag) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      from = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    b.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from.id) return;
      if (!careDrag && Math.hypot(e.clientX - from.x, e.clientY - from.y) >= 9) {
        held = null;
        startCare(tool, e.pointerId, e.clientX, e.clientY, 'token');
        syncCare();
      } else if (careDrag && careDrag.pointerId === e.pointerId && careDrag.source === 'token') careMove(e.clientX, e.clientY);
    });
    const up = (e: PointerEvent, cancel: boolean) => {
      if (!from || e.pointerId !== from.id) return;
      from = null;
      if (careDrag && careDrag.pointerId === e.pointerId && careDrag.source === 'token') return endCare(e.clientX, e.clientY, cancel);
      if (cancel) return;
      // a tap picks the tool up (or puts it down): the finger then works with it on the picture
      held = held === tool ? null : tool;
      sfx('tap');
      syncCare();
    };
    b.addEventListener('pointerup', (e) => up(e, false));
    b.addEventListener('pointercancel', (e) => up(e, true));
    b.addEventListener('click', (e) => {
      // (a key press on the tool, for those who use one)
      if (e.detail !== 0) return;
      held = held === tool ? null : tool;
      sfx('tap');
      syncCare();
    });
    return b;
  }
  const careTokens = { can: careToken('can'), brush: careToken('brush') };

  /** The tray shows the tools that have something to work on, only while playing. */
  function syncCare(): void {
    const plants = farm.items.some((i) => KIND.get(i.kind)?.field || KIND.get(i.kind)?.fruit);
    const pets = farm.items.some((i) => KIND.get(i.kind)?.eats);
    const show = mode.type === 'play' && !open;
    if (held === 'can' && !plants) held = null;
    if (held === 'brush' && !pets) held = null;
    care.hidden = !show || (!plants && !pets);
    const want = [plants ? careTokens.can : null, pets ? careTokens.brush : null].filter(Boolean) as HTMLElement[];
    if (want.length !== care.children.length || want.some((w, n) => care.children[n] !== w)) care.replaceChildren(...want);
    for (const [name, b] of Object.entries(careTokens)) b.classList.toggle('on', held === name);
    care.dataset.held = held ?? '';
    stage.classList.toggle('care-held', held !== null);
  }

  /** The animal or plant on the picture under a page position, if any. */
  function careTarget(x: number, y: number): Placed | undefined {
    const r = canvas.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return undefined;
    const hitAt = pick(scene, x - r.left, y - r.top);
    return hitAt.type === 'item' ? farm.items.find((i) => i.id === hitAt.id) : undefined;
  }

  function startCare(tool: CareTool, pointerId: number, x: number, y: number, source: 'token' | 'canvas', good?: string): void {
    endCare(x, y, true);
    const ghost = h('div', { class: `care-ghost ${tool}` }, careArt(tool, good), tool === 'can' ? h('span', { class: 'care-drops' }, h('i'), h('i'), h('i'), h('i')) : null);
    ghost.style.left = `${x}px`;
    ghost.style.top = `${y}px`;
    flyLayer.append(ghost);
    careDrag = { tool, pointerId, source, ghost, lastX: x, lastY: y, rub: new Map(), done: new Set() };
    sfx('tap');
    careMove(x, y);
  }

  function careMove(x: number, y: number): void {
    const cd = careDrag;
    if (!cd) return;
    cd.ghost.style.left = `${x}px`;
    cd.ghost.style.top = `${y}px`;
    const mx = x - cd.lastX;
    const dist = Math.hypot(mx, y - cd.lastY);
    cd.lastX = x;
    cd.lastY = y;
    const item = careTarget(x, y);
    const k = item && kind(item.kind);
    if (cd.tool === 'can') {
      const thirsty = Boolean(item && thirst(item) > 0 && !growing(item));
      cd.ghost.classList.toggle('pouring', thirsty);
      if (!item || thirst(item) <= 0 || cd.done.has(item.id)) return;
      cd.done.add(item.id);
      if (growing(item)) {
        sfx('oops');
        pop(item.id);
        floatItem(item, minutesLeft(growing(item)), GROWING_PIC);
        return;
      }
      const result = water(farm, item.id);
      if (result === 'dry') {
        endCare(x, y, true);
        return noWater();
      }
      if (result !== 'ok') return;
      noteHand(farm, 'watered');
      dirty = true;
      sfx('stroke');
      for (let n = 0; n < 3; n++) floatAt(item.x + 0.3 + n * 0.5, item.y + 0.4 + (n % 2) * 0.5, undefined, 'droplet');
      pop(item.id);
      bars();
    } else if (cd.tool === 'brush') {
      if (!item || !k?.eats) return;
      const rub = cd.rub.get(item.id) ?? { dist: 0, turns: 0, dir: 0, spark: 0 };
      cd.rub.set(item.id, rub);
      if (cd.done.has(item.id)) return;
      rub.dist += dist;
      const dir = Math.abs(mx) >= 3 ? Math.sign(mx) : 0;
      if (dir !== 0 && rub.dir !== 0 && dir !== rub.dir) rub.turns++;
      if (dir !== 0) rub.dir = dir;
      if (rub.dist - rub.spark > 28) {
        rub.spark = rub.dist;
        floatAt(item.x + 0.4, item.y + 0.3, undefined, 'sparkles');
      }
      if (rub.dist < 60 || rub.turns < 2) return;
      cd.done.add(item.id);
      const r = brush(farm, item.id, today(), Date.now());
      if (!r.ok) return;
      dirty = true;
      sfx('right');
      pop(item.id);
      floatItem(item, r.xp ? `+${r.xp}` : undefined, 'red-heart');
      floatAt(item.x + 0.8, item.y + 0.2, undefined, 'sparkles');
      void say(nameOf(k));
      bars();
      celebrate();
    } else {
      // food from a sign: the animal under it lights up
      cd.ghost.classList.toggle('over', Boolean(k?.eats));
    }
  }

  function endCare(x: number, y: number, cancel = false): void {
    const cd = careDrag;
    if (!cd) return;
    careDrag = null;
    cd.ghost.remove();
    if (cd.tool === 'food' && !cancel) {
      const item = careTarget(x, y);
      // dropped on an animal: the same as a tap on it (it eats what it likes, or says what it wants)
      if (item && kind(item.kind).eats && mode.type === 'play') {
        scene.selected = { type: 'item', id: item.id } satisfies Sel;
        showActions();
        void onItem(item);
      }
    }
    if (dirty) void save();
  }

  /** A hold on an animal: it is petted, for the heart only (it pays nothing). */
  function petIt(item: Placed): void {
    const k = kind(item.kind);
    petted++;
    sfx('right');
    pop(item.id);
    for (let n = 0; n < 3; n++) floatAt(item.x + 0.2 + n * 0.45, item.y + 0.1 + (n % 2) * 0.4, undefined, 'red-heart');
    void say(nameOf(k));
  }
  const clearHold = (): void => {
    if (holdTimer) window.clearTimeout(holdTimer);
    holdTimer = 0;
  };

  // ----- little shows -----

  const pop = (id: number | string) => scene.bump.set(String(id), 0.6);
  const floatAt = (x: number, y: number, text?: string, picName?: string, colour?: string) => {
    scene.fx.push({ x, y, born: scene.t, life: 1.3, text, pic: picName, colour } satisfies Fx);
  };
  const floatItem = (item: Placed, text?: string, picName?: string) => floatAt(item.x, item.y, text, picName);
  const gained = (item: Placed, gain: Gain) => floatItem(item, `+${gain.count}`, GOOD.get(gain.good)!.pic);

  /** The little notes come one at a time (a level, a medal, the tasks of the day): the next shows when the one before has gone. */
  const toastQueue: Array<{ box: HTMLElement; ms: number }> = [];
  function pumpToasts(): void {
    if (disposed || toasts.children.length || !toastQueue.length) return;
    // a card that is open, the store pocket, or a thing in the hand with its hint line, comes first: the note waits for it
    if (open || stashOpen || mode.type !== 'play') return;
    const { box, ms } = toastQueue.shift()!;
    toasts.append(box);
    const done = () => {
      box.remove();
      setTimeout(pumpToasts, 250);
    };
    box.addEventListener('click', done);
    setTimeout(done, ms);
  }
  function queueToast(box: HTMLElement, ms: number): void {
    toastQueue.push({ box, ms });
    pumpToasts();
  }
  // (a note that is taken away by anything else, a test included, lets the next one come too)
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    if (!toasts.children.length && toastQueue.length) setTimeout(pumpToasts, 250);
  }).observe(toasts, { childList: true });

  function toast(cls: string, ...content: Array<Node | string | null>): void {
    const box = h('button', { class: `farm-toast ${cls}`, type: 'button' });
    for (const c of content) if (c) box.append(c);
    queueToast(box, 6000);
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

  // ----- the bars -----

  function costRow(cost: Cost | undefined, stars?: number, kind: PointKind = 'building'): HTMLElement {
    const row = h('span', { class: 'cost-row' });
    if (stars !== undefined) row.append(h('span', { class: `price ${coins(kind) < stars ? 'short' : ''}`.trim(), 'data-price': stars, 'data-kind': kind }, pic(KIND_PIC[kind], 'wallet-pic'), String(stars)));
    for (const [m, n] of Object.entries(cost ?? {}) as Array<[Mat, number]>) {
      row.append(h('span', { class: `mat-cost ${matCount(farm, m) < n ? 'short' : ''}`.trim(), 'data-mat': m, 'data-need': n }, farmPic(MAT.get(m)!.pic), String(n)));
    }
    return row;
  }

  function bars(): void {
    tasksTick();
    const lv = levelOf(farm.xp);
    levelChip.replaceChildren(pic('glowing-star'), h('span', { class: 'chip-text' }, h('span', { class: 'lv-word' }, `${t('farmLevel')} `), String(lv.level)),
      h('span', { class: 'xp-bar' }, h('span', { class: 'xp-fill', style: `width:${lv.need ? Math.round((100 * lv.into) / lv.need) : 100}%` })));
    levelChip.dataset.level = String(lv.level);
    waterChip.replaceChildren(pic('droplet'), h('span', { class: 'chip-text' }, String(farm.water)));
    waterChip.dataset.water = String(farm.water);
    starChip.replaceChildren(h('span', { class: 'wallet', 'data-total-stars': general(p) },
      h('span', { class: 'wallet-item general', 'data-kind': 'star', title: 'stars' }, h('span', { class: 'star on' }, '★'), String(Math.max(0, general(p))))));
    el.dataset.mode = mode.type;
    scene.stars = coins('building');
    scene.landPrice = plotCost(farm);

    const room = storeRoom(farm);
    // the store chip itself: the basket, the wood (what most things cost), and a mark when a material has filled the store
    const anyFull = MATS.some((m) => matCount(farm, m.id) >= room);
    stashChip.replaceChildren(pic('basket'), h('span', { class: 'chip-text' }, h('span', { class: 'lv-word' }, `${t('farmStore')} `), h('span', { class: 'stash-wood' }, farmPic(MAT.get('wood')!.pic), String(matCount(farm, 'wood')))),
      ...(anyFull ? [h('span', { class: 'badge full', 'aria-hidden': 'true' }, '!')] : []), h('span', { class: 'stash-caret', 'aria-hidden': 'true' }, '▾'));
    stashChip.dataset.full = String(anyFull);
    stashChip.classList.toggle('full', anyFull);
    const points = h('div', { class: 'stash-row stash-points' }, h('span', { class: 'stash-label' }, ui('farmPoints')),
      h('span', { class: 'wallet' }, ...POINT_KINDS.map((k) => h('span', { class: 'wallet-item', 'data-kind': k, 'data-have': Math.max(0, have(p, k)) }, pic(KIND_PIC[k], 'wallet-pic'), String(Math.max(0, have(p, k)))))));
    const openStore = button('pill act primary stash-store', () => {
      toggleStash(false);
      void say(t('farmStore'));
      storeRoomPanel();
    }, pic('basket'), h('span', {}, t('farmStore')));
    openStore.dataset.action = 'open-store';
    stash.replaceChildren(points, h('div', { class: 'stash-row' }, h('span', { class: 'stash-label' }, t('farmMaterials')), mats), openStore);
    if (mode.type !== 'play') toggleStash(false);
    mats.replaceChildren(
      ...MATS.filter((m) => m.id === 'wood' || m.id === 'stone' || m.id === 'clay' || matCount(farm, m.id) > 0 || has(farm, m.id === 'plank' ? 'sawmill' : 'kiln')).map((m) => {
        const b = button(`mat-chip ${matCount(farm, m.id) >= room ? 'full' : ''}`.trim(), () => {
          void say(nameOf(m));
          storeRoomPanel();
        }, farmPic(m.pic), h('span', { class: 'mat-n' }, String(matCount(farm, m.id))));
        b.dataset.mat = m.id;
        b.dataset.count = String(matCount(farm, m.id));
        b.setAttribute('aria-label', nameOf(m));
        return b;
      }),
      h('span', { class: 'mat-room' }, `/${room}`),
    );

    // the bar for placing and drawing a pen
    modeBar.hidden = mode.type === 'play';
    modeBar.replaceChildren();
    const modeTop = h('div', { class: 'mode-row top' });
    const modeButtons = h('div', { class: 'mode-row buttons' });
    if (mode.type !== 'play') modeBar.append(modeTop, modeButtons);
    if (mode.type === 'place') {
      const k = mode.kind;
      const ok = Boolean(scene.ghost?.ok);
      // one line says what to do next: where to tap, that it does not fit here, or that the tick is waiting
      const state = !ok ? 'nofit' : touched ? 'tick' : 'where';
      const why = !ok && scene.ghost ? whyNot(farm, k, scene.ghost.x, scene.ghost.y, mode.id, scene.now) : null;
      const hint = state === 'nofit' ? (touched ? `${whyText(why)}. ${ui('farmHintNoFit')}` : k.size ? t('farmNeedPen') : t('farmWhere')) : state === 'tick' ? ui('farmHintTick') : t('farmWhere');
      modeTop.append(h('span', { class: `mode-what ${state === 'nofit' && touched ? 'warn' : state === 'tick' ? 'good' : ''}`.trim(), 'data-hint': state, 'data-why': why ?? '' }, farmPic(k.pic), h('span', {}, hint)));
      if (mode.from === 'shop') modeTop.append(costRow(k.cost, priceOf(farm, k), kindOf(k)));
      const yes = button(`round primary mode-done ${ok ? '' : 'dim'}`.trim(), () => void commitPlace(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(ok);
      yes.setAttribute('aria-label', 'OK');
      modeButtons.append(yes, cancelButton());
    } else if (mode.type === 'multi') {
      const g = scene.group!;
      const count = g.ids.size;
      const ready = mode.step === 'pick' ? count > 0 : g.ok === true;
      const state = mode.step === 'pick' ? (count ? 'more' : 'pick') : !touched ? 'where' : g.ok ? 'tick' : 'nofit';
      const hint = state === 'pick' ? t('farmMoveMany') : state === 'more' ? ui('farmHintMore') : state === 'where' ? t('farmWhere') : state === 'tick' ? ui('farmHintTick') : ui('farmHintNoFit');
      modeTop.append(h('span', { class: `mode-what ${state === 'nofit' ? 'warn' : state === 'tick' ? 'good' : ''}`.trim(), 'data-hint': state }, pic('raised-hand'), mode.step === 'pick' ? h('b', { class: 'mode-count' }, String(count)) : null, h('span', {}, hint)));
      if (mode.step === 'pick') {
        const pen = button(`pill act whole-pen ${count ? '' : 'dim'}`.trim(), () => {
          const first = [...g.ids][0];
          if (first === undefined) return;
          for (const id of wholePen(farm, first, scene.now)) if (farm.items.some((i) => i.id === id && movable(i))) g.ids.add(id);
          sfx('tap');
          bars();
        }, pic('house-with-garden'), h('span', {}, t('farmWholePen')));
        pen.dataset.action = 'whole-pen';
        modeButtons.append(pen);
      }
      const yes = button(`round primary mode-done ${ready ? '' : 'dim'}`.trim(), () => void commitMulti(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(ready);
      yes.setAttribute('aria-label', 'OK');
      modeButtons.append(yes, cancelButton());
    } else if (mode.type === 'pen') {
      const plan = mode.a && mode.b ? planRing(farm, mode.a.x, mode.a.y, mode.b.x, mode.b.y, scene.now) : null;
      modeTop.append(h('span', { class: 'mode-what' }, pic('house-with-garden'), h('span', {}, plan?.why === 'small' ? t('farmPenSmall') : plan && !plan.ok ? t('farmPenBlocked') : t('farmPenHint'))));
      let ok = false;
      if (plan?.ok && plan.pieces.length) {
        const cost = penCost(farm, plan.pieces, coins('animal'));
        ok = cost.check === 'ok';
        modeTop.append(costRow({ wood: cost.wood }, cost.stars, 'animal'));
      }
      const yes = button(`round primary mode-done ${ok ? '' : 'dim'}`.trim(), () => void commitPen(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(ok);
      yes.setAttribute('aria-label', 'OK');
      modeButtons.append(yes, cancelButton());
    }

    // the buttons at the bottom: four areas; a tap on one opens a row of its tools above the bar
    tools.hidden = mode.type !== 'play';
    if (mode.type !== 'play') toggleStash(false);
    // (the dock is built again only when something on it changed: a finger on a button must not find it replaced under it)
    const badges = [farm.jobs.filter((j) => j.done >= j.goal).length, taskRows(farm).filter((r) => !r.paid).length, farm.orders.filter((o) => canDeliver(farm, o)).length, RECIPES.filter((r) => canCook(farm, r.id)).length];
    const dockSig = JSON.stringify([drawerTab, lastTool, lv.level, has(farm, 'oven'), badges, anyFull, lang()]);
    if (dockSig !== dockWas) {
      dockWas = dockSig;
      tools.replaceChildren();
      const drawer = h('div', { class: 'farm-drawer', hidden: true });
      const tabRow = h('div', { class: 'farm-tabs' });
      tools.append(drawer, tabRow);
      const list: Record<Tab, Array<{ id: string; b: HTMLButtonElement; badge: number; run: () => void }>> = { build: [], work: [], things: [], album: [] };
      /** `badge` counts on the tool and, when `onTab`, on its area too (only what waits for the child goes up to the area) */
      const tool = (tab: Tab, id: string, picName: string, title: string | Node, onTap: () => void, badge = 0, clip: string | null = typeof title === 'string' ? title : null, onTab = true) => {
        const run = () => {
          lastTool[tab] = id;
          if (clip) void say(clip);
          onTap();
        };
        const b = button('farm-tool', run, pic(picName), h('span', { class: 'tool-name' }, title), badge ? h('span', { class: 'badge' }, String(badge)) : null);
        b.dataset.tool = id;
        b.dataset.badge = String(badge);
        list[tab].push({ id, b, badge: onTab ? badge : 0, run });
      };
      tool('build', 'shop', 'shopping-cart', t('farmShop'), () => shop('plants'));
      tool('build', 'pen', 'house-with-garden', t('farmPen'), () => startPen());
      tool('build', 'move', 'raised-hand', t('farmMove'), startMulti);
      tool('work', 'workers', 'construction-worker', t('farmWorkers'), workersPanel);
      tool('work', 'jobs', 'clipboard', t('farmJobs'), jobs, farm.jobs.filter((j) => j.done >= j.goal).length);
      {
        const left = taskRows(farm).filter((r) => !r.paid).length;
        tool('work', 'daily', 'sun', ui('farmDailyTool'), () => dailyPanel(), left, null);
        list.work[list.work.length - 1].b.setAttribute('aria-label', ui('farmDailyTitle'));
      }
      // (the name of the orders is long: a phone shows a short one)
      if (lv.level >= ORDERS_LEVEL) tool('work', 'orders', 'package', h('span', {}, h('span', { class: 'name-long' }, t('farmOrders')), h('span', { class: 'name-short' }, ui('farmOrdersShort'))), orders, farm.orders.filter((o) => canDeliver(farm, o)).length, t('farmOrders'));
      tool('things', 'store', 'basket', t('farmStore'), storeRoomPanel);
      if (has(farm, 'oven')) tool('things', 'kitchen', 'cooking', t('farmKitchen'), kitchen, RECIPES.filter((r) => canCook(farm, r.id)).length, t('farmKitchen'), false);
      if (lv.level >= MINE_LEVEL) tool('things', 'mine', 'hammer-and-pick', t('farmMine'), () => void save().then(() => go('/mine')));
      tool('album', 'album', 'open-book', t('farmAlbum'), album);
      for (const tb of TABS) {
        const items = list[tb.id];
        const badge = items.reduce((n, it) => n + it.badge, 0);
        // "things" has nothing that waits, except a store that is full (the workers stop then): a red mark
        const full = tb.id === 'things' && anyFull;
        const on = drawerTab === tb.id;
        const b = button(`farm-tab tab-${tb.id} ${on ? 'on' : ''}`.trim(), () => {
          // an area with one tool opens that tool at once; the others open (or fold) their row
          if (items.length === 1) {
            drawerTab = null;
            bars();
            items[0].run();
            return;
          }
          drawerTab = on ? null : tb.id;
          sfx('tap');
          bars();
        }, pic(tb.pic), h('span', { class: 'tool-name' }, tb.name()), badge ? h('span', { class: 'badge' }, String(badge)) : full ? h('span', { class: 'badge full', 'aria-hidden': 'true' }, '!') : null);
        b.dataset.tab = tb.id;
        b.dataset.badge = String(badge);
        b.dataset.full = String(full);
        b.dataset.tools = items.map((it) => it.id).join(' ');
        b.setAttribute('aria-expanded', String(on));
        tabRow.append(b);
        if (on) {
          drawer.hidden = false;
          drawer.dataset.tab = tb.id;
          drawer.classList.toggle('fresh', drawerShown !== tb.id);
          for (const it of items) {
            it.b.classList.toggle('last', lastTool[tb.id] === it.id);
            drawer.append(it.b);
          }
        }
      }
      el.dataset.drawer = drawerTab ?? '';
      drawerShown = drawerTab;
    }
    showActions();
    stepsBar();
    syncCare();
  }

  /** Why a thing cannot stand where the ghost is, in one line. */
  function whyText(why: WhyNot | null): string {
    return why === 'land' ? ui('farmWhyLand') : why === 'pen' ? ui('farmWhyPen') : why === 'full' ? ui('farmWhyFull') : why === 'fence' ? ui('farmWhyFence') : ui('farmWhyThing');
  }

  function cancelButton(): HTMLButtonElement {
    const b = button('round mode-cancel', () => leaveMode(), icon('close'));
    b.dataset.action = 'mode-cancel';
    b.setAttribute('aria-label', lang() === 'af' ? 'Kanselleer' : 'Cancel');
    return b;
  }

  function leaveMode(): void {
    mode = { type: 'play' };
    scene.ghost = null;
    scene.valid = null;
    scene.pen = null;
    scene.group = null;
    touched = false;
    drag = null;
    bars();
    setTimeout(pumpToasts, 250);
  }

  /** Picking up several things; given ids (a whole pen) it goes straight to choosing where. */
  function startMulti(ids: number[] = []): void {
    close();
    scene.selected = null;
    const mine = ids.filter((id) => farm.items.some((i) => i.id === id && movable(i)));
    scene.group = { ids: new Set(mine), dx: 0, dy: 0, ok: null };
    mode = { type: 'multi', step: 'pick' };
    touched = false;
    bars();
    if (mine.length) void commitMulti();
    else void say(t('farmMoveMany'));
  }

  /** Remembers a move, so that one tap can undo it. */
  function noteMove(ids: number[], dx: number, dy: number): void {
    lastMove = dx || dy ? { ids, dx, dy, at: Date.now() } : null;
  }

  async function undoMove(): Promise<void> {
    const m = lastMove;
    lastMove = null;
    if (!m || !moveGroup(farm, m.ids, -m.dx, -m.dy, false, scene.now)) {
      sfx('oops');
      bars();
      return;
    }
    dirty = true;
    await save();
    sfx('stroke');
    for (const id of m.ids) pop(id);
    scene.selected = m.ids.length === 1 ? { type: 'item', id: m.ids[0] } : null;
    bars();
  }

  /** The tick while moving several things: first "these", then "there". */
  async function commitMulti(): Promise<void> {
    if (mode.type !== 'multi' || !scene.group) return;
    const g = scene.group;
    if (mode.step === 'pick') {
      if (!g.ids.size) return void sfx('oops');
      mode = { type: 'multi', step: 'drop' };
      g.dx = 0;
      g.dy = 0;
      g.ok = moveGroup(farm, [...g.ids], 0, 0, true, scene.now);
      bars();
      void say(t('farmWhere'));
      return;
    }
    if (g.ok !== true) {
      sfx('oops');
      void say(t('farmNoRoomHere'));
      return;
    }
    if (!moveGroup(farm, [...g.ids], g.dx, g.dy, false, scene.now)) return void sfx('oops');
    noteMove([...g.ids], g.dx, g.dy);
    dirty = true;
    await save();
    sfx('star');
    for (const id of g.ids) pop(id);
    leaveMode();
    celebrate();
  }

  /** "More…" on the bar stays open for the thing that is chosen (the bar is drawn again now and then) */
  let moreOpen = false;
  let moreFor = '';

  /** The little bar by the bottom of the picture: what is chosen, and what can be done with it. */
  function showActions(): void {
    actions.replaceChildren();
    const sel = scene.selected;
    // (an undo that is older than half a minute is let go)
    if (lastMove && Date.now() - lastMove.at > 30_000) lastMove = null;
    actions.hidden = (!sel && !lastMove) || mode.type !== 'play';
    if (mode.type !== 'play') return;
    const sig = JSON.stringify(sel);
    if (sig !== moreFor) {
      moreFor = sig;
      moreOpen = false;
    }
    // the pills that matter most stand in the bar; the others wait behind "More…" (one alone just shows)
    const extra: HTMLElement[] = [];
    const more = (b: HTMLElement) => extra.push(b);
    const penPill = (pen: Pen) => {
      const b = button('pill act', () => penCard(pen), pic('house-with-garden'), h('span', {}, ui('farmPenCard')));
      b.dataset.action = 'pen-card';
      return b;
    };
    const togetherPill = (ids: number[]) => {
      const b = button('pill act', () => startMulti(ids), pic('raised-hand'), h('span', {}, ui('farmMoveTogether')));
      b.dataset.action = 'move-pen';
      return b;
    };
    if (sel?.type === 'item') {
      const item = farm.items.find((i) => i.id === sel.id);
      if (!item) return;
      const k = kind(item.kind);
      actions.append(button('act-name', () => void say(k.note ? [nameOf(k), t(k.note)] : nameOf(k)), farmPic(k.pic), h('span', {}, cap(nameOf(k)))));
      if (k.eats) {
        // an animal: its checklist, with a dot in the colour of what it still needs
        const worst = worstOf(needsOf(farm, item, scene.now));
        const needs = button(`pill act needs ${worst === 'ok' ? '' : 'primary'}`.trim(), () => needsCard(item), h('span', { class: `need-dot ${worst}` }), h('span', {}, t('farmNeedsTitle')));
        needs.dataset.action = 'needs';
        needs.dataset.state = worst;
        actions.append(needs);
      }
      const mv = button('pill act', () => beginMove(item), pic('raised-hand'), h('span', {}, t('farmMove')));
      mv.dataset.action = 'move';
      actions.append(mv);
      if (k.fence || k.gate) {
        // a piece of fence: the pen it closes, and the whole pen to move together
        const pens = pensOf(farm, scene.now);
        const pen = pens.find((q) => fenceAround(farm, q).some((f) => f.id === item.id));
        if (pen) more(penPill(pen));
        more(togetherPill(wholePen(farm, item.id, scene.now)));
      }
      if (canStore(item, farm)) {
        const away = button('pill act', () => void putAway(item.id), pic('basket'), h('span', {}, t('farmPutAway')));
        away.dataset.action = 'put-away';
        more(away);
      }
    } else if (sel?.type === 'pen') {
      const pen = penAt(pensOf(farm, scene.now), sel.x, sel.y);
      if (!pen) return;
      actions.append(h('span', { class: 'act-name' }, pic('house-with-garden'), h('span', {}, `${ui('farmPenCard')} ${pen.used}/${pen.capacity}`)));
      actions.append(penPill(pen));
      const fence = fenceAround(farm, pen)[0];
      if (fence) actions.append(togetherPill(wholePen(farm, fence.id, scene.now)));
    } else if (sel?.type === 'plot') {
      const price = plotCost(farm);
      const afford = coins('building') >= price;
      actions.append(h('span', { class: 'act-name' }, pic('world-map'), h('span', {}, t('farmLandPrice'))));
      const buy = button(`pill act primary ${afford ? '' : 'dim'}`.trim(), () => void askLand(sel.plot), pic(KIND_PIC.building, 'wallet-pic'), h('span', {}, String(price)));
      buy.dataset.action = 'buy-land';
      buy.dataset.price = String(price);
      actions.append(buy);
    } else if (sel?.type === 'worker') {
      const w = farm.workers.find((q) => q.id === sel.id);
      if (!w) return;
      const wt = WORKER.get(w.job)!;
      const run = scene.runs.get(w.id);
      const status = run?.reason === 'full' ? t('farmWorkerFull') : run?.reason === 'dry' ? t('farmWorkerDry') : run?.reason === 'nothing' ? t('farmWorkerNothing') : '';
      actions.append(button('act-name', () => void say(nameOf(wt)), pic(wt.pic), h('span', {}, cap(nameOf(wt)))));
      if (status) actions.append(h('span', { class: 'act-status' }, status));
    }
    if (lastMove) {
      const undo = button('pill act undo', () => void undoMove(), icon('undo'), h('span', {}, ui('farmUndo')));
      undo.dataset.action = 'undo';
      actions.append(undo);
    }
    if (extra.length === 1 || (extra.length && moreOpen)) actions.append(...extra);
    else if (extra.length) {
      const b = button('pill act more', () => {
        moreOpen = true;
        sfx('tap');
        showActions();
      }, h('span', {}, ui('farmMore')));
      b.dataset.action = 'more';
      b.dataset.count = String(extra.length);
      b.setAttribute('aria-expanded', 'false');
      actions.append(b);
    }
    actions.dataset.more = extra.length > 1 ? (moreOpen ? 'open' : 'closed') : '';
  }

  // ----- what an animal needs, what a pen holds, and the ready pen for a new animal -----

  const NEED_NAME: Record<Need['id'], string> = { food: ui('farmNeedFood'), home: ui('farmNeedHome'), room: ui('farmNeedRoom'), collect: ui('farmNeedCollect'), brush: ui('farmNeedBrush') };

  /** A tick, an amber "soon" or a red cross, in the colour of the state. */
  function stateMark(state: Need['state']): HTMLElement {
    return h('span', { class: `need-mark ${state}`, 'data-state': state }, state === 'ok' ? icon('check') : state === 'soon' ? h('b', {}, '!') : icon('close'));
  }

  /** Where a good comes from, as a small picture: the field, the tree or the animal. */
  function sourcePic(good: string): Element {
    const src = sourceOf(good);
    return src.kind === 'crop' ? pic('seedling') : farmPic(src.by?.pic ?? 'seedling');
  }

  /** Does what the "fix it" button of a need says, in this pen, with this animal. */
  async function fixNeed(item: Placed, need: Need): Promise<void> {
    const fx = need.fix;
    if (fx.type === 'none') return;
    close();
    if (fx.type === 'feed' || fx.type === 'collect') {
      await onItem(item);
      needsCard(item, true);
      return;
    }
    if (fx.type === 'grow') {
      // the food is grown or made somewhere else: go there
      const src = sourceOf(fx.good);
      const field = src.kind === 'crop' ? farm.items.find((i) => i.kind === 'field' && !i.crop) : undefined;
      if (field) {
        lookAt(field);
        return seeds(field);
      }
      return shop(src.kind === 'animal' ? 'animals' : 'plants');
    }
    if (fx.type === 'pen') return startPen();
    if (fx.type === 'move') {
      beginMove(item);
      return;
    }
    if (fx.type === 'brush') {
      held = 'brush';
      lookAt(item);
      syncCare();
    }
  }

  function needRow(item: Placed, need: Need): HTMLElement {
    const row = h('div', { class: `need-row ${need.state}`, 'data-need': need.id, 'data-state': need.state },
      farmPic(need.pic, 'need-pic'),
      h('span', { class: 'need-text' }, h('span', { class: 'need-name' }, NEED_NAME[need.id]),
        need.id === 'food' ? h('span', { class: 'need-sub' }, `${need.have ?? 0} ${ui('farmInStore')}`, need.state === 'no' ? h('span', { class: 'need-from' }, ` · ${ui('farmFoodFrom')} `, sourcePic(kind(item.kind).eats!)) : null)
          : need.id === 'room' ? h('span', { class: 'need-sub' }, `${need.used}/${need.cap}`) : null),
      stateMark(need.state));
    if (need.fix.type !== 'none') {
      const fix = button(`pill act fix ${need.state === 'no' ? 'warn' : 'primary'}`, () => void fixNeed(item, need), icon('next'), h('span', {}, ui('farmFix')));
      fix.dataset.action = 'fix';
      fix.dataset.fix = need.fix.type;
      row.append(fix);
    }
    return row;
  }

  /** The animal's checklist: "What I need", each row with a big picture, a tick or a cross, and a button that puts it right. */
  function needsCard(item: Placed, quiet = false): void {
    const k = kind(item.kind);
    const list = needsOf(farm, item, scene.now);
    const rows = h('div', { class: 'need-rows' }, ...list.map((n) => needRow(item, n)));
    const head = h('div', { class: 'need-head' }, farmPic(k.pic, 'need-animal'), h('span', { class: 'need-who' }, cap(nameOf(k))), stateMark(worstOf(list)));
    const pen = penOf(farm, item, scene.now);
    const more = h('div', { class: 'need-more' });
    if (pen) {
      const b = button('pill act', () => penCard(pen), pic('house-with-garden'), h('span', {}, `${ui('farmPenCard')} ${pen.used}/${pen.capacity}`));
      b.dataset.action = 'pen-card';
      more.append(b);
    }
    const mv = button('pill act', () => {
      close();
      beginMove(item);
    }, pic('raised-hand'), h('span', {}, t('farmMove')));
    mv.dataset.action = 'move';
    more.append(mv);
    const d = panel('needs-panel', 'farmNeedsTitle', [nameOf(k), t('farmNeedsTitle')], head, rows, more);
    const box = d.el.firstElementChild as HTMLElement;
    box.dataset.panel = 'needs';
    box.dataset.item = String(item.id);
    box.dataset.state = worstOf(list);
    if (!quiet) void say([nameOf(k), t('farmNeedsTitle')]);
  }

  /** The pen's card: how full it is, and every animal in it with its checklist in small. */
  function penCard(pen: Pen): void {
    const animals = pen.animals.map((id) => farm.items.find((i) => i.id === id)).filter((i): i is Placed => Boolean(i));
    const full = pen.used > pen.capacity;
    const roomRow = h('div', { class: `need-row ${full ? 'no' : 'ok'}`, 'data-need': 'room', 'data-state': full ? 'no' : 'ok' },
      farmPic('art:fence', 'need-pic'), h('span', { class: 'need-text' }, h('span', { class: 'need-name' }, ui('farmNeedRoom')), h('span', { class: 'need-sub' }, `${pen.used}/${pen.capacity} · ${ui('farmPenTiles', { n: pen.free })}`)), stateMark(full ? 'no' : 'ok'));
    const list = h('div', { class: 'need-rows pen-animals' });
    for (const a of animals) {
      const ka = kind(a.kind);
      const needs = needsOf(farm, a, scene.now);
      const row = button(`need-row animal ${worstOf(needs)}`, () => needsCard(a), farmPic(ka.pic, 'need-pic'), h('span', { class: 'need-text' }, h('span', { class: 'need-name' }, cap(nameOf(ka))),
        h('span', { class: 'need-minis' }, ...needs.map((n) => h('span', { class: `need-mini ${n.state}`, 'data-need': n.id, 'data-state': n.state }, farmPic(n.pic))))), stateMark(worstOf(needs)));
      row.dataset.animal = String(a.id);
      list.append(row);
    }
    if (!animals.length) list.append(h('p', { class: 'panel-empty' }, ui('farmPenEmpty')));
    const more = h('div', { class: 'need-more' });
    const fence = fenceAround(farm, pen)[0];
    if (fence) {
      const b = button('pill act', () => startMulti(wholePen(farm, fence.id, scene.now)), pic('raised-hand'), h('span', {}, ui('farmMoveTogether')));
      b.dataset.action = 'move-pen';
      more.append(b);
    }
    const add = button('pill act', () => shop('animals'), pic('shopping-cart'), h('span', {}, t('farmShop')));
    add.dataset.action = 'shop-animals';
    more.append(add);
    const d = panelText('pen-panel', ui('farmPenCard'), null, roomRow, list, more);
    const box = d.el.firstElementChild as HTMLElement;
    box.dataset.panel = 'pen';
    box.dataset.animals = String(animals.length);
  }

  /** The card of a new animal in the shop: what it needs, and the ready pen with its whole price. */
  function animalGuide(k: Kind): void {
    const check = canBuy(farm, k, coins(kindOf(k)));
    const offer = readyPenOffer(farm, k, coins('animal'), scene.now, priceOf(farm, k));
    const have = farm.goods[k.eats!] ?? 0;
    const rows = h('div', { class: 'need-rows guide' },
      h('div', { class: 'need-row guide', 'data-need': 'food' }, farmPic(GOOD.get(k.eats!)!.pic, 'need-pic'),
        h('span', { class: 'need-text' }, h('span', { class: 'need-name' }, `${ui('farmNeedFood')}: ${goodName(k.eats!)}`), h('span', { class: 'need-sub' }, `${have} ${ui('farmInStore')} · ${ui('farmFoodFrom')} `, sourcePic(k.eats!)))),
      h('div', { class: 'need-row guide', 'data-need': 'home' }, farmPic('art:fence', 'need-pic'),
        h('span', { class: 'need-text' }, h('span', { class: 'need-name' }, ui('farmNeedHome')), h('span', { class: 'need-sub' }, k.size ? ui('farmPenTiles', { n: tilesFor(k.size) }) : ui('farmNoPenNeeded')))),
    );
    const buttons = h('div', { class: 'guide-buttons' });
    // "place it": in a pen that has room (or anywhere, for a pet)
    const spots = check === 'ok' ? validTiles(k).size : 0;
    const placeCheck = check !== 'ok' ? check : spots ? 'ok' : 'pen';
    const place = button(`pill act big primary ${placeCheck === 'ok' ? '' : 'dim'}`.trim(), () => {
      if (placeCheck === 'ok') return choose(k, true);
      if (placeCheck === 'pen') return void say(t('farmNeedPen'));
      choose(k, true);
    }, farmPic(k.pic), h('span', {}, ui('farmPlaceIt')), priceTag(k));
    place.dataset.action = 'place-animal';
    place.dataset.check = placeCheck;
    buttons.append(place);
    if (k.size) {
      const why = offer.check === 'level' ? `${t('farmLevel')} ${Math.max(k.level, 1)}` : offer.check === 'stars' ? t('farmNoStars') : offer.check === 'mats' ? t('farmNoMats') : offer.check === 'space' ? ui('farmNoSpacePen') : '';
      const ready = button(`pill act big ready-pen ${offer.check === 'ok' ? 'primary' : 'dim'}`, () => {
        if (offer.check === 'ok') return void buildReadyPen(offer);
        void say(offer.check === 'stars' ? t('farmNoStars') : offer.check === 'mats' ? t('farmNoMats') : offer.check === 'level' ? t('farmLater') : t('farmNoRoom'));
      }, farmPic('art:gate'), h('span', { class: 'ready-text' }, h('span', {}, ui('farmReadyPen')), h('span', { class: 'ready-size' }, `${offer.inner.w + 2} × ${offer.inner.h + 2}`)),
      costRow({ wood: offer.wood }, offer.total, 'animal'));
      ready.dataset.action = 'ready-pen';
      ready.dataset.check = offer.check;
      ready.dataset.total = String(offer.total);
      buttons.append(ready);
      if (why) buttons.append(h('p', { class: 'guide-why', 'data-why': offer.check }, why));
    }
    const d = panel('guide-panel', 'farmAnimalNeeds', [nameOf(k), t('farmAnimalNeeds')], h('div', { class: 'need-head' }, farmPic(k.pic, 'need-animal'), h('span', { class: 'need-who' }, cap(nameOf(k)))), rows, buttons);
    const box = d.el.firstElementChild as HTMLElement;
    box.dataset.panel = 'guide';
    box.dataset.kind = k.id;
    void say([nameOf(k), t('farmAnimalNeeds')]);
  }

  /** Builds the ready pen and puts the new animal in it, paying for both. */
  async function buildReadyPen(offer: ReadyOffer): Promise<void> {
    const k = offer.kind;
    const fresh = readyPenOffer(farm, k, coins('animal'), scene.now, priceOf(farm, k));
    if (fresh.check !== 'ok' || !fresh.pen) return void say(t('farmNoRoom'));
    if (!buildPen(farm, fresh.pen.pieces)) return void say(t('farmPenBlocked'));
    await spend(fresh.penStars, 'animal');
    const inside = fresh.pen.inside;
    const mid = inside[Math.floor(inside.length / 2)];
    const item = placeNew(farm, k, mid.x, mid.y) ?? inside.map((s) => placeNew(farm, k, s.x, s.y)).find(Boolean) ?? null;
    if (item) await spend(fresh.animalStars, kindOf(k));
    dirty = true;
    await save();
    close();
    sfx('win');
    for (const pc of fresh.pen.pieces) pop(farm.items.find((i) => i.x === pc.x && i.y === pc.y)?.id ?? 0);
    if (item) {
      pop(item.id);
      lookAt(item);
      scene.selected = { type: 'item', id: item.id };
    } else startPlacing(k, 'shop');
    bars();
    void say(t('farmPenBuilt'));
    celebrate();
  }

  // ----- pop-ups -----

  function panel(cls: string, title: SayKey, clips: string | string[], ...content: Array<Node | null>): Dialog {
    return panelText(cls, t(title), clips, ...content);
  }

  /** A pop-up whose title is a written word (clips = null: nothing is spoken). */
  function panelText(cls: string, title: string, clips: string | string[] | null, ...content: Array<Node | null>): Dialog {
    close();
    toggleStash(false);
    const x = button('round panel-close', close, icon('close'));
    x.dataset.action = 'close';
    x.setAttribute('aria-label', lang() === 'af' ? 'Maak toe' : 'Close');
    const head = h('header', { class: 'panel-head' }, h('h2', {}, title), clips ? speaker(() => clips) : null, x);
    open = dialog(`farm-panel ${cls}`, head, ...content);
    syncCare();
    // a tap beside the card closes it (not the click of the very tap that opened it, which lands on the overlay a moment later)
    const openedAt = performance.now();
    const box = open.el;
    open.el.addEventListener('click', (e) => {
      if (e.target === open?.el && performance.now() - openedAt > 400) close();
    });
    // The click that a finger's tap makes comes after the tap has opened the card, and the browser gives it to whatever is under the finger
    // now: a button of the new card. A click of a finger that never went down on the card, in the card's first moment, is not the child's.
    let fingerIn = false;
    box.addEventListener('pointerdown', () => {
      fingerIn = true;
    }, true);
    box.addEventListener('click', (e) => {
      if (!fingerIn && e.target !== box && e.detail !== 0 && (e as PointerEvent).pointerType === 'touch' && performance.now() - openedAt < 600) e.stopPropagation();
    }, true);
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

  function drops(n: number): HTMLElement {
    const row = h('span', { class: 'thirst', 'data-thirst': n });
    for (let i = 0; i < Math.min(n, 6); i++) row.append(pic('droplet'));
    return row;
  }

  function seeds(item: Placed, showLater = false): void {
    const grid = h('div', { class: 'card-grid seeds' });
    const level = farmLevel(farm);
    const later = CROPS.filter((c) => c.level > level).length;
    for (const crop of CROPS) {
      const good = GOOD.get(crop.id)!;
      const locked = crop.level > level;
      if (locked && !showLater) continue;
      const card = button(`shop-card ${locked ? 'level' : 'ok'}`, () => {
        if (locked) {
          void say([nameOf(good), t('farmLater')]);
          return;
        }
        plant(farm, item.id, crop.id);
        dirty = true;
        void save();
        close();
        pop(item.id);
        bars();
        void say(nameOf(good));
      }, pic(good.pic), h('span', { class: 'shop-name' }, nameOf(good)),
        locked ? h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${crop.level}`) : h('span', { class: 'seed-info' }, drops(crop.water), h('span', { class: 'gives' }, `×${crop.gives}`)));
      card.dataset.crop = crop.id;
      card.dataset.check = locked ? 'level' : 'ok';
      grid.append(card);
    }
    if (later && !showLater) grid.append(laterFold(later, () => seeds(item, true)));
    panel('seeds-panel', 'farmWhatPlant', t('farmWhatPlant'), grid);
    void say(t('farmWhatPlant'));
  }

  /** One wide card that stands for the things of later levels; a tap unfolds them in place. */
  function laterFold(n: number, unfold: () => void): HTMLButtonElement {
    const b = button('shop-card later-fold', () => {
      sfx('tap');
      unfold();
    }, pic('locked'), h('span', { class: 'shop-name' }, ui('farmComingLater', { n })));
    b.dataset.action = 'later';
    b.dataset.count = String(n);
    return b;
  }

  function priceTag(k: Kind): HTMLElement {
    const check = canBuy(farm, k, coins(kindOf(k)));
    if (check === 'have') return h('span', { class: 'price have' }, icon('check'));
    if (check === 'level') return h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${k.level}`);
    return costRow(k.cost, priceOf(farm, k), kindOf(k));
  }

  // ----- putting things down -----

  /** Every tile of the farm's land where this kind could stand. */
  function validTiles(k: Kind, ignore?: number): Set<string> {
    const out = new Set<string>();
    for (const plot of farm.plots) {
      const [px, py] = plot.split(',').map(Number);
      for (let y = py * PLOT; y < py * PLOT + PLOT; y++) for (let x = px * PLOT; x < px * PLOT + PLOT; x++) if (fits(farm, k, x, y, ignore, scene.now)) out.add(key(x, y));
    }
    return out;
  }

  function startPlacing(k: Kind, from: 'shop' | 'shed' | 'move', id?: number): void {
    const valid = validTiles(k, id);
    if (valid.size === 0) {
      void say([nameOf(k), k.size ? t('farmNeedPen') : t('farmNoRoom')]);
      return;
    }
    close();
    mode = { type: 'place', kind: k, from, id };
    scene.valid = valid;
    // the held thing starts at the free place nearest the middle of the picture
    const mid = fromScreen(cam, size, size.w / 2, size.h / 2);
    let best: { x: number; y: number } | null = null;
    let bestD = Infinity;
    for (const v of valid) {
      const [x, y] = v.split(',').map(Number);
      const d = (x - mid.x) ** 2 + (y - mid.y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = { x, y };
      }
    }
    scene.ghost = { kind: k, x: best!.x, y: best!.y, ok: true };
    scene.selected = null;
    touched = false;
    bars();
    void say([nameOf(k), t('farmWhere')]);
  }

  function beginMove(item: Placed): void {
    startPlacing(kind(item.kind), 'move', item.id);
    if (mode.type === 'place' && scene.ghost) {
      // it starts where it stands now
      scene.ghost = { kind: scene.ghost.kind, x: item.x, y: item.y, ok: true };
      bars();
    }
  }

  function moveGhost(tx: number, ty: number, quiet = false): void {
    if (mode.type !== 'place' || !scene.ghost) return;
    const k = mode.kind;
    const x = tx - Math.floor((k.w - 1) / 2);
    const y = ty - Math.floor((k.h - 1) / 2);
    if (quiet && scene.ghost.x === x && scene.ghost.y === y) return;
    const ok = mode.id !== undefined ? canMove(farm, mode.id, x, y, scene.now) : fits(farm, k, x, y, undefined, scene.now);
    scene.ghost = { kind: k, x, y, ok };
    touched = true;
    if (!quiet) {
      sfx(ok ? 'tap' : 'oops');
      // a tap on a red spot says why, with a phrase that fits
      if (!ok) {
        const why = whyNot(farm, k, x, y, mode.id, scene.now);
        void say(why === 'pen' ? t('farmNeedPen') : why === 'full' && k.size ? t('farmPenFull') : t('farmNoRoomHere'));
      }
    }
    bars();
  }

  async function commitPlace(): Promise<void> {
    if (mode.type !== 'place' || !scene.ghost) return;
    const k = mode.kind;
    const heldId = mode.id;
    const { x, y } = scene.ghost;
    if (!scene.ghost.ok) {
      sfx('oops');
      void say(k.size && !validTiles(k, heldId).has(key(x, y)) ? t('farmNeedPen') : t('farmNoRoomHere'));
      return;
    }
    let item: Placed | null = null;
    if (mode.from === 'move') {
      const was = farm.items.find((i) => i.id === heldId);
      const from = was ? { x: was.x, y: was.y } : null;
      if (!move(farm, heldId!, x, y)) return;
      item = farm.items.find((i) => i.id === heldId) ?? null;
      if (item && from) noteMove([item.id], item.x - from.x, item.y - from.y);
    } else if (mode.from === 'shed') {
      item = unstore(farm, k.id, x, y);
    } else {
      const check = canBuy(farm, k, coins(kindOf(k)));
      if (check !== 'ok') {
        void say(check === 'mats' ? t('farmNoMats') : t('farmNoStars'));
        leaveMode();
        return;
      }
      const price = priceOf(farm, k);
      item = placeNew(farm, k, x, y);
      if (item) await spend(price, kindOf(k));
    }
    if (!item) return;
    dirty = true;
    await save();
    sfx('star');
    pop(item.id);
    const from = mode.from;
    // small things for fun can be put down one after the other
    const more = from === 'shed' ? (farm.shed[k.id] ?? 0) > 0 : from === 'shop' && (k.fence || k.gate || (k.cat === 'fun' && k.price <= 4)) && canBuy(farm, k, coins(kindOf(k))) === 'ok';
    if (more) {
      scene.valid = validTiles(k);
      mode = { type: 'place', kind: k, from: from === 'move' ? 'shop' : from };
      if (scene.valid.size) {
        scene.ghost = { kind: k, x, y, ok: false };
        bars();
        celebrate();
        return;
      }
    }
    leaveMode();
    scene.selected = { type: 'item', id: item.id };
    showActions();
    celebrate();
  }

  async function putAway(id: number): Promise<void> {
    if (!store(farm, id)) return;
    dirty = true;
    await save();
    scene.selected = null;
    sfx('stroke');
    bars();
  }

  // ----- the pen tool -----

  function startPen(): void {
    close();
    mode = { type: 'pen' };
    scene.selected = null;
    scene.pen = null;
    bars();
    void say(t('farmPenHint'));
  }

  function penPreview(): void {
    if (mode.type !== 'pen' || !mode.a || !mode.b) {
      scene.pen = null;
      return;
    }
    const plan = planRing(farm, mode.a.x, mode.a.y, mode.b.x, mode.b.y, scene.now);
    const inside: Array<[number, number]> = [];
    const x0 = Math.min(mode.a.x, mode.b.x);
    const x1 = Math.max(mode.a.x, mode.b.x);
    const y0 = Math.min(mode.a.y, mode.b.y);
    const y1 = Math.max(mode.a.y, mode.b.y);
    for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) inside.push([x, y]);
    const all = plan.pieces.length ? plan.pieces : [];
    scene.pen = { pieces: all, ok: plan.ok, inside };
  }

  async function commitPen(): Promise<void> {
    if (mode.type !== 'pen' || !mode.a || !mode.b) return void say(t('farmPenHint'));
    const plan = planRing(farm, mode.a.x, mode.a.y, mode.b.x, mode.b.y, scene.now);
    if (plan.why === 'small') return void say(t('farmPenSmall'));
    if (!plan.ok) return void say(t('farmPenBlocked'));
    const cost = penCost(farm, plan.pieces, coins('animal'));
    if (cost.check === 'stars') return void say(t('farmNoStars'));
    if (cost.check === 'mats') return void say(t('farmNoMats'));
    if (!plan.pieces.length || !buildPen(farm, plan.pieces)) return void say(t('farmPenBlocked'));
    await spend(cost.stars, 'animal');
    dirty = true;
    await save();
    sfx('win');
    void say(t('farmPenBuilt'));
    for (const pc of plan.pieces) pop(farm.items.find((i) => i.x === pc.x && i.y === pc.y)?.id ?? 0);
    celebrate();
    // as long as there is wood and there are points for another small pen, the pen tool stays on: build the next one at once
    const smallest = [{ x: 0, y: 0, gate: false }, ...Array.from({ length: 7 }, (_, n) => ({ x: n + 1, y: 0, gate: n === 3 }))];
    if (penCost(farm, smallest, coins('animal')).check === 'ok') {
      mode = { type: 'pen' };
      scene.pen = null;
      bars();
      return;
    }
    leaveMode();
  }

  // ----- the shop -----

  /** A tap on a card of the shop. An animal first shows what it needs (and the ready pen); `direct` skips that. */
  function choose(k: Kind, direct = false): void {
    const check = canBuy(farm, k, coins(kindOf(k)));
    if (check === 'have') void say([nameOf(k), t('farmHaveIt')]);
    else if (check === 'level') void say([nameOf(k), t('farmLater')]);
    else if (k.eats && !direct) animalGuide(k);
    else if (check === 'stars') void say([nameOf(k), t('farmNoStars')]);
    else if (check === 'mats') void say([nameOf(k), t('farmNoMats')]);
    else startPlacing(k, 'shop');
  }

  function shop(cat: Category, showLater = false): void {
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
    const level = farmLevel(farm);
    const later = shopList(cat).filter((k) => k.level > level).length;
    for (const k of shopList(cat)) {
      if (k.level > level && !showLater) continue;
      const mine = count(farm, k.id);
      // an animal's card says in small what it eats and how much pen it needs
      const needs = k.eats ? h('span', { class: 'card-needs' }, pic(GOOD.get(k.eats)!.pic), k.size ? h('span', { class: 'card-pen' }, farmPic('art:fence'), String(tilesFor(k.size))) : null) : null;
      const card = button(`shop-card ${canBuy(farm, k, coins(kindOf(k)))}`, () => choose(k), farmPic(k.pic), h('span', { class: 'shop-name' }, nameOf(k)), needs, priceTag(k),
        mine > 0 && !k.single && !k.fence && !k.gate ? h('span', { class: 'have-count owned' }, `×${mine}`) : null);
      card.dataset.kind = k.id;
      card.dataset.check = canBuy(farm, k, coins(kindOf(k)));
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
    if (later && !showLater) grid.append(laterFold(later, () => shop(cat, true)));
    const d = panel('shop-panel', 'farmShop', [t('farmShop'), t(CAT_TITLE[cat])], tabs, grid);
    (d.el.firstElementChild as HTMLElement).dataset.cat = cat;
    (d.el.firstElementChild as HTMLElement).dataset.later = String(later && !showLater ? later : 0);
  }

  function houseDialog(): void {
    const now = house(farm);
    const next = nextHouse(farm);
    const body = h('div', { class: 'house-row' }, h('div', { class: 'house-now' }, farmPic(now.pic), h('span', {}, nameOf(now))));
    if (next) {
      const check = farmLevel(farm) < next.level ? 'level' : coins('building') < next.price ? 'stars' : lacking(farm, next.cost).length ? 'mats' : 'ok';
      const build = button(`shop-card ${check}`, async () => {
        if (check === 'level') return void say([nameOf(next), t('farmLater')]);
        if (check === 'stars') return void say([nameOf(next), t('farmNoStars')]);
        if (check === 'mats') return void say([nameOf(next), t('farmNoMats')]);
        const built = upgradeHouse(farm);
        if (!built) return;
        await spend(next.price, 'building');
        dirty = true;
        await save();
        close();
        bars();
        sfx('win');
        const item = farm.items.find((i) => i.kind === built.id);
        if (item) pop(item.id);
        void say(nameOf(built));
        celebrate();
      }, farmPic(next.pic), h('span', { class: 'shop-name' }, t('farmBigger')),
        check === 'level' ? h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${next.level}`) : costRow(next.cost, next.price));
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
        dirty = true;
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
        dirty = true;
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
        name, pic('right-arrow', 'row-arrow flip'), wantRow(r.needs.map(([gd, n]) => ({ good: gd, count: n }))),
        locked ? h('span', { class: 'price locked' }, `${t('farmLevel')} ${r.level}`) : null, make));
    }
    panel('kitchen-panel', 'farmKitchen', t('farmKitchen'), list);
  }

  // ----- levels of the buildings -----

  /** Five stars in a row: as many lit as the level. */
  function pips(lvl: number, cls = ''): HTMLElement {
    const row = h('span', { class: `pips ${cls}`.trim(), 'data-level': lvl });
    for (let i = 1; i <= BUILDING_MAX; i++) row.append(h('span', { class: i <= lvl ? 'pip on' : 'pip' }, '★'));
    return row;
  }

  /** What a building does at a level, as a picture and a number: more eggs, more crops, more room, more water. */
  function effectAt(item: Placed, lvl: number): { pic: string; text: string } {
    const k = kind(item.kind);
    if (item.kind === 'barn') return { pic: 'egg', text: `+${extraOf(lvl)}` };
    if (item.kind === 'silo') return { pic: 'carrot', text: `+${extraOf(lvl)}` };
    if (k.room) return { pic: 'basket', text: String(roomAt(k.room, lvl)) };
    return { pic: 'droplet', text: `+${rainAt(k.rain ?? 0, lvl)}` };
  }

  /** The building's own card: its level, what the next level gives, and the button that raises it. */
  function buildingCard(item: Placed): HTMLElement {
    const k = kind(item.kind);
    const lvl = buildingLevel(item);
    const next = nextBuildingLevel(item);
    const check = canUpgradeBuilding(farm, item, coins('building'));
    const now = effectAt(item, lvl);
    const effect = h('span', { class: 'bld-effect' }, h('span', { class: 'bld-now', 'data-text': now.text }, pic(now.pic), now.text));
    if (next) {
      const after = effectAt(item, next.lvl);
      effect.append(pic('right-arrow', 'row-arrow'), h('span', { class: 'bld-next', 'data-text': after.text }, pic(after.pic), after.text));
    }
    const card = h('div', { class: 'building-card', 'data-kind': item.kind, 'data-lvl': lvl },
      h('span', { class: 'bld-head' }, farmPic(k.pic, 'bld-pic'), h('span', { class: 'bld-name' }, nameOf(k)), pips(lvl)), effect);
    if (next) {
      const need = kind(item.kind).level + 4 * lvl;
      const go = button(`pill act upgrade-building ${check === 'ok' ? 'primary' : 'dim'}`, async () => {
        const again = canUpgradeBuilding(farm, item, coins('building'));
        if (again === 'farm') return void say(t('farmWorkerLater'));
        if (again === 'stars') return void say(t('farmNoStars'));
        if (again === 'mats') return void say(t('farmNoMats'));
        if (again !== 'ok') return;
        const price = next.stars;
        upgradeBuilding(farm, item.id);
        await spend(price, 'building');
        dirty = true;
        await save();
        sfx('win');
        floatItem(item, undefined, UPGRADE_PIC);
        pop(item.id);
        bars();
        celebrate();
        if (kind(item.kind).room || item.kind === 'barn' || item.kind === 'silo') storeRoomPanel(item);
        else buildingPanel(item);
      }, check === 'farm' ? pic('locked') : pic(UPGRADE_PIC),
      check === 'farm' ? h('span', { class: 'price locked' }, `${t('farmLevel')} ${need}`) : costRow(next.cost, next.stars, 'building'));
      go.dataset.action = 'upgrade-building';
      go.dataset.check = check;
      go.dataset.item = String(item.id);
      card.append(go);
    } else card.append(h('span', { class: 'bld-top' }, icon('check'), pips(BUILDING_MAX, 'full')));
    return card;
  }

  /** A building that only gives water (well, wind pump, dam): a panel with its card. */
  function buildingPanel(item: Placed): void {
    const k = kind(item.kind);
    panel('building-panel', 'farmTitle', [nameOf(k), ...(k.note ? [t(k.note)] : [])], buildingCard(item));
    const h2 = open?.el.querySelector('h2');
    if (h2) h2.textContent = nameOf(k);
  }

  /** The store room: materials (with the workshops that make planks and bricks), and goods. */
  function storeRoomPanel(owner?: Placed): void {
    const room = storeRoom(farm);
    const matGrid = h('div', { class: 'card-grid mats' });
    for (const m of MATS) {
      const n = matCount(farm, m.id);
      const card = button(`good-card mat-card ${n >= room ? 'full' : ''}`.trim(), () => void say(nameOf(m)), farmPic(m.pic), h('span', { class: 'good-count' }, `${n}/${room}`));
      card.dataset.mat = m.id;
      card.dataset.count = String(n);
      matGrid.append(card);
    }
    const works = h('div', { class: 'works' });
    for (const [id, w] of Object.entries(WORKS) as Array<['sawmill' | 'kiln', (typeof WORKS)['sawmill']]>) {
      const maker = KINDS.find((k) => k.works === id)!;
      if (!has(farm, maker.id)) continue;
      const ok = matCount(farm, w.from) >= w.need && matCount(farm, w.to) < room;
      const b = button(`row work ${ok ? 'ready' : ''}`.trim(), () => {
        if (!craft(farm, id)) return void say(t('farmNoMats'));
        dirty = true;
        void save();
        sfx('stroke');
        storeRoomPanel();
        bars();
      }, farmPic(maker.pic, 'row-pic'), h('span', { class: 'cost-row' }, h('span', { class: 'mat-cost' }, farmPic(MAT.get(w.from)!.pic), String(w.need))), pic('right-arrow', 'row-arrow'),
        h('span', { class: 'cost-row' }, h('span', { class: 'mat-cost' }, farmPic(MAT.get(w.to)!.pic), String(w.gives))), h('span', { class: 'work-name' }, t(id === 'sawmill' ? 'farmMakePlanks' : 'farmMakeBricks')));
      b.dataset.action = `craft-${id}`;
      works.append(b);
    }
    const grid = h('div', { class: 'card-grid goods' });
    for (const gd of GOODS) {
      const n = farm.goods[gd.id] ?? 0;
      if (n <= 0) continue;
      const card = button('good-card', () => void say(goodName(gd.id)), pic(gd.pic), h('span', { class: 'good-count' }, String(n)));
      card.dataset.good = gd.id;
      card.dataset.count = String(n);
      grid.append(card);
    }
    const empty = grid.children.length === 0;
    panel('store-panel', 'farmStore', t('farmStore'), h('div', { class: 'store-body' }, owner && isUpgradable(owner.kind) ? buildingCard(owner) : null, matGrid, works.children.length ? works : null, empty ? h('p', { class: 'panel-empty' }, t('farmEmptyStore')) : grid));
  }

  // ----- workers -----

  function askHire(job: Job2): void {
    const wt = WORKER.get(job)!;
    const price = workerPrice(farm.workers.length);
    const check = canHire(farm, job, coins('building'));
    if (check === 'level') return void say([nameOf(wt), t('farmWorkerLater')]);
    if (check === 'stars') return void say([nameOf(wt), t('farmNoStars')]);
    const yes = button('round big primary', async () => {
      if (canHire(farm, job, coins('building')) !== 'ok') return;
      const w = hire(farm, job);
      await spend(price, 'building');
      dirty = true;
      await save();
      close();
      bars();
      sfx('win');
      void say(t('farmHired'));
      floatAt(w.x, w.y, undefined, wt.pic);
      celebrate();
    }, icon('check'));
    yes.dataset.action = 'hire-yes';
    yes.setAttribute('aria-label', 'OK');
    panel('hire-panel', 'farmWorkers', t('farmHire'), h('div', { class: 'panel-note' }, pic(wt.pic, 'note-pic'), h('p', {}, nameOf(wt)), h('span', { class: 'price' }, pic(KIND_PIC.building, 'wallet-pic'), String(price))), yes);
    void say([nameOf(wt), t('farmHire')]);
  }

  function workersPanel(): void {
    const price = workerPrice(farm.workers.length);
    const grid = h('div', { class: 'card-grid workers' });
    for (const wt of WORKER_TYPES) {
      const check = canHire(farm, wt.id, coins('building'));
      const mine = farm.workers.filter((w) => w.job === wt.id).length;
      const card = button(`shop-card ${check}`, () => askHire(wt.id), pic(wt.pic), h('span', { class: 'shop-name' }, nameOf(wt)),
        check === 'level' ? h('span', { class: 'price locked' }, pic('locked'), `${t('farmLevel')} ${wt.level}`) : h('span', { class: `price ${check === 'stars' ? 'short' : ''}`.trim(), 'data-price': price }, pic(KIND_PIC.building, 'wallet-pic'), String(price)),
        mine ? h('span', { class: 'have-count' }, `×${mine}`) : null);
      card.dataset.worker = wt.id;
      card.dataset.check = check;
      grid.append(card);
    }
    const team = h('div', { class: 'team' });
    for (const w of farm.workers) {
      const wt = WORKER.get(w.job)!;
      const run = scene.runs.get(w.id);
      const state2 = run?.reason === 'full' ? 'package' : run?.reason === 'dry' ? 'droplet' : run?.reason === 'nothing' ? 'zzz' : null;
      const lvl = w.lvl ?? 1;
      const up = canUpgrade(farm, w, coins('building'));
      const label = h('span', { class: 'team-level', 'data-level': lvl, 'aria-label': `${t('farmLevel')} ${lvl}` }, pips(lvl));
      const better = up === 'top'
        ? null
        : button(`pill act upgrade ${up}`, async () => {
          const again = canUpgrade(farm, w, coins('building'));
          if (again === 'farm') return void say(t('farmWorkerLater'));
          if (again === 'stars') return void say(t('farmNoStars'));
          if (again !== 'ok') return;
          const price = upgradePrice(w.lvl ?? 1);
          upgrade(farm, w.id);
          await spend(price, 'building');
          dirty = true;
          await save();
          sfx('win');
          bars();
          floatAt(w.x, w.y, undefined, UPGRADE_PIC);
          workersPanel();
        }, pic(up === 'farm' ? 'locked' : UPGRADE_PIC), h('span', { class: `price ${up === 'stars' ? 'short' : ''}`.trim(), 'data-price': upgradePrice(lvl) }, up === 'farm' ? `${t('farmLevel')} ${6 * lvl}` : String(upgradePrice(lvl))));
      if (better) {
        better.dataset.action = 'upgrade';
        better.dataset.check = up;
        better.dataset.worker = String(w.id);
      }
      team.append(h('span', { class: 'team-member', 'data-job': w.job, 'data-lvl': lvl }, pic(wt.pic), state2 ? pic(state2, 'team-state') : null, label, better));
    }
    panel('workers-panel', 'farmWorkers', [t('farmWorkers'), t('farmHire')], grid, farm.workers.length ? team : h('p', { class: 'panel-empty' }, t('farmHire')));
  }

  // ----- jobs and the album -----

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
        claimJob(farm, job.id, ctx, Math.random, today());
        dirty = true;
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
      list.append(h('div', { class: `row job ${done ? 'ready' : ''}`.trim(), 'data-job': job.type, 'data-done': job.done, 'data-goal': job.goal, 'data-day': job.day ?? '' },
        job.day !== undefined ? h('span', { class: 'job-today', title: ui('farmJobToday') }, pic('sun')) : null,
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

  function album(page: Category | 'medals' = 'plants'): void {
    const lv = levelOf(farm.xp);
    const got = Object.keys(farm.owned).length;
    const tabs = h('div', { class: 'tabs album-tabs' });
    for (const c of [...CATEGORIES, 'medals' as const]) {
      const tab = button(`tab ${c === page ? 'on' : ''}`.trim(), () => {
        if (c !== page) album(c);
      }, c === 'medals' ? pic('sports-medal') : pic(CAT_PIC[c]), h('span', { class: 'tab-name' }, c === 'medals' ? t('farmMedals') : t(CAT_TITLE[c])));
      tab.dataset.page = c;
      tab.setAttribute('aria-label', c === 'medals' ? t('farmMedals') : t(CAT_TITLE[c]));
      tabs.append(tab);
    }
    const head = h('div', { class: 'album-head' },
      h('span', { class: 'album-level' }, pic('glowing-star'), `${t('farmLevel')} ${lv.level}`),
      h('span', { class: 'xp-bar wide' }, h('span', { class: 'xp-fill', style: `width:${lv.need ? Math.round((100 * lv.into) / lv.need) : 100}%` })),
      h('span', { class: 'album-count', 'data-got': got, 'data-all': KINDS.length }, `${got} / ${KINDS.length}`));
    const grid = h('div', { class: 'album-grid' });
    for (const k of [...KINDS].sort((a, b) => a.level - b.level)) {
      if (page === 'medals' || k.cat !== page) continue;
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
    const d = panel('album-panel', 'farmAlbum', t('farmAlbum'), head, tabs, h('div', { class: 'album-body' }, page === 'medals' ? medals : grid));
    (d.el.firstElementChild as HTMLElement).dataset.page = page;
  }

  // ----- what a tap does -----

  async function askLand(plot: string): Promise<void> {
    const price = plotCost(farm);
    if (coins('building') < price) return void say(t('farmNoStars'));
    const yes = button('round big primary', async () => {
      if (!buyPlot(farm, plot)) return;
      await spend(price, 'building');
      dirty = true;
      await save();
      close();
      scene.selected = null;
      bars();
      sfx('win');
      void say(t('farmNewLand'));
      celebrate();
    }, icon('check'));
    yes.dataset.action = 'buy-land-yes';
    yes.setAttribute('aria-label', 'OK');
    panel('land-panel', 'farmTitle', t('farmBuyLand'), h('div', { class: 'panel-note' }, pic('world-map', 'note-pic'), h('p', {}, t('farmBuyLand')), h('span', { class: 'price' }, pic(KIND_PIC.building, 'wallet-pic'), String(price))), yes);
    void say(t('farmBuyLand'));
  }

  const chopName = (k: 'tree' | 'rock' | 'clay'): Mat => (k === 'tree' ? 'wood' : k === 'rock' ? 'stone' : 'clay');

  /** The child's own hands: a stroke at a tree or a rock (a worker is quicker, and brings more). */
  function handWork(x: number, y: number): void {
    const kindHere = nodeAt(farm, x, y, scene.now);
    if (!kindHere) return;
    const mat = chopName(kindHere);
    if (matCount(farm, mat) >= storeRoom(farm)) {
      sfx('oops');
      void say(t('farmFull'));
      return;
    }
    scene.bump.set(key(x, y), 0.5);
    sfx('stroke');
    const fell = chop(farm, x, y, scene.now, 2);
    floatAt(x, y, undefined, kindHere === 'tree' ? 'axe' : 'pick');
    if (fell) {
      const n = addMat(farm, mat, fell.gives);
      farm.stats.gathered += n;
      noteHand(farm, 'chopped', n);
      floatAt(x, y, `+${n}`, MAT.get(mat)!.pic);
      sfx('star');
      void say(t('farmChopped'));
      dirty = true;
      bars();
      celebrate();
    }
    dirty = true;
  }

  async function onItem(item: Placed): Promise<void> {
    const k = kind(item.kind);
    if (k.field || k.fruit) {
      const need = thirst(item);
      if (need < 0) return seeds(item);
      if (growing(item)) {
        // still growing: it cannot be watered or picked yet
        sfx('oops');
        pop(item.id);
        floatItem(item, minutesLeft(growing(item)), GROWING_PIC);
        return;
      }
      if (need === 0) {
        const gain = harvest(farm, item.id)!;
        noteHand(farm, 'picked');
        await save();
        sfx('star');
        gained(item, gain);
        flyGain(item, gain);
        pop(item.id);
        bars();
        celebrate();
        return;
      }
      const result = water(farm, item.id);
      if (result === 'dry') return noWater();
      if (result === 'wait') return;
      noteHand(farm, 'watered');
      await save();
      sfx('stroke');
      floatItem(item, undefined, 'droplet');
      pop(item.id);
      bars();
      return;
    }
    if (k.eats && (k.makes || k.size || k.id === 'dog' || k.id === 'cat' || k.id === 'bees')) {
      if (item.ready) {
        const gain = collect(farm, item.id)!;
        noteHand(farm, 'eggs');
        await save();
        sfx('star');
        gained(item, gain);
        flyGain(item, gain);
        pop(item.id);
        bars();
        celebrate();
        return;
      }
      const result = feed(farm, item.id);
      if (!result.ok && result.why === 'full') {
        // a pet that has just had a treat: it is happy and asleep
        sfx('tap');
        pop(item.id);
        floatItem(item, undefined, 'zzz');
        return;
      }
      if (!result.ok) {
        sfx('oops');
        pop(item.id);
        floatItem(item, '?', GOOD.get(k.eats)!.pic);
        void say([nameOf(k), t('farmHungry'), goodName(k.eats)]);
        // the checklist shows what it eats and where that comes from
        needsCard(item, true);
        return;
      }
      noteHand(farm, 'fed');
      await save();
      sfx('right');
      pop(item.id);
      floatItem(item, result.pet ? `+${result.xp}` : undefined, 'red-heart');
      if (result.pet) void say(t('farmYum'));
      bars();
      celebrate();
      return;
    }
    if (k.hidden && k.single) return houseDialog();
    if (k.id === 'tractor') {
      const work = tractor(farm);
      if (work.harvested.length === 0 && work.watered.length === 0) {
        if (farm.items.some((i) => thirst(i) > 0 && !growing(i))) return noWater();
        pop(item.id);
        return void say([nameOf(k), t('noteTractor')]);
      }
      await save();
      sfx('win');
      pop(item.id);
      for (const { id, gain } of work.harvested) {
        const it = farm.items.find((q) => q.id === id);
        if (it) {
          gained(it, gain);
          flyGain(it, gain);
        }
      }
      for (const id of work.watered) {
        const it = farm.items.find((q) => q.id === id);
        if (it) floatItem(it, undefined, 'droplet');
      }
      bars();
      celebrate();
      return;
    }
    if (k.id === 'truck' && farmLevel(farm) >= ORDERS_LEVEL) return orders();
    if (k.id === 'oven') return kitchen();
    if (k.room || k.works || k.id === 'barn' || k.id === 'silo') return storeRoomPanel(item);
    if (isUpgradable(k.id)) return buildingPanel(item);
    pop(item.id);
    void say(k.note ? [nameOf(k), t(k.note)] : nameOf(k));
  }

  function tap(px: number, py: number): void {
    const hitAt: Hit = pick(scene, px, py);
    if (mode.type === 'place') {
      const f = fromScreen(cam, size, px, py);
      return moveGhost(Math.floor(f.x), Math.floor(f.y));
    }
    if (mode.type === 'multi') {
      const g = scene.group!;
      if (mode.step === 'pick') {
        if (hitAt.type !== 'item') return;
        const item = farm.items.find((i) => i.id === hitAt.id);
        if (!item || !movable(item)) return void sfx('oops');
        if (g.ids.has(item.id)) g.ids.delete(item.id);
        else g.ids.add(item.id);
        sfx('tap');
        bars();
        return;
      }
      // where to: the top left of the group goes to the tile that was tapped
      const f = fromScreen(cam, size, px, py);
      const corner = groupCorner(farm, g.ids);
      if (!corner) return;
      g.dx = Math.floor(f.x) - corner.x;
      g.dy = Math.floor(f.y) - corner.y;
      g.ok = moveGroup(farm, [...g.ids], g.dx, g.dy, true, scene.now);
      touched = true;
      sfx('tap');
      bars();
      return;
    }
    if (mode.type === 'pen') return;
    sfx('tap');
    if (drawerTab) {
      drawerTab = null;
      el.dataset.drawer = '';
      tools.querySelector('.farm-drawer')?.setAttribute('hidden', '');
      tools.querySelectorAll('.farm-tab.on').forEach((b) => b.classList.remove('on'));
    }
    switch (hitAt.type) {
      case 'item': {
        const item = farm.items.find((i) => i.id === hitAt.id);
        if (!item) return;
        scene.selected = { type: 'item', id: item.id } satisfies Sel;
        showActions();
        void onItem(item);
        return;
      }
      case 'node':
        scene.selected = { type: 'node', x: hitAt.x, y: hitAt.y };
        showActions();
        handWork(hitAt.x, hitAt.y);
        return;
      case 'worker': {
        const w = farm.workers.find((q) => q.id === hitAt.id);
        scene.selected = { type: 'worker', id: hitAt.id };
        showActions();
        if (w) void say(nameOf(WORKER.get(w.job)!));
        return;
      }
      case 'sale':
        scene.selected = { type: 'plot', plot: hitAt.plot };
        showActions();
        void say(t('farmLandPrice'));
        return;
      case 'tile': {
        // the floor of a pen: the pen itself is chosen
        const pen = penAt(pensOf(farm, scene.now), hitAt.x, hitAt.y);
        scene.selected = pen ? { type: 'pen', x: hitAt.x, y: hitAt.y } : null;
        showActions();
        return;
      }
      default:
        scene.selected = null;
        showActions();
    }
  }

  // ----- fingers -----

  const pointers = new Map<number, { x: number; y: number }>();
  let start: { x: number; y: number } | null = null;
  let moved = false;
  let pinch: { dist: number } | null = null;
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    const pt = local(e);
    pointers.set(e.pointerId, pt);
    if (dailyBox?.isConnected) {
      dailyBox.remove();
      setTimeout(pumpToasts, 250);
    }
    if (pointers.size === 1) {
      start = pt;
      moved = false;
      holdFired = false;
      clearHold();
      if (mode.type === 'play' && held && !careDrag) {
        // a tool that was picked up: the finger works with it (a plain tap works too)
        moved = true;
        startCare(held, e.pointerId, e.clientX, e.clientY, 'canvas');
        return;
      }
      if (mode.type === 'play' && !open) {
        // a hold on an animal pets it
        holdTimer = window.setTimeout(() => {
          holdTimer = 0;
          if (moved || pointers.size !== 1 || mode.type !== 'play' || open || careDrag) return;
          if (pinUnder(e.clientX, e.clientY) !== null) return;
          const hitAt = pick(scene, pt.x, pt.y);
          const item = hitAt.type === 'item' ? farm.items.find((i) => i.id === hitAt.id) : undefined;
          if (!item) return;
          if (canPet(farm, item.id)) {
            holdFired = true;
            petIt(item);
            // (the finger that then moves on carries the animal with it)
            armed = item;
            return;
          }
          if (!movable(item)) return;
          // a long press on anything else picks it up: it follows the finger and is put down where the finger lifts
          holdFired = true;
          liftItem(item, e.pointerId);
        }, 550);
      }
      if (mode.type === 'pen') {
        const tl = tileAt(cam, size, pt.x, pt.y);
        mode = { type: 'pen', a: tl, b: tl };
        penPreview();
      }
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y) };
      moved = true;
      clearHold();
      if (careDrag?.source === 'canvas') endCare(e.clientX, e.clientY, true);
    }
  });

  /** Picks a thing up under the finger: the ghost follows the finger until it lifts. */
  function liftItem(item: Placed, pointerId: number): void {
    dragLog.length = 0;
    logDrag(`lift ${item.kind} ${item.x},${item.y}`);
    beginMove(item);
    if (mode.type !== 'place') return;
    drag = { id: item.id, pointerId };
    moved = true;
    stage.classList.add('dragging');
    sfx('tap');
  }

  canvas.addEventListener('pointermove', (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const pt = local(e);
    pointers.set(e.pointerId, pt);
    if (careDrag && careDrag.source === 'canvas' && careDrag.pointerId === e.pointerId) {
      careMove(e.clientX, e.clientY);
      return;
    }
    if (drag && drag.pointerId === e.pointerId) {
      if (mode.type === 'place') {
        const f = fromScreen(cam, size, pt.x, pt.y);
        moveGhost(Math.floor(f.x), Math.floor(f.y), true);
        logDrag(`move ${Math.floor(f.x)},${Math.floor(f.y)} ${scene.ghost?.ok}`);
      }
      return;
    }
    if (armed && start && pointers.size === 1 && mode.type === 'play' && Math.hypot(pt.x - start.x, pt.y - start.y) >= 12) {
      const a = armed;
      armed = null;
      clearHold();
      liftItem(a, e.pointerId);
      return;
    }
    if (pendingFood && pendingFood.pointerId === e.pointerId && start && Math.hypot(pt.x - start.x, pt.y - start.y) >= 9 && pointers.size === 1) {
      const good = pendingFood.good;
      pendingFood = null;
      moved = true;
      clearHold();
      startCare('food', e.pointerId, e.clientX, e.clientY, 'canvas', good);
      return;
    }
    if (pointers.size >= 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const cx = (a.x + b.x) / 2;
      const cy = (a.y + b.y) / 2;
      cam = zoomAt(cam, size, cx, cy, dist / Math.max(1, pinch.dist));
      pinch.dist = dist;
      cam = pan(cam, (pt.x - prev.x) / 2, (pt.y - prev.y) / 2);
      return;
    }
    if (mode.type === 'pen' && mode.a && start) {
      mode = { type: 'pen', a: mode.a, b: tileAt(cam, size, pt.x, pt.y) };
      penPreview();
      moved = true;
      return;
    }
    if (!start) return;
    if (!moved && Math.hypot(pt.x - start.x, pt.y - start.y) < 9) return;
    moved = true;
    clearHold();
    cam = pan(cam, pt.x - prev.x, pt.y - prev.y);
  });

  const lift = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    const pt = local(e);
    pointers.delete(e.pointerId);
    clearHold();
    pendingFood = null;
    armed = null;
    if (drag && drag.pointerId === e.pointerId) {
      // the finger lets go: the thing is put down if it fits here; if not, it stays held, and the hint says so
      logDrag(`up ${e.type} ${pt.x},${pt.y}`);
      drag = null;
      stage.classList.remove('dragging');
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 0) start = null;
      // (the last little move of the finger may come with the lift itself)
      if (mode.type === 'place') {
        const f = fromScreen(cam, size, pt.x, pt.y);
        moveGhost(Math.floor(f.x), Math.floor(f.y), true);
      }
      if (mode.type === 'place' && scene.ghost?.ok) void commitPlace();
      else {
        sfx('oops');
        bars();
      }
      return;
    }
    if (careDrag && careDrag.source === 'canvas' && careDrag.pointerId === e.pointerId) {
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 0) start = null;
      return endCare(e.clientX, e.clientY);
    }
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0 && start) {
      const was = moved;
      start = null;
      if (mode.type === 'pen') {
        penPreview();
        bars();
        return;
      }
      if (!was && !holdFired) {
        const onPin = pinUnder(e.clientX, e.clientY);
        if (onPin !== null) pinTap(onPin);
        else tap(pt.x, pt.y);
      }
    }
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', (e) => {
    clearHold();
    pendingFood = null;
    armed = null;
    if (drag) {
      // (the thing stays held: the child taps where it should go, or the cross)
      logDrag('cancel');
      drag = null;
      stage.classList.remove('dragging');
      bars();
    }
    if (careDrag?.source === 'canvas') endCare(e.clientX, e.clientY, true);
    pointers.delete(e.pointerId);
    pinch = null;
    start = null;
  });
  // (a long press must not open the browser's menu, which would also cut the finger's events short)
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const pt = local(e as unknown as PointerEvent);
    cam = zoomAt(cam, size, pt.x, pt.y, Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  // ----- life on the farm -----

  const wanderIn = new Map<number, number>();
  /** (for the automatic tests) animals stand still, so that they can be tapped */
  let still = false;
  const runOf = (id: number): Run => {
    let r = scene.runs.get(id);
    if (!r) {
      r = newRun();
      scene.runs.set(id, r);
    }
    return r;
  };

  function advance(dt: number): void {
    scene.t += dt;
    scene.now = Date.now();
    // animals take a little walk now and then, inside their pens
    for (const item of farm.items) {
      const k = KIND.get(item.kind)!;
      if (!(k.size || k.eats)) continue;
      let m = scene.movers.get(item.id);
      if (!m) {
        m = { x: item.x, y: item.y, dir: 1, walking: false, working: 0 };
        scene.movers.set(item.id, m);
      }
      const dx = item.x - m.x;
      const dy = item.y - m.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.02) {
        const step = Math.min(dist, 1.5 * dt);
        m.x += (dx / dist) * step;
        m.y += (dy / dist) * step;
        const sx = dx - dy;
        if (Math.abs(sx) > 0.05) m.dir = sx > 0 ? 1 : -1;
        m.walking = true;
      } else {
        m.x = item.x;
        m.y = item.y;
        m.walking = false;
        const left = (wanderIn.get(item.id) ?? 1 + Math.random() * 4) - (still ? 0 : dt);
        if (left <= 0) {
          const to = k.id === 'bees' ? null : wander(farm, item, scene.now, Math.random);
          if (to && Math.random() < 0.8) {
            item.x = to.x;
            item.y = to.y;
            dirty = true;
          }
          wanderIn.set(item.id, 2 + Math.random() * 5);
        } else wanderIn.set(item.id, left);
      }
    }
    // the workers
    for (const w of farm.workers) {
      const run = runOf(w.id);
      const events = stepWorker(farm, w, run, dt, scene.now);
      let m = scene.movers.get(w.id);
      if (!m) {
        m = { x: w.x, y: w.y, dir: 1, walking: false, working: 0 };
        scene.movers.set(w.id, m);
      }
      m.x = w.x;
      m.y = w.y;
      m.walking = Boolean(run.task && run.task.path.length);
      const sx = run.face.x - run.face.y;
      if (sx !== 0) m.dir = sx > 0 ? 1 : -1;
      m.working = run.task && !run.task.path.length ? run.work / STROKE : 0;
      for (const ev of events) {
        dirty = true;
        if (ev.type === 'swing') {
          scene.bump.set(key(ev.at.x, ev.at.y), 0.4);
        } else if (ev.type === 'mat') {
          floatAt(ev.at.x, ev.at.y, `+${ev.n}`, MAT.get(ev.mat)!.pic);
          sfx('stroke');
        } else if (ev.type === 'good') floatAt(ev.at.x, ev.at.y, `+${ev.n}`, GOOD.get(ev.good)!.pic);
        else if (ev.type === 'water') floatAt(ev.at.x, ev.at.y, undefined, 'droplet');
        else floatAt(ev.at.x, ev.at.y, undefined, 'red-heart');
      }
      if (events.length) bars();
    }
    for (const [id, left] of scene.bump) {
      if (left - dt <= 0) scene.bump.delete(id);
      else scene.bump.set(id, left - dt);
    }
    scene.fx = scene.fx.filter((f) => scene.t - f.born < f.life);
    scene.cam = cam;
  }

  /** (the picture is drawn again at once when something that is not in the picture's state changed: the pictures that come in late, the screen that is shown again) */
  let dirtyPicture = true;
  let drawnAt = 0;
  let lastSig = '';
  const CALM_MS = 100;
  /** (for the tests: "always" draws every frame, as before) */
  const lazyDraw = (): boolean => {
    try {
      return localStorage.getItem('leerland-draw') !== 'always';
    } catch {
      return true;
    }
  };
  const perf = { frames: 0, skipped: 0, ms: 0 };
  let last = performance.now();
  let frame = 0;
  let sinceSave = 0;
  function loop(now: number): void {
    if (disposed) return;
    frame = requestAnimationFrame(loop);
    // thirty pictures a second are plenty, and kinder to a slow tablet
    if (now - last < 30) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (document.hidden) return;
    advance(dt);
    sinceSave += dt;
    if (dirty && sinceSave > 8) {
      sinceSave = 0;
      void save();
      celebrate();
    }
    // When nothing moves (no finger, nothing walking, no little show, the picture where it was) only the soft swaying of the plants and
    // animals is left, and ten pictures a second show that as well as thirty do: a tablet that is not asked to draw it all again sits cooler.
    const sig = `${cam.x}|${cam.y}|${cam.zoom}|${size.w}|${size.h}|${mode.type}|${scene.selected ? JSON.stringify(scene.selected) : ''}|${scene.ghost ? 1 : 0}${scene.group ? 1 : 0}${scene.pen ? 1 : 0}`;
    const calm = mode.type === 'play' && pointers.size === 0 && !careDrag && scene.fx.length === 0 && scene.bump.size === 0 && !dirtyPicture
      && ![...scene.movers.values()].some((m) => m.walking || m.working > 0);
    if (!(calm && sig === lastSig && now - drawnAt < CALM_MS && lazyDraw())) {
      const t0 = performance.now();
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(g, scene);
      perf.frames++;
      perf.ms += performance.now() - t0;
      drawnAt = now;
      lastSig = sig;
      dirtyPicture = false;
    } else perf.skipped++;
    syncPins();
  }
  whenPictureLoads(() => {
    dirtyPicture = true;
  });

  const leaving = () => {
    if (dirty) void save();
  };
  window.addEventListener('pagehide', leaving);
  document.addEventListener('visibilitychange', leaving);

  // ----- start -----

  bars();
  resize();
  frame = requestAnimationFrame(loop);
  if (!farm.welcomed) {
    farm.welcomed = true;
    dirty = true;
    void save();
    void say([t('farmWelcome'), t('farmChop')], { after: true });
  } else if (awayTotal > 0) {
    toast('away', pic('construction-worker', 'toast-pic'), ...(['wood', 'stone', 'clay'] as const).filter((m) => away[m] > 0).map((m) => h('span', { class: 'mat-cost' }, farmPic(MAT.get(m)!.pic), `+${away[m]}`)));
    void say(t('farmWelcomeBack'), { after: true });
  }
  dirty = true;
  celebrate();
  if (farm.welcomed) setTimeout(() => (disposed ? undefined : dailyToast()), 900);

  hook().farm = () => ({
    mode: mode.type,
    placing: mode.type === 'place' ? mode.kind.id : null,
    group: scene.group ? { ids: [...scene.group.ids], dx: scene.group.dx, dy: scene.group.dy, ok: scene.group.ok, step: mode.type === 'multi' ? mode.step : null } : null,
    water: farm.water,
    xp: farm.xp,
    level: farmLevel(farm),
    stars: totalHave(p),
    plots: [...farm.plots],
    goods: { ...farm.goods },
    mats: { ...farm.mats },
    room: storeRoom(farm),
    shed: { ...farm.shed },
    items: farm.items.map((i) => ({ ...i, thirst: thirst(i), growing: growing(i) })),
    workers: farm.workers.map((w) => ({ ...w, reason: scene.runs.get(w.id)?.reason ?? null, busy: Boolean(scene.runs.get(w.id)?.task) })),
    pens: pensOf(farm, Date.now()).map((q: Pen) => ({ tiles: q.tiles.length, floor: [...q.tiles], capacity: q.capacity, used: q.used, animals: q.animals })),
    orders: farm.orders.map((o) => ({ ...o, ready: canDeliver(farm, o) })),
    jobs: farm.jobs.map((j) => ({ ...j })),
    stats: { ...farm.stats },
    owned: Object.keys(farm.owned),
    selected: scene.selected,
    needs: (() => {
      const it = scene.selected?.type === 'item' ? farm.items.find((i) => i.id === (scene.selected as { id: number }).id) : undefined;
      return it ? needsOf(farm, it, Date.now()).map((n) => ({ id: n.id, state: n.state, fix: n.fix.type })) : null;
    })(),
    lastMove: lastMove ? { ids: [...lastMove.ids], dx: lastMove.dx, dy: lastMove.dy } : null,
    hint: (modeBar.querySelector('.mode-what') as HTMLElement | null)?.dataset.hint ?? null,
    dragging: drag ? drag.id : null,
    dragLog: [...dragLog],
    ghost: scene.ghost ? { x: scene.ghost.x, y: scene.ghost.y, ok: scene.ghost.ok } : null,
    zoom: cam.zoom,
    landPrice: plotCost(farm),
    forSale: plotsForSale(farm),
    away,
    held,
    petted,
    perf: { ...perf },
    daily: farm.daily ? { day: farm.daily.day, ids: [...farm.daily.ids], paid: [...farm.daily.paid], bonus: farm.daily.bonus, rows: taskRows(farm).map((r) => ({ id: r.task.id, have: r.have, need: r.need, done: r.done })) } : null,
    life: farm.life ? { ...farm.life } : null,
    today: today(),
    pins: pinList.map((p) => ({ key: p.key, id: p.id, kind: p.kind })),
    flights: { ...flights },
    steps: stepsOf(farm).map((st) => ({ id: st.id, done: st.done })),
    stepsShown: !steps.hidden,
    drawer: drawerTab,
    lastTool: { ...lastTool },
    stashOpen,
  });
  /** For the automatic tests: where a tile is on the screen (page pixels), and a way to let time pass faster. */
  hook().farmApi = {
    screenOf: (tx: number, ty: number) => {
      const r = canvas.getBoundingClientRect();
      const s = toScreen(cam, size, tx + 0.5, ty + 0.5);
      return { x: r.left + s.x, y: r.top + s.y };
    },
    step: (seconds: number) => {
      for (let i = 0; i < seconds * 10; i++) advance(0.1);
      bars();
    },
    look: (tx: number, ty: number, zoom = 1) => {
      const c = toScreen({ x: 0, y: 0, zoom }, { w: 0, h: 0 }, tx + 0.5, ty + 0.5);
      cam = { x: c.x, y: c.y, zoom: clampZoom(zoom) };
    },
    nodeNear: (tx: number, ty: number, kindWanted: string) => {
      for (let r = 0; r < 40; r++) for (let x = tx - r; x <= tx + r; x++) for (let y = ty - r; y <= ty + r; y++) if (nodeAt(farm, x, y, Date.now()) === kindWanted) return { x, y };
      return null;
    },
    sizeOf: (kindId: string) => ({ w: kind(kindId).w, h: kind(kindId).h }),
    fitsAt: (kindId: string, x: number, y: number, ignore?: number) => (ignore !== undefined ? canMove(farm, ignore, x, y, Date.now()) : fits(farm, kind(kindId), x, y, undefined, Date.now())),
    /** (for the tests) the checklist of a thing, and the ready pen for a kind */
    needsOf: (id: number) => needsOf(farm, farm.items.find((i) => i.id === id)!, Date.now()).map((n) => ({ id: n.id, state: n.state, fix: n.fix.type, have: n.have, used: n.used, cap: n.cap })),
    readyOffer: (kindId: string) => {
      const o = readyPenOffer(farm, kind(kindId), coins('animal'), Date.now(), priceOf(farm, kind(kindId)));
      return { check: o.check, total: o.total, penStars: o.penStars, wood: o.wood, inner: o.inner, at: o.pen ? o.pen.a : null };
    },
    owned: (x: number, y: number) => farm.plots.includes(plotOf(x, y)),
    wild: (x: number, y: number) => wildKind(farm.seed, x, y),
    itemAt: (x: number, y: number) => itemAt(farm, x, y)?.id ?? null,
    roomOf: (id: number) => roomOf(farm.items.find((i) => i.id === id)!),
    save: () => save(),
    /** (for the tests) what is under a page position */
    hitAt: (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      const hitAt = pick(scene, x - r.left, y - r.top);
      return hitAt.type === 'item' ? { type: 'item', id: hitAt.id, kind: farm.items.find((i) => i.id === hitAt.id)?.kind } : hitAt;
    },
    /** (for the tests) pretend it is another day: new tasks and the job of that day */
    setDay: (n: number | null) => {
      dayOverride = n;
      fillJobs(farm, ctx, Math.random, today());
      bars();
    },
    still: (on: boolean) => {
      still = on;
    },
  };

  return {
    el,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      watcher?.disconnect();
      window.removeEventListener('pagehide', leaving);
      document.removeEventListener('visibilitychange', leaving);
      if (dirty) void save();
      close();
      delete hook().farm;
      delete hook().farmApi;
    },
  };
}
