// The parts of the zoo screen of the "zoo ux" batch: the fence card (one tap on a fence or the pen: make the pen bigger or smaller, pick the fence of the whole
// pen, colour it, move it), the bar of the "bigger or smaller" mode, and the food card of an animal (what it eats, as picture buttons that fill the pen's trough).
// The work itself is done by the older code: b7b-pen.ts (rows), b6a-wall.ts (levels and colours), b6a-move.ts (moving), feeding.ts (troughs), feed.ts (treats).
import './zoo-zux.css';
import { lang, t, ui } from '../i18n';
import { sfx } from '../sfx';
import { button, h, icon, pic } from '../ui/dom';
import { say } from '../voice/player';
import { speciesOf } from './data';
import { FOOD_PIC } from './diet';
import { feedInfo, giveFood } from './zux-feed';
import { animalsIn } from './habitat';
import { colourWalls, levelChoice, penWall, setWallLevel, wallLevelName, wallNeed, WALL_LEVELS, WALL_PALETTE, WALL_TRACK } from './b6a-wall';
import { penBox, type PenWhy, type Side } from './b7b-pen';
import { fitOf, sideArrow, sidesOnScreen, type Fit, type FitKind } from './zux-pen';
import { foodName, stagePicture } from './view-b3';
import { stageOf } from './growth';
import { ITEM } from './catalogue';
import { TROUGH } from './feeding';
import type { Layout } from './layout';
import type { PanelCtx } from './panels';
import type { Done } from './actions';
import type { UiKey } from '../i18n';
import type { Species, ZooAnimal } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);

export interface ZuxCtx extends PanelCtx {
  layout(): Layout;
  exhibitCard(id: number): void;
  animalCard(id: number): void;
  /** goes into the "bigger or smaller" mode on the map */
  startFit(exId: number, kind: FitKind): void;
  startMove(exId: number): void;
  startPlace(kind: string): void;
  /** runs an action that can be undone (the undo list, dollars and sparkles of the screen) */
  done(r: Done, label: string, at?: { x: number; y: number }, again?: () => Done): boolean;
  floatAt(x: number, y: number, text: string, colour?: string): void;
  feedPen(exId: number): void;
}

const WHY_KEY: Record<PenWhy, UiKey> = {
  shape: 'b7bWhyShape', shared: 'b7bWhyShared', land: 'b7bWhyLand', taken: 'b7bWhyTaken', path: 'b7bWhyPath', entrance: 'b7bWhyEntrance', big: 'b7bWhyBig', small: 'b7bWhySmall', item: 'b7bWhyItem', animal: 'b7bWhyAnimal', money: 'b7bNoMoney', nothing: 'b7bWhyTaken',
};
export const whyOf = (w: PenWhy): string => ui(WHY_KEY[w]);

export function createZux(ctx: ZuxCtx) {
  const zoo = ctx.zoo;

  // ----- the fence card -----

  /** The row of big buttons: bigger, smaller, fence and (on the fence card) move. Used on the pen card and the fence card. */
  function fenceTools(exId: number, withFence: boolean, withMove: boolean): HTMLElement {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    const box = ex ? penBox(zoo, ex) : null;
    const tool = (action: string, picName: string | null, ic: string | null, label: string, onTap: () => void, dim = false): HTMLButtonElement => {
      const b = button(`pill act zux-tool ${dim ? 'dim' : ''}`.trim(), onTap, picName ? pic(picName) : icon(ic ?? 'hand'), h('span', {}, label));
      b.dataset.action = action;
      b.setAttribute('aria-label', label);
      return b;
    };
    const row = h('div', { class: 'zux-tools', 'data-exhibit': exId },
      tool('pen-expand', 'heavy-plus-sign', null, ui('zuxBigger'), () => (box ? ctx.startFit(exId, 'grow') : shapeWhy()), !box),
      tool('pen-shrink', 'heavy-minus-sign', null, ui('zuxSmaller'), () => (box ? ctx.startFit(exId, 'shrink') : shapeWhy()), !box));
    if (withFence) row.append(tool('pen-fence', 'hammer-and-wrench', null, ui('zuxFence'), () => fenceCard(exId)));
    if (withMove) row.append(tool('pen-move', null, 'hand', ui('b6aMove'), () => ctx.startMove(exId)));
    return row;
  }
  function shapeWhy(): void {
    sfx('tap');
    ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b7bWhyShape'));
  }

  function fenceCard(exId: number): void {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    if (!ex) return;
    const box = penBox(zoo, ex);
    const pw = penWall(zoo, L, ex);
    const redraw = (): void => fenceCard(exId);
    const need = Math.max(1, ...animalsIn(zoo, L, ex).map((a) => { const sp = speciesOf(a.sp); return sp ? wallNeed(sp) : 1; }));
    const same = pw.levelled > 0 && pw.top === pw.level;
    const rows = WALL_LEVELS.map((info, i) => {
      const lvl = i + 1;
      const q = levelChoice(zoo, L, exId, lvl);
      const current = same && pw.level === lvl;
      const label = current ? ui('zuxNow') : q.cost > 0 ? ui('zuxTypeBuy', { money: money(q.cost) }) : q.cost < 0 ? ui('zuxTypeBack', { money: money(-q.cost) }) : ui('zuxTypeFree');
      const dead = current || q.why === 'none' || q.why === 'stars' || q.why === 'money';
      const b = button(`pill act zux-level-pick ${dead ? 'dim' : ''} ${current ? 'on' : ''}`.trim(), () => {
        if (current) return;
        const r = setWallLevel(zoo, L, exId, lvl);
        const again = (): Done => setWallLevel(zoo, ctx.layout(), exId, lvl);
        if (ctx.done(r, 'wall', undefined, again)) {
          sfx('win');
          ctx.toast('zoo-yes', pic('building-construction', 'toast-pic'), ui('b6aWallDone', { name: wallLevelName(lvl, lang()) }));
        } else if (q.why === 'money') ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b6aWallMoney'));
        else if (q.why === 'stars') ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b6aWallStars', { n: WALL_TRACK.stars[lvl] ?? 0 }));
        redraw();
      }, h('span', {}, label));
      b.dataset.action = 'wall-level';
      b.dataset.level = String(lvl);
      b.dataset.cost = String(q.cost);
      b.dataset.why = q.why;
      b.disabled = false;
      const weak = lvl < need;
      return h('div', { class: `zux-level ${current ? 'now' : ''}`.trim(), 'data-level': lvl },
        h('span', { class: 'b4-lvl-chip b6a-chip' }, ui('b6aWallLevel', { n: lvl })),
        h('div', { class: 'zux-level-text' }, h('strong', {}, info[lang()]), h('small', {}, info.about[lang()]),
          weak && !current ? h('small', { class: 'zux-weak' }, `⚠ ${ui('zuxWeaker')}`) : null,
          q.why === 'stars' ? h('small', { class: 'dim' }, ui('b6aWallStars', { n: WALL_TRACK.stars[lvl] ?? 0 })) : null),
        b);
    });
    const swatches = WALL_PALETTE.map((c) => {
      const b = button(`b6a-swatch ${pw.colour === c.id ? 'on' : ''}`.trim(), () => {
        const r = colourWalls(zoo, ctx.layout(), exId, c.id);
        if (ctx.done(r, 'wall-colour', undefined, () => colourWalls(zoo, ctx.layout(), exId, c.id))) ctx.toast('zoo-yes', pic('artist-palette', 'toast-pic'), ui('b6aColourSet', { name: c[lang()] }));
        redraw();
      });
      b.style.background = c.id === 0 ? `repeating-linear-gradient(45deg, ${c.hex} 0 6px, #8a6a3a 6px 12px)` : c.hex;
      b.dataset.action = 'wall-colour';
      b.dataset.colour = String(c.id);
      b.setAttribute('aria-label', c[lang()]);
      b.setAttribute('aria-pressed', pw.colour === c.id ? 'true' : 'false');
      return b;
    });
    const back = button('pill act', () => ctx.exhibitCard(exId), pic('paw-prints'), h('span', {}, ui('zuxDetails')));
    back.dataset.action = 'pen-details';
    const dlg = ctx.panel('zoo-fence', ui('zuxFenceTitle'), [],
      h('div', { class: 'zoo-scroll' },
        h('p', { class: 'zoo-sub zux-size', 'data-w': box?.w ?? 0, 'data-h': box?.h ?? 0 }, box ? ui('zuxSize', { w: box.w, h: box.h }) : ui('b7bWhyShape'), ` · ${ui('b6aWallLevel', { n: pw.level })}`),
        h('p', { class: 'panel-note' }, ui('zuxFenceAbout')),
        fenceTools(exId, false, true),
        pw.levelled ? h('div', { class: 'zux-types', 'data-level': pw.level }, h('h3', { class: 'zoo-sub' }, ui('zuxType')), ...rows,
          h('h3', { class: 'zoo-sub' }, ui('b6aColour')), h('div', { class: 'b6a-swatches' }, ...swatches)) : h('p', { class: 'panel-note' }, ui('zuxNoWall'))),
      h('div', { class: 'dialog-actions zoo-actions' }, back));
    dlg.el.dataset.panel = 'fence';
    dlg.el.dataset.exhibit = String(exId);
  }

  // ----- the bar of the "bigger or smaller" mode -----

  /** The buttons of the mode bar. `side` is the side that is picked, `fit` what it would do. */
  function fitBar(st: { id: number; side: Side | null; kind: FitKind }, fit: Fit | null, hooks: { pick(s: Side): void; kind(k: FitKind): void; commit(): void; extra: HTMLElement[] }): Node[] {
    const L = ctx.layout();
    const out: Node[] = [];
    const box = L.exhibits[st.id] ? penBox(zoo, L.exhibits[st.id]) : null;
    out.push(h('span', { class: 'mode-what zux-fit-what' }, pic(st.kind === 'grow' ? 'heavy-plus-sign' : 'heavy-minus-sign'), h('span', {}, st.kind === 'grow' ? ui('zuxFitGrow') : ui('zuxFitShrink')), h('small', {}, ui('zuxFitStay'))));
    const kinds = h('div', { class: 'zux-fit-kinds' }, ...(['grow', 'shrink'] as FitKind[]).map((k) => {
      const b = button(`pill act zux-fit-kind ${st.kind === k ? 'on' : ''}`.trim(), () => hooks.kind(k), pic(k === 'grow' ? 'heavy-plus-sign' : 'heavy-minus-sign'), h('span', {}, k === 'grow' ? ui('zuxBigger') : ui('zuxSmaller')));
      b.dataset.action = k === 'grow' ? 'fit-grow' : 'fit-shrink';
      return b;
    }));
    out.push(kinds);
    const sides = h('div', { class: 'zux-fit-sides' }, ...sidesOnScreen().map((s) => {
      const f = box ? fitOf(zoo, L, st.id, s, st.kind) : null;
      const price = f ? (st.kind === 'grow' ? money(f.price) : `+${money(f.price)}`) : '';
      const b = button(`pill act zux-fit-side ${st.side === s ? 'on' : ''} ${f?.why ? 'dim' : ''}`.trim(), () => hooks.pick(s), h('b', { class: 'zux-arrow' }, sideArrow(s)), h('span', {}, price));
      b.dataset.action = 'fit-side';
      b.dataset.side = s;
      b.dataset.why = f?.why ?? '';
      b.dataset.price = String(f?.price ?? 0);
      b.setAttribute('aria-label', `${sideArrow(s)} ${price}`);
      return b;
    }));
    out.push(sides);
    if (fit?.why) out.push(h('span', { class: 'mode-note zux-fit-note' }, ui('zuxFitBlocked', { why: whyOf(fit.why) })));
    const yes = button(`round primary mode-done ${fit && !fit.why ? '' : 'dim'}`.trim(), () => hooks.commit(), icon('check'));
    yes.dataset.action = 'mode-done';
    yes.dataset.ok = String(Boolean(fit && !fit.why));
    yes.setAttribute('aria-label', 'OK');
    out.push(yes, ...hooks.extra);
    return out;
  }

  // ----- the food card -----

  function feedCard(animalId: number, speak = true): void {
    const a = zoo.animals.find((x) => x.id === animalId);
    const sp = a && speciesOf(a.sp);
    if (!a || !sp) return;
    const L = ctx.layout();
    const info = feedInfo(zoo, a, lang(), L);
    if (!info) return;
    const exId = L.exhibits.find((e) => animalsIn(zoo, L, e).some((x) => x.id === a.id))?.id;
    const redraw = (): void => feedCard(animalId, false);
    const foods = info.foods.map((f) => {
      const status = info.troughs === 0 ? ui('zuxNoTrough') : f.inTrough > 0 ? ui('zuxInTrough', { n: f.inTrough }) : ui('zuxNotInTrough');
      const b = button(`b3-food zux-food ${f.inTrough > 0 ? 'stocked' : ''}`.trim(), () => {
        const r = giveFood(zoo, a, f.food, L);
        if (!r.ok) {
          sfx('oops');
          ctx.toast('zoo-no', pic('hourglass-not-done', 'toast-pic'), r.why === 'wait' ? ui('zuxHandWait') : r.why === 'enough' ? ui('zuxHandEnough') : ui('b3NoFoodNobody', { food: foodName(f.food).toLowerCase() }));
        } else {
          sfx('star');
          ctx.touched();
          if (r.how === 'trough') ctx.toast('zoo-yes', pic(FOOD_PIC[f.food], 'toast-pic'), ui('zuxFilled', { food: foodName(f.food).toLowerCase() }));
          else { ctx.floatAt(a.x, a.y, `+${r.happy} ♥`, '#f48fb1'); ctx.toast('zoo-yes', pic(FOOD_PIC[f.food], 'toast-pic'), ui('b3Yum', { name: a.name ?? spName(sp), food: foodName(f.food).toLowerCase() })); }
          ctx.bars();
        }
        redraw();
      }, pic(FOOD_PIC[f.food], 'b3-food-pic'), h('span', { class: 'zux-food-name' }, foodName(f.food)), h('small', { class: 'zux-food-status' }, status));
      b.dataset.food = f.food;
      b.dataset.stock = String(f.inTrough);
      return b;
    });
    const hungerText = info.hunger === 'hungry' ? ui('zuxHungry') : info.hunger === 'full' ? ui('zuxFull') : ui('zuxOkFed');
    const place = info.troughs === 0 && exId !== undefined
      ? button('pill act primary zux-place-trough', () => { ctx.close(); ctx.startPlace(TROUGH); }, pic('bucket'), h('span', {}, `${ui('zuxPlaceTrough')} ${money(ITEM.get(TROUGH)?.price ?? 0)}`))
      : null;
    if (place) place.dataset.action = 'place-trough';
    const all = exId !== undefined ? button('pill act', () => { ctx.feedPen(exId); redraw(); }, pic('ear-of-corn'), h('span', {}, t('zooFeedAll'))) : null;
    if (all) all.dataset.action = 'feed-pen';
    const back = button('pill act', () => ctx.animalCard(animalId), h('span', {}, '←'));
    back.dataset.action = 'back-animal';
    const tone = a.food >= 66 ? 'good' : a.food >= 36 ? 'mid' : 'bad';
    const dlg = ctx.panel('zoo-feedcard', ui('zuxFeedTitle', { name: a.name ?? spName(sp) }), [info.sentence],
      h('div', { class: 'zoo-scroll' },
        h('div', { class: 'zoo-card-head' }, stagePicture(sp, stageOf(a), 84), h('div', {},
          h('p', { class: 'zoo-fact zux-eats', 'data-diet': sp.diet }, info.sentence),
          h('p', { class: `zoo-sub zux-hunger ${info.hunger}`, 'data-hunger': info.hunger, 'data-level': Math.round(a.food) }, hungerText))),
        h('div', { class: 'zoo-meter m-food', 'data-value': Math.round(a.food) }, h('span', { class: 'meter-label' }, ui('b3Fed')), h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${tone}`, style: `width:${Math.round(a.food)}%` }))),
        h('p', { class: 'panel-note zux-feed-help' }, info.troughs ? ui('zuxFeedHelp') : ui('zuxFeedHelpHand')),
        h('div', { class: 'b3-foods zux-foods' }, ...foods),
        info.troughs ? h('p', { class: 'zoo-sub zux-troughs', 'data-troughs': info.troughs }, ui('zuxTroughs', { n: info.troughs })) : h('p', { class: 'panel-note' }, ui('zuxPlaceHint'))),
      h('div', { class: 'dialog-actions zoo-actions' }, ...[place, all, back].filter((x): x is HTMLButtonElement => x !== null)));
    dlg.el.dataset.panel = 'feed';
    dlg.el.dataset.animal = String(a.id);
    if (speak) void say(info.sentence);
  }

  // ----- the fact button of an animal card -----

  return { fenceTools, fenceCard, fitBar, feedCard, debug: { fenceCard, feedCard } };
}
export type Zux = ReturnType<typeof createZux>;
export type { ZooAnimal };
