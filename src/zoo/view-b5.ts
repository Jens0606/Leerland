// The parts of the zoo screen that belong to batch 5: the Zoo extras page (reached from the animal book, the land tool and the cards of the shop, the train and the
// hospital) with the shop, the night safari, the train, zones, themes and decorations, the ambience, tours, the hospital's levels and the habitats game.
// Built from the zoo and a few hooks of the screen (see PanelCtx and B5Hooks). Everything is shown and nothing is spoken (no new voice clips).
import { saveRound } from '../db';
import { farmRound } from '../farm/store';
import { lang, ui, type UiKey } from '../i18n';
import { normChallenge } from '../levels';
import { musicState } from '../music';
import { sfx, sfxOn } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { previewAmbience } from './ambience';
import { dayNumber, noteLearning } from './bonus';
import { MUSIC_STYLES, SKINS, SOUVENIRS, TOUR_STOPS, ZONE_THEMES, priceBounds, type Souvenir } from './b5-state';
import {
  SAFARI, SKIN_COST, TRAIN_CAP, buyHospital, buySafari, careWard, chooseSkin, hasShop, nextPlots, nightKinds, penOf, priceTone, profitOf,
  releaseWard, safariLevel, salesTotal, setShopPrice, setTourPrice, setTrainFee, setZone, shopPrice, stopsOf, toggleStop, tourable, tourPrice, trainCount, zoneCost, zoneName, zoneReport, type B5Ev,
} from './b5';
import { HOSP, MAX_HOSP, bedsOf, hasHeli, healMult, hospLevel } from './b5-hosp';
import { ITEM } from './catalogue';
import { cardOf } from './cards';
import { speciesOf } from './data';
import { dollarsFor } from './economy';
import { NIGHT_LAMPS, nightNeeds, setNight, setNightPrice } from './hours';
import { layoutOf } from './layout';
import type { PanelCtx } from './panels';
import { earnPoints } from './view-b4';
import { stagePicture } from './view-b3';
import { habitatRound, habitatStars, HAB_ROUNDS, PAIRS_PER_ROUND, type HabRound } from './b5-quiz';
import { analyse } from './sim';
import { RESCUE } from './rescue';
import type { Species, Zoo } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);

export interface B5Hooks {
  /** opens the build menu on a tab (`shops`, `fun`, `scenery`, `comfort`) */
  openBuild(cat: string): void;
  /** the land tool (buying a plot of land) */
  startLand(): void;
  floatAt(x: number, y: number, text: string, colour?: string): void;
  burst(x: number, y: number, n?: number): void;
  /** the ambience was changed: start, change or stop the sound */
  applyMusic(): void;
  /** the helicopter flies across the picture */
  heli(): void;
  /** the dollars were added */
  paid(n: number): void;
}

const SOUV_NAME: Record<Souvenir['id'], UiKey> = { plush: 'b5SouvPlush', postcard: 'b5SouvCard', snack: 'b5SouvSnack', shirt: 'b5SouvShirt' };
const ZONE_NAME: Record<string, UiKey> = { savanna: 'b5ZoneSavanna', jungle: 'b5ZoneJungle', arctic: 'b5ZonePolar', ocean: 'b5ZoneOcean', forest: 'b5ZoneForest', desert: 'b5ZoneDesert', wetland: 'b5ZoneWetland' };
export const ZONE_COLOUR: Record<string, string> = { savanna: '#e0a030', jungle: '#2e9a4a', arctic: '#5aa8e8', ocean: '#2a6ac8', forest: '#5a8a3a', desert: '#d8a860', wetland: '#3aa8a0' };
const ZONE_PIC: Record<string, string> = { savanna: 'giraffe', jungle: 'monkey', arctic: 'polar-bear', ocean: 'tropical-fish', forest: 'deciduous-tree', desert: 'camel', wetland: 'frog' };
export const zoneLabel = (theme: string): string => ui(ZONE_NAME[theme] ?? 'b5ZoneSavanna');
const SKIN_NAME: Record<string, UiKey> = { classic: 'b5SkinClassic', jungle: 'b5SkinJungle', winter: 'b5SkinWinter', fairground: 'b5SkinFair' };
const SKIN_COLOUR: Record<string, string> = { classic: '#80b957', jungle: '#2e9a4a', winter: '#bcd8f4', fairground: '#f08a6a' };
const STYLE_NAME: Record<string, UiKey> = { birds: 'b5MusBirds', crickets: 'b5MusCrickets', stream: 'b5MusStream', savanna: 'b5MusSavanna', fair: 'b5MusFair' };
const STYLE_PIC: Record<string, string> = { birds: 'bird', crickets: 'cricket', stream: 'water-wave', savanna: 'sun', fair: 'circus-tent' };

/** Puts the children in (the ones that are null are left out). */
function fill(el: HTMLElement, ...kids: Array<Node | string | null | undefined | false>): void {
  el.replaceChildren(...kids.filter((k): k is Node | string => Boolean(k)));
}

/** A row with a minus button, a value and a plus button. */
function stepper(id: string, value: string, canDown: boolean, canUp: boolean, down: () => void, up: () => void): HTMLElement {
  const dn = button('round b5-step', down, '−');
  dn.dataset.action = `${id}-down`;
  dn.setAttribute('aria-label', '−');
  dn.disabled = !canDown;
  const upB = button('round b5-step', up, '+');
  upB.dataset.action = `${id}-up`;
  upB.setAttribute('aria-label', '+');
  upB.disabled = !canUp;
  return h('div', { class: 'b5-stepper', 'data-id': id }, dn, h('strong', { class: 'b5-step-value', 'data-value': value }, value), upB);
}

function toastBuy(ctx: PanelCtx, ok: boolean, why: string | null, what: string): void {
  if (ok) { sfx('win'); ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), what); }
  else { sfx('oops'); ctx.toast('zoo-no', pic(why === 'money' ? 'money-with-wings' : 'prohibited', 'toast-pic'), why === 'money' ? ui('b5NoMoney') : why === 'max' ? ui('b5AtMax') : ui('b5CannotNow')); }
}

type Open = (ctx: PanelCtx, hooks: B5Hooks) => void;

// ----- the Zoo extras page -----

interface Tile { id: string; pic: string; title: UiKey; line: (zoo: Zoo) => string; open: Open }

export function extrasPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const tiles: Tile[] = [
    { id: 'shop', pic: 'teddy-bear', title: 'b5ShopTitle', line: (z) => (hasShop(z) ? ui('b5ShopLine', { n: z.extra.b5.shop.todayN }) : ui('b5ShopLineNone')), open: shopPanel },
    { id: 'safari', pic: 'crescent-moon', title: 'b5SafariTitle', line: (z) => ui('b5SafariLine', { n: safariLevel(z) }), open: safariPanel },
    { id: 'train', pic: 'locomotive', title: 'b5TrainTitle', line: (z) => ui('b5TrainLine', { n: trainCount(z), all: TRAIN_CAP }), open: trainPanel },
    { id: 'zones', pic: 'world-map', title: 'b5ZonesTitle', line: (z) => ui('b5ZonesLine', { n: Object.keys(z.extra.b5.zones).length, all: z.land.length }), open: zonesPanel },
    { id: 'themes', pic: 'artist-palette', title: 'b5ThemesTitle', line: (z) => ui(SKIN_NAME[z.extra.b5.skin] ?? 'b5SkinClassic'), open: themesPanel },
    { id: 'music', pic: 'musical-notes', title: 'b5MusicTitle', line: (z) => (z.extra.b5.music.on ? ui(STYLE_NAME[z.extra.b5.music.style] ?? 'b5MusBirds') : ui('b5Off')), open: musicPanel },
    { id: 'tours', pic: 'megaphone', title: 'b5ToursTitle', line: (z) => ui('b5ToursLine', { n: z.extra.b5.tour.given }), open: toursPanel },
    { id: 'hospital', pic: 'hospital', title: 'b5HospTitle', line: (z) => ui('b5HospLine', { n: hospLevel(z) }), open: hospitalPanel },
    { id: 'habitats', pic: 'globe-showing-europe-africa', title: 'b5HabTitle', line: (z) => (z.extra.b5.habitat.best ? ui('b5HabBest', { n: z.extra.b5.habitat.best }) : ui('b5HabNew')), open: habitatPanel },
  ];
  const grid = h('div', { class: 'b5-tiles' }, ...tiles.map((tl) => {
    const b = button('b5-tile', () => tl.open(ctx, hooks), pic(tl.pic, 'b5-tile-pic'), h('strong', {}, ui(tl.title)), h('small', {}, tl.line(zoo)));
    b.dataset.tile = tl.id;
    return b;
  }));
  ctx.panel('zoo-b5 zoo-b5-hub zoo-tall', ui('b5Title'), [], h('p', { class: 'panel-note' }, ui('b5Help')), h('div', { class: 'zoo-scroll' }, grid));
}

const backBtn = (ctx: PanelCtx, hooks: B5Hooks): HTMLButtonElement => {
  const b = button('pill act b5-back', () => extrasPanel(ctx, hooks), h('span', {}, `← ${ui('b5Back')}`));
  b.dataset.action = 'b5-back';
  return b;
};

// ----- the zoo shop -----

export function shopPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-shop' });
  const draw = (): void => {
    const sh = zoo.extra.b5.shop;
    const rows = SOUVENIRS.map((s) => {
      const price = shopPrice(zoo, s.id);
      const [lo, hi] = priceBounds(s);
      const profit = profitOf(s, price);
      const tone = priceTone(s, price);
      return h('div', { class: 'b5-souv', 'data-souv': s.id, 'data-price': price, 'data-cost': s.cost, 'data-profit': profit },
        pic(s.pic, 'b5-souv-pic'),
        h('div', { class: 'b5-souv-what' }, h('strong', {}, ui(SOUV_NAME[s.id])), h('small', { class: 'dim' }, ui('b5Cost', { n: money(s.cost) })), h('small', { class: `b5-tone ${tone}` }, ui(tone === 'low' ? 'b5ToneLow' : tone === 'high' ? 'b5ToneHigh' : 'b5ToneFair')),
          h('small', { class: 'dim' }, ui('b5Sold', { n: sh.sold[s.id] ?? 0 }))),
        h('div', { class: 'b5-souv-price' },
          stepper(`price-${s.id}`, money(price), price > lo, price < hi, () => { setShopPrice(zoo, s.id, price - 1); ctx.touched(); draw(); }, () => { setShopPrice(zoo, s.id, price + 1); ctx.touched(); draw(); }),
          h('small', { class: `b5-profit ${profit > 0 ? 'gain' : 'zero'}`, 'data-profit': profit }, ui('b5Profit', { n: money(profit) }), ` = ${money(price)} − ${money(s.cost)}`)));
    });
    const build = hasShop(zoo) ? null : h('div', { class: 'b5-need' }, h('p', { class: 'panel-note' }, ui('b5ShopNone')), (() => { const b = button('pill primary', () => { ctx.close(); hooks.openBuild('shops'); }, pic('hammer-and-wrench'), h('span', {}, ui('b5ShopBuild'))); b.dataset.action = 'shop-build'; return b; })());
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5ShopHelp')),
      build,
      h('div', { class: 'b5-souvs' }, ...rows),
      h('div', { class: 'zoo-facts b5-totals' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'today' }, h('span', {}, ui('b5SoldToday')), h('strong', {}, `${sh.todayN} · ${money(sh.todayProfit)}`)),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'total' }, h('span', {}, ui('b5SoldTotal')), h('strong', {}, String(salesTotal(zoo)))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'profit' }, h('span', {}, ui('b5ProfitTotal')), h('strong', {}, money(sh.profit)))));
  };
  ctx.panel('zoo-b5 zoo-b5-shop zoo-tall', ui('b5ShopTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- the night safari -----

export function safariPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-safari' });
  const draw = (): void => {
    const need = nightNeeds(zoo);
    const lvl = safariLevel(zoo);
    const x = zoo.extra;
    const tick = (ok: boolean, text: string, extra = ''): HTMLElement => h('li', { class: `b5-need-row ${ok ? 'ok' : 'no'}`, 'data-ok': ok ? 1 : 0 }, h('span', { class: 'goal-mark' }, ok ? '✓' : '·'), h('span', {}, text), extra ? h('small', { class: 'dim' }, extra) : null);
    const night = nightKinds(zoo);
    const on = button(`pill act ${x.night ? 'on' : ''}`.trim(), () => { setNight(zoo, !x.night); ctx.touched(); sfx('tap'); draw(); }, pic('crescent-moon'), h('span', {}, x.night ? ui('b5SafariOn') : ui('b5SafariOff')));
    on.dataset.action = 'safari-toggle';
    on.setAttribute('aria-pressed', String(x.night));
    const next = lvl < SAFARI.length - 1 ? SAFARI[lvl + 1] : null;
    const buy = next ? button(`pill primary ${zoo.dollars < next.cost ? 'dim' : ''}`.trim(), () => {
      const r = buySafari(zoo);
      toastBuy(ctx, r.ok, r.ok ? null : r.why, ui('b5SafariBought', { n: safariLevel(zoo) }));
      if (r.ok) { ctx.touched(); ctx.bars(); }
      draw();
    }, pic('sparkles'), h('span', {}, ui('b5SafariBuy', { n: lvl + 1, cost: money(next.cost) }))) : null;
    if (buy) buy.dataset.action = 'safari-buy';
    const levels = SAFARI.map((s, i) => h('li', { class: `b5-level ${i <= lvl ? 'got' : ''} ${i === lvl + 1 ? 'next' : ''}`.trim(), 'data-level': i },
      h('strong', {}, ui(i === 0 ? 'b5SafariL0' : i === 1 ? 'b5SafariL1' : 'b5SafariL2')),
      h('small', {}, i === 0 ? ui('b5SafariE0') : ui('b5SafariE', { guests: Math.round((s.share - 1) * 100), ticket: Math.round((s.worth - 1) * 100) }))));
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5SafariHelp')),
      h('ul', { class: 'b5-needs' },
        tick(need.building, ui('b5SafariBuilding')),
        tick(need.lamps >= need.need, ui('b5SafariLamps', { n: Math.min(need.lamps, NIGHT_LAMPS), all: NIGHT_LAMPS })),
        tick(need.time, ui('b5SafariTime'))),
      h('div', { class: 'b5-row' }, on, h('div', { class: 'b5-ticket' }, h('span', {}, ui('b5NightTicket')),
        stepper('night-price', money(x.nightPrice), x.nightPrice > 0, x.nightPrice < 100, () => { setNightPrice(zoo, x.nightPrice - 1); ctx.touched(); draw(); }, () => { setNightPrice(zoo, x.nightPrice + 1); ctx.touched(); draw(); }))),
      h('h3', { class: 'zoo-sub' }, ui('b5SafariAwake')),
      night.length
        ? h('div', { class: 'b5-awake', 'data-n': night.length }, ...night.slice(0, 8).map((id) => { const sp = speciesOf(id); return sp ? h('span', { class: 'b4-trip-sp', title: spName(sp) }, stagePicture(sp, 'adult', 48), h('small', {}, spName(sp))) : null; }))
        : h('p', { class: 'panel-note', 'data-n': 0 }, ui('b5SafariNoneAwake')),
      h('h3', { class: 'zoo-sub' }, ui('b5SafariLevels')),
      h('ul', { class: 'b5-levels', 'data-level': lvl }, ...levels),
      buy);
  };
  ctx.panel('zoo-b5 zoo-b5-safari zoo-tall', ui('b5SafariTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- the zoo train -----

export function trainPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-train' });
  const draw = (): void => {
    const b = zoo.extra.b5;
    const full = trainCount(zoo) >= TRAIN_CAP;
    const build = button(`pill primary ${full ? 'dim' : ''}`.trim(), () => { if (full) { sfx('oops'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b5TrainCap')); return; } ctx.close(); hooks.openBuild('fun'); }, pic('locomotive'), h('span', {}, ui('b5TrainBuild')));
    build.dataset.action = 'train-build';
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5TrainHelp')),
      h('div', { class: 'b5-row' }, h('strong', { class: 'b5-count', 'data-n': trainCount(zoo) }, ui('b5TrainLine', { n: trainCount(zoo), all: TRAIN_CAP })), build),
      h('div', { class: 'b5-row b5-fee' }, h('span', {}, ui('b5TrainFee')),
        stepper('train-fee', money(b.trainFee), b.trainFee > 1, b.trainFee < 10, () => { setTrainFee(zoo, b.trainFee - 1); ctx.touched(); draw(); }, () => { setTrainFee(zoo, b.trainFee + 1); ctx.touched(); draw(); })),
      h('p', { class: 'zoo-sub' }, ui('b5TrainFeeHint')),
      h('div', { class: 'zoo-facts' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'rides' }, h('span', {}, ui('b5Rides')), h('strong', {}, String(b.rides))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'ride-dollars' }, h('span', {}, ui('b5RideDollars')), h('strong', {}, money(b.rideDollars)))));
  };
  ctx.panel('zoo-b5 zoo-b5-train', ui('b5TrainTitle'), [], backBtn(ctx, hooks), body);
  draw();
}

// ----- zones -----

export function zonesPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-zones' });
  const draw = (): void => {
    const L = layoutOf(zoo);
    const an = analyse(zoo);
    const rep = zoneReport(zoo, L, an.byEx);
    const prices = nextPlots(zoo);
    const land = button('pill primary', () => { ctx.close(); hooks.startLand(); }, pic('zoo-land'), h('span', {}, ui('b5ZoneLand', { cost: money(prices[0]) })));
    land.dataset.action = 'zone-land';
    const list = zoo.land.slice(0, 40).map((key, i) => {
      const theme = zoo.extra.b5.zones[key] ?? '';
      const row = rep.rows.find((r) => r.key === key);
      const chips = [...ZONE_THEMES].map((th) => {
        const b = button(`pill act b5-zone-chip ${th === theme ? 'on' : ''}`.trim(), () => {
          const r = setZone(zoo, key, th);
          toastBuy(ctx, r.ok, r.ok ? null : r.why, ui('b5ZoneSet', { n: i + 1, name: zoneLabel(th) }));
          if (r.ok) { ctx.touched(); ctx.bars(); }
          draw();
        }, pic(ZONE_PIC[th] ?? 'paw-prints'), h('span', {}, zoneLabel(th)));
        b.dataset.zone = key;
        b.dataset.theme = th;
        return b;
      });
      const clear = theme ? button('pill act', () => { setZone(zoo, key, null); ctx.touched(); draw(); }, h('span', {}, ui('b5ZoneClear'))) : null;
      if (clear) { clear.dataset.action = 'zone-clear'; clear.dataset.zone = key; }
      return h('div', { class: `b5-zone ${theme ? 'themed' : ''}`.trim(), 'data-zone': key, 'data-theme': theme, 'data-match': row?.match ?? 0, 'data-pens': row?.pens ?? 0 },
        h('div', { class: 'b5-zone-head' }, h('strong', {}, ui('b5ZoneN', { n: zoneName(zoo, key) })), theme ? h('span', { class: 'b5-zone-tag', style: `background:${ZONE_COLOUR[theme]}` }, zoneLabel(theme)) : h('small', { class: 'dim' }, ui('b5ZoneNone')),
          row ? h('small', { class: 'dim' }, ui('b5ZoneMatch', { a: row.match, n: row.pens })) : null, clear),
        h('div', { class: 'b5-zone-chips' }, ...chips));
    });
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5ZonesHelp')),
      h('div', { class: 'zoo-facts' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'bonus', 'data-bonus': Math.round((rep.mult - 1) * 100) }, h('span', {}, ui('b5ZoneBonus')), h('strong', {}, `+${Math.round((rep.mult - 1) * 100)}%`)),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'next-zone' }, h('span', {}, ui('b5ZoneCost')), h('strong', {}, money(zoneCost(zoo))))),
      h('div', { class: 'b5-row' }, land, h('small', { class: 'dim b5-plots' }, ui('b5ZonePlots', { a: money(prices[0]), b: money(prices[1]), c: money(prices[2]) }))),
      h('div', { class: 'b5-zone-list' }, ...list));
  };
  ctx.panel('zoo-b5 zoo-b5-zones zoo-tall', ui('b5ZonesTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- themes and decorations -----

export function themesPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-themes' });
  const draw = (): void => {
    const b = zoo.extra.b5;
    const tiles = SKINS.map((id) => {
      const owned = b.skins.includes(id);
      const cost = SKIN_COST[id] ?? 0;
      const on = b.skin === id;
      const t = button(`b5-skin ${on ? 'on' : ''} ${!owned && zoo.dollars < cost ? 'short' : ''}`.trim(), () => {
        const r = chooseSkin(zoo, id);
        toastBuy(ctx, r.ok, r.ok ? null : r.why, ui('b5SkinSet', { name: ui(SKIN_NAME[id]) }));
        if (r.ok) { ctx.touched(); ctx.bars(); }
        draw();
      }, h('span', { class: 'b5-swatch', style: `background:${SKIN_COLOUR[id]}` }), h('strong', {}, ui(SKIN_NAME[id])), h('small', {}, on ? ui('b5SkinOn') : owned ? ui('b5SkinOwned') : money(cost)));
      t.dataset.skin = id;
      t.dataset.state = on ? 'on' : owned ? 'owned' : 'buy';
      return t;
    });
    const count = (tag: string): number => zoo.items.filter((i) => ITEM.get(i.kind)?.tag === tag).length;
    const decor = (kinds: string[]): number => zoo.items.filter((i) => kinds.includes(i.kind)).length;
    const shortcut = (cat: string, key: UiKey, pn: string): HTMLButtonElement => { const s = button('pill act', () => { ctx.close(); hooks.openBuild(cat); }, pic(pn), h('span', {}, ui(key))); s.dataset.action = `decor-${cat}`; return s; };
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5ThemesHelp')),
      h('div', { class: 'b5-skins' }, ...tiles),
      h('h3', { class: 'zoo-sub' }, ui('b5DecorTitle')),
      h('p', { class: 'panel-note' }, ui('b5DecorHelp')),
      h('div', { class: 'zoo-facts b5-decor-facts' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'lamps' }, h('span', {}, ui('b5DecorLamps')), h('strong', {}, String(count('lamp')))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'statues' }, h('span', {}, ui('b5DecorStatues')), h('strong', {}, String(decor(['statue-lion', 'statue-elephant', 'statue-giraffe', 'statue-penguin'])))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'flowers' }, h('span', {}, ui('b5DecorFlowers')), h('strong', {}, String(decor(['flower-bed', 'flower-bed-round', 'flower-tulips'])))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'signs' }, h('span', {}, ui('b5DecorSigns')), h('strong', {}, String(count('sign'))))),
      h('div', { class: 'b5-row' }, shortcut('scenery', 'b5DecorOpenScenery', 'tulip'), shortcut('comfort', 'b5DecorOpenComfort', 'red-paper-lantern')));
  };
  ctx.panel('zoo-b5 zoo-b5-themes zoo-tall', ui('b5ThemesTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- the ambience -----

export function musicPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-music' });
  const draw = (): void => {
    const m = zoo.extra.b5.music;
    const muted = !musicState().enabled || !sfxOn();
    const toggle = button(`pill primary big ${m.on ? 'on' : ''}`.trim(), () => { m.on = !m.on; ctx.touched(); hooks.applyMusic(); draw(); }, pic(m.on ? 'speaker-high-volume' : 'muted-speaker'), h('span', {}, m.on ? ui('b5MusicOn') : ui('b5MusicOff')));
    toggle.dataset.action = 'music-toggle';
    toggle.setAttribute('aria-pressed', String(m.on));
    const styles = MUSIC_STYLES.map((id) => {
      const b = button(`pill act ${m.style === id ? 'on' : ''}`.trim(), () => { m.style = id; ctx.touched(); previewAmbience(id); hooks.applyMusic(); draw(); }, pic(STYLE_PIC[id]), h('span', {}, ui(STYLE_NAME[id])));
      b.dataset.style = id;
      return b;
    });
    const vols = [1, 2, 3].map((v) => {
      const b = button(`pill act ${m.vol === v ? 'on' : ''}`.trim(), () => { m.vol = v; ctx.touched(); previewAmbience(m.style); hooks.applyMusic(); draw(); }, h('span', {}, ui(v === 1 ? 'b5VolSoft' : v === 2 ? 'b5VolMid' : 'b5VolLoud')));
      b.dataset.vol = String(v);
      return b;
    });
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5MusicHelp')),
      toggle,
      muted ? h('p', { class: 'panel-note b5-muted', 'data-muted': 1 }, pic('muted-speaker', 'note-pic'), ui('b5MusicMuted')) : null,
      h('h3', { class: 'zoo-sub' }, ui('b5MusicStyle')),
      h('div', { class: 'zoo-groups b5-styles' }, ...styles),
      h('h3', { class: 'zoo-sub' }, ui('b5MusicVolume')),
      h('div', { class: 'zoo-groups b5-vols' }, ...vols));
  };
  ctx.panel('zoo-b5 zoo-b5-music', ui('b5MusicTitle'), [], backBtn(ctx, hooks), body);
  draw();
}

// ----- tours -----

export function toursPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-tours' });
  const draw = (): void => {
    const L = layoutOf(zoo);
    const an = analyse(zoo);
    const t = zoo.extra.b5.tour;
    const guides = zoo.staff.filter((s) => s.kind === 'guide').length;
    const stops = stopsOf(zoo, L, an.byEx);
    const pens = L.exhibits.filter((ex) => (an.byEx.get(ex.id)?.length ?? 0) > 0);
    const onRoute = t.route.map((tile) => penOf(L, tile));
    const penRows = pens.map((ex) => {
      const all = an.byEx.get(ex.id) ?? [];
      const sp = speciesOf(all[0]?.sp ?? '');
      const at = onRoute.indexOf(ex.id);
      const ok = tourable(L, an.byEx, ex.id);
      const b = button(`b5-pen ${at >= 0 ? 'on' : ''} ${ok ? '' : 'dim'}`.trim(), () => {
        if (!ok) { sfx('oops'); ctx.toast('zoo-no', pic('zoo-path', 'toast-pic'), ui('b5TourNoPath')); return; }
        if (at < 0 && t.route.length >= TOUR_STOPS) { sfx('oops'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b5TourFull', { n: TOUR_STOPS })); return; }
        toggleStop(zoo, L, ex.id);
        ctx.touched();
        draw();
      }, sp ? stagePicture(sp, 'adult', 52) : null, h('span', { class: 'b5-pen-name' }, sp ? spName(sp) : '?', all.length > 1 ? ` ×${all.length}` : ''), h('span', { class: 'b5-pen-no' }, at >= 0 ? String(at + 1) : ok ? '+' : '!'));
      b.dataset.pen = String(ex.id);
      b.dataset.onRoute = at >= 0 ? '1' : '0';
      return b;
    });
    const learned = t.facts.length;
    const recent = t.facts.slice(-3).reverse().map((k) => {
      const [sp] = k.split('#');
      const s = speciesOf(sp);
      const idx = Number(k.split('#')[1]);
      const f = s ? cardOf(s).facts[Number.isFinite(idx) ? idx : 0] : undefined;
      return s && f ? h('li', { class: 'b5-fact' }, h('strong', {}, spName(s)), h('span', {}, ` ${f[lang()]}`)) : null;
    });
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5TourHelp')),
      guides ? h('p', { class: 'zoo-sub', 'data-guides': guides }, ui('b5TourGuides', { n: guides })) : h('p', { class: 'panel-note b5-need', 'data-guides': 0 }, pic('information', 'note-pic'), ui('b5TourNoGuide')),
      h('div', { class: 'b5-row b5-fee' }, h('span', {}, ui('b5TourPrice')),
        stepper('tour-price', money(tourPrice(zoo)), tourPrice(zoo) > 1, tourPrice(zoo) < 20, () => { setTourPrice(zoo, tourPrice(zoo) - 1); ctx.touched(); draw(); }, () => { setTourPrice(zoo, tourPrice(zoo) + 1); ctx.touched(); draw(); })),
      h('h3', { class: 'zoo-sub' }, ui('b5TourRoute', { n: stops.length, all: TOUR_STOPS })),
      pens.length ? h('div', { class: 'b5-pens', 'data-stops': stops.length }, ...penRows) : h('p', { class: 'panel-note' }, ui('b5TourNoPens')),
      h('div', { class: 'zoo-facts' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'tours' }, h('span', {}, ui('b5TourGiven')), h('strong', {}, String(t.given))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'riders' }, h('span', {}, ui('b5TourRiders')), h('strong', {}, String(t.riders))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'earned' }, h('span', {}, ui('b5TourEarned')), h('strong', {}, money(t.earned))),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'facts' }, h('span', {}, ui('b5TourFacts')), h('strong', {}, String(learned)))),
      recent.some(Boolean) ? h('ul', { class: 'b5-facts' }, ...recent) : null);
  };
  ctx.panel('zoo-b5 zoo-b5-tours zoo-tall', ui('b5ToursTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- the animal hospital -----

export function hospitalPanel(ctx: PanelCtx, hooks: B5Hooks): void {
  const { zoo } = ctx;
  const body = h('div', { class: 'b5-hosp' });
  const draw = (): void => {
    const x = zoo.extra;
    const centre = zoo.items.some((i) => i.kind === 'conservation-centre');
    const lvl = hospLevel(zoo);
    const next = lvl < MAX_HOSP ? HOSP[lvl + 1] : null;
    const buy = next ? button(`pill primary ${zoo.dollars < next.cost || !centre ? 'dim' : ''}`.trim(), () => {
      const r = buyHospital(zoo);
      toastBuy(ctx, r.ok, r.ok ? null : r.why, ui('b5HospBought', { n: hospLevel(zoo) }));
      if (r.ok) { ctx.touched(); ctx.bars(); if (hasHeli(zoo)) hooks.heli(); }
      draw();
    }, pic('hospital'), h('span', {}, ui('b5HospBuy', { n: lvl + 1, cost: money(next.cost) }))) : null;
    if (buy) buy.dataset.action = 'hosp-buy';
    const levels = HOSP.map((_l, i) => h('li', { class: `b5-level ${i <= lvl ? 'got' : ''} ${i === lvl + 1 ? 'next' : ''}`.trim(), 'data-level': i },
      h('strong', {}, ui(`b5HospL${i}` as UiKey)), h('small', {}, i === 0 ? ui('b5HospE0') : ui(`b5HospE${i}` as UiKey))));
    const patients = [x.patient, ...x.b5.hosp.ward].filter((p): p is NonNullable<typeof p> => Boolean(p));
    const beds = bedsOf(zoo);
    const ward = x.b5.hosp.ward.map((p, i) => {
      const sp = speciesOf(p.sp);
      const well = p.care >= 100;
      const care = button(`pill act ${well ? 'dim' : ''}`.trim(), () => { if (careWard(zoo, i)) { sfx('star'); ctx.touched(); } draw(); }, pic('heart-with-ribbon'), h('span', {}, ui('b5WardCare')));
      care.dataset.action = 'ward-care';
      const out = button('pill primary', () => {
        const r = releaseWard(zoo, i);
        if (!r) return;
        sfx('win');
        ctx.touched();
        ctx.bars();
        hooks.paid(r.dollars);
        ctx.toast('zoo-yes', pic('dove', 'toast-pic'), ui('b5WardReleased', { name: sp ? spName(sp) : '', n: money(r.dollars) }), RESCUE[r.sp]?.fact[lang()] ?? null);
        draw();
      }, pic('dove'), h('span', {}, ui('b5WardRelease')));
      out.dataset.action = 'ward-release';
      return h('div', { class: `b5-bed ${well ? 'well' : ''}`.trim(), 'data-bed': i + 1, 'data-care': Math.round(p.care) },
        sp ? stagePicture(sp, 'adult', 56) : null, h('div', { class: 'b5-bed-what' }, h('strong', {}, sp ? spName(sp) : '?'), h('span', { class: 'meter-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.round(p.care)}%` }))),
        well ? out : care);
    });
    fill(body, 
      h('p', { class: 'panel-note' }, ui('b5HospHelp')),
      centre ? null : h('p', { class: 'panel-note b5-need', 'data-centre': 0 }, ui('b5HospNone')),
      centre ? null : (() => { const b = button('pill primary', () => { ctx.close(); hooks.openBuild('comfort'); }, pic('hammer-and-wrench'), h('span', {}, ui('b5HospBuild'))); b.dataset.action = 'hosp-build'; return b; })(),
      h('div', { class: 'zoo-facts' },
        h('div', { class: 'zoo-fact-row', 'data-stat': 'level', 'data-level': lvl }, h('span', {}, ui('b5HospLevel')), h('strong', {}, `${lvl}/${MAX_HOSP}`)),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'beds', 'data-beds': beds }, h('span', {}, ui('b5HospBeds')), h('strong', {}, `${patients.length}/${beds}`)),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'speed' }, h('span', {}, ui('b5HospSpeed')), h('strong', {}, `×${healMult(zoo)}`)),
        h('div', { class: 'zoo-fact-row', 'data-stat': 'heli', 'data-heli': hasHeli(zoo) ? 1 : 0 }, h('span', {}, ui('b5HospHeli')), h('strong', {}, hasHeli(zoo) ? `✓ ${x.b5.hosp.helis}` : '–'))),
      h('ul', { class: 'b5-levels', 'data-level': lvl }, ...levels),
      buy,
      ward.length ? h('h3', { class: 'zoo-sub' }, ui('b5WardTitle')) : null,
      ...ward);
  };
  ctx.panel('zoo-b5 zoo-b5-hosp zoo-tall', ui('b5HospTitle'), [], backBtn(ctx, hooks), h('div', { class: 'zoo-scroll' }, body));
  draw();
}

// ----- the habitats game -----

export function habitatPanel(ctx: PanelCtx, hooks: B5Hooks, rnd: () => number = Math.random): void {
  const { zoo, profile: p } = ctx;
  const owned = [...new Set([...zoo.everKept, ...zoo.animals.map((a) => a.sp)])];
  const recent: string[] = [];
  let round = 0;
  let mistakes = 0;
  let matched = 0;
  const host = h('div', { class: 'b5-habitat' });
  const next = (): void => {
    if (round >= HAB_ROUNDS) return void finish();
    const q: HabRound | null = habitatRound(rnd, round, owned, recent);
    if (!q) return void finish();
    round++;
    for (const a of q.animals) { recent.push(a.sp.id); if (recent.length > 9) recent.shift(); }
    let pickedAnimal = -1;
    let pickedTarget = -1;
    const done = new Set<number>();
    const msg = h('p', { class: 'panel-note b5-hab-msg', 'aria-live': 'polite' });
    const animalBtns = q.animals.map((a, i) => {
      const b = button('b5-hab-animal', () => { if (done.has(i)) return; pickedAnimal = i; resolve(); drawSel(); }, stagePicture(a.sp, 'adult', 70), h('span', {}, spName(a.sp)));
      b.dataset.animal = a.sp.id;
      b.dataset.home = q.targets[a.target].id;
      b.dataset.index = String(i);
      return b;
    });
    const targetBtns = q.targets.map((tg, j) => {
      const b = button('b5-hab-target', () => { if ([...done].some((i) => q.animals[i].target === j)) return; pickedTarget = j; resolve(); drawSel(); }, tg.pic ? pic(tg.pic, 'b5-hab-pic') : null, h('span', {}, tg.label[lang()]));
      b.dataset.target = tg.id;
      b.dataset.index = String(j);
      return b;
    });
    const drawSel = (): void => {
      animalBtns.forEach((b, i) => { b.classList.toggle('picked', pickedAnimal === i); b.classList.toggle('right', done.has(i)); b.disabled = done.has(i); });
      targetBtns.forEach((b, j) => { b.classList.toggle('picked', pickedTarget === j); const used = [...done].some((i) => q.animals[i].target === j); b.classList.toggle('right', used); b.disabled = used; });
    };
    const resolve = (): void => {
      if (pickedAnimal < 0 || pickedTarget < 0) return;
      const i = pickedAnimal;
      const j = pickedTarget;
      pickedAnimal = -1;
      pickedTarget = -1;
      if (q.animals[i].target === j) {
        done.add(i);
        matched++;
        sfx('star');
        msg.className = 'panel-note b5-hab-msg yes';
        msg.textContent = ui('b5HabRight', { name: spName(q.animals[i].sp), home: q.targets[j].label[lang()] });
        void say(spName(q.animals[i].sp));
        if (done.size === PAIRS_PER_ROUND) {
          for (const b of [...animalBtns, ...targetBtns]) b.disabled = true;
          setTimeout(() => { if (host.isConnected) next(); }, 1100);
        }
      } else {
        mistakes++;
        sfx('oops');
        msg.className = 'panel-note b5-hab-msg no';
        msg.textContent = ui('b5HabTry');
        const a = animalBtns[i];
        const tb = targetBtns[j];
        a.classList.add('wrong');
        tb.classList.add('wrong');
        setTimeout(() => { a.classList.remove('wrong'); tb.classList.remove('wrong'); }, 450);
      }
    };
    host.dataset.round = String(round);
    host.dataset.kind = q.kind;
    host.dataset.done = '0';
    host.replaceChildren(
      h('p', { class: 'zoo-sub b5-hab-round' }, ui('b5HabRound', { n: round, all: HAB_ROUNDS })),
      h('p', { class: 'panel-note' }, ui(q.kind === 'continent' ? 'b5HabAskContinent' : 'b5HabAskHome')),
      h('div', { class: 'b5-hab-animals' }, ...animalBtns), h('div', { class: 'b5-hab-targets' }, ...targetBtns), msg);
    drawSel();
  };
  const finish = async (): Promise<void> => {
    const stars = habitatStars(mistakes);
    const hb = zoo.extra.b5.habitat;
    hb.plays++;
    hb.best = Math.max(hb.best, stars);
    hb.right += Math.max(0, matched - mistakes);
    let d = 0;
    try {
      const saved = await saveRound({
        profileId: p.id, game: 'zooquiz', item: 'habitats', stars, island: 'biology',
        record: { age: p.age, challenge: normChallenge(p.challenge), lang: lang(), tier: 3, total: HAB_ROUNDS * PAIRS_PER_ROUND, firstTry: Math.max(0, matched - mistakes), duration: 90000 },
      });
      if (saved.profile) Object.assign(p, saved.profile);
      const water = await farmRound(p.id, p.age, 'zooquiz', stars).catch(() => 0);
      if (water) ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), `+${water}`);
      d = dollarsFor(stars, normChallenge(p.challenge), saved.paid?.factor ?? 1, 0);
    } catch {
      d = dollarsFor(stars, normChallenge(p.challenge), 1, 0);
    }
    if (d > 0) {
      zoo.dollars += d;
      zoo.stats.learned += d;
      zoo.stats.rounds++;
      noteLearning(zoo.extra, dayNumber(new Date()));
      hooks.paid(d);
    }
    ctx.touched();
    ctx.bars();
    sfx(stars >= 2 ? 'win' : 'star');
    const again = button('pill primary', () => { round = 0; mistakes = 0; matched = 0; recent.length = 0; next(); }, pic('repeat-button'), h('span', {}, ui('b5HabAgain')));
    again.dataset.action = 'hab-again';
    const close = button('pill act', () => extrasPanel(ctx, hooks), h('span', {}, ui('b5Back')));
    close.dataset.action = 'hab-close';
    host.dataset.done = '1';
    host.dataset.stars = String(stars);
    host.replaceChildren(h('div', { class: 'b5-hab-done', 'data-mistakes': mistakes, 'data-dollars': d },
      h('div', { class: 'b3-sound-stars' }, '★'.repeat(stars), h('span', { class: 'dim' }, '★'.repeat(3 - stars))),
      h('p', { class: 'zoo-fact' }, d > 0 ? ui('b5HabDone', { n: matched - mistakes, all: HAB_ROUNDS * PAIRS_PER_ROUND, dollars: money(d) }) : ui('b5HabDoneNoPay', { n: matched - mistakes, all: HAB_ROUNDS * PAIRS_PER_ROUND })),
      h('div', { class: 'dialog-actions zoo-actions' }, again, close)));
  };
  ctx.panel('zoo-b5 zoo-b5-habitat zoo-tall', ui('b5HabTitle'), [], backBtn(ctx, hooks), h('p', { class: 'panel-note' }, ui('b5HabHelp')), h('div', { class: 'zoo-scroll' }, host));
  next();
}

// ----- what happens while the zoo runs -----

/** Toasts, floating numbers and farm points for the events of batch 5. */
export function reactB5(e: B5Ev, ctx: PanelCtx, hooks: B5Hooks, budget: { n: number }): void {
  if (e.k === 'sale') {
    hooks.floatAt(e.x, e.y, `+${money(e.n)}`, '#9be28a');
  } else if (e.k === 'milestone') {
    if (budget.n++ < 2) ctx.toast('zoo-yes', pic('teddy-bear', 'toast-pic'), h('strong', { 'data-b5': 'sales' }, ui('b5SalesMilestone', { n: salesTotal(ctx.zoo) })));
    sfx('coin');
    void earnPoints(ctx);
  } else if (e.k === 'tour-start') {
    if (budget.n++ < 3) ctx.toast('zoo-yes', pic('megaphone', 'toast-pic'), h('strong', { 'data-b5': 'tour-start' }, ui('b5TourStart', { n: e.riders })), `+${money(e.dollars)}`);
    sfx('coin');
  } else if (e.k === 'tour-stop') {
    const sp = speciesOf(e.sp);
    const fact = JSON.parse(e.fact) as { af: string; en: string };
    hooks.floatAt(e.x, e.y, '💡', '#fff59d');
    if (sp && budget.n++ < 3) ctx.toast('zoo-yes', pic('light-bulb', 'toast-pic'), h('strong', { 'data-b5': 'tour-stop', 'data-sp': e.sp }, spName(sp)), h('small', {}, fact[lang()]));
  } else if (e.k === 'tour-end') {
    if (budget.n++ < 3) ctx.toast('zoo-yes level-up', pic('megaphone', 'toast-pic'), h('strong', { 'data-b5': 'tour-end' }, ui('b5TourEnd', { n: e.riders, facts: e.facts })));
    sfx('fanfare');
    void earnPoints(ctx);
  } else if (e.k === 'ward-well') {
    const sp = speciesOf(e.sp);
    if (budget.n++ < 3) ctx.toast('zoo-yes', pic('hospital', 'toast-pic'), h('strong', { 'data-b5': 'ward-well' }, ui('b5WardWell', { name: sp ? spName(sp) : '' })));
    sfx('star');
  }
}

/** The line under an item of batch 5 on its card. */
export function itemAboutB5(kind: string): string | null {
  return kind === 'zoo-shop' ? ui('b5AboutShop') : kind === 'zoo-train' ? ui('b5AboutTrain') : kind === 'lamp-lantern' || kind === 'lamp-globe' ? ui('b5AboutLamp') : null;
}

/** The button on an item's card that opens its page of the extras (the shop's prices, the train's fee, the hospital's levels), or null. */
export function itemExtraButton(kind: string, ctx: PanelCtx, hooks: B5Hooks): HTMLElement | null {
  const open: Record<string, [Open, UiKey, string]> = { 'zoo-shop': [shopPanel, 'b5OpenShopCard', 'teddy-bear'], 'zoo-train': [trainPanel, 'b5OpenTrainCard', 'locomotive'], 'conservation-centre': [hospitalPanel, 'b5HospTitle', 'hospital'] };
  const o = open[kind];
  if (!o) return null;
  const b = button('pill act', () => o[0](ctx, hooks), pic(o[2]), h('span', {}, ui(o[1])));
  b.dataset.action = 'b5-item-open';
  return b;
}
