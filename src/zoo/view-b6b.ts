// The panels of batch 6: the level box on a building's card (level chip, five pips, what the level does, the upgrade button), the entrance gate's box
// (the picture, its level, the upgrade, the colours and the sign) and the little notes on a shop's card. The rules are in b6b.ts; the words in text-b6b.ts.
import { ui, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { MAX_LV, PALETTES, boostOf, canLevel, canUpgrade, gateAttract, gateCost, gateLevel, levelOf, setGatePalette, setGateSign, upgradeCost, upgradeGate, upgradeItem, weatherMult } from './b6b';
import { ITEM } from './catalogue';
import { doorSide, facingOf } from './facing';
import type { PanelCtx } from './panels';
import { drawGatePicture } from './render';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const pct = (x: number): number => Math.round(x * 100);

function pips(lv: number): HTMLElement {
  return h('span', { class: 'b6-pips', 'aria-hidden': 'true' }, ...Array.from({ length: MAX_LV }, (_v, i) => h('i', { class: i < lv ? 'on' : '' })));
}
const chip = (lv: number): HTMLElement => h('span', { class: 'b6-chip', 'data-level': lv }, ui('b6Level', { n: lv }));
const effectLine = (lv: number, key: UiKey): string => {
  const b = boostOf(lv);
  return ui(key, { fee: pct(b.fee), time: pct(1 - b.time), spots: b.spots, happy: pct(b.happy) });
};
function canvas(w: number, h2: number, draw: (g: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = h('canvas', { class: 'zoo-thumb', width: w * 2, height: h2 * 2 });
  c.style.width = `${w}px`;
  c.style.height = `${h2}px`;
  const g = c.getContext('2d');
  if (g) {
    g.scale(2, 2);
    try { draw(g); } catch { /* a missing picture is not drawn */ }
  }
  return c;
}

const HOT = /^shop-(slushy|icecream|juice|candyfloss)$|^stall-(icecream|drinks)$/;
const COLD = /^shop-(hotdrinks|waffle|pretzel|hotdog)$|^stall-pancakes$/;

/** The level box of a building's card, or null for a thing that has no level here. `again` draws the card again after a purchase. */
export function levelSection(ctx: PanelCtx, id: number, again: () => void): HTMLElement | null {
  const { zoo } = ctx;
  const it = zoo.items.find((o) => o.id === id);
  const def = it && ITEM.get(it.kind);
  if (!it || !def) return null;
  if (it.kind === 'conservation-centre') return h('p', { class: 'panel-note b6-own' }, ui('b6OwnLevels'));
  if (!canLevel(def)) return null;
  const lv = levelOf(it);
  const cost = upgradeCost(it);
  const why = canUpgrade(zoo, id);
  let btn: HTMLElement;
  if (lv >= MAX_LV) btn = h('p', { class: 'panel-note b6-max' }, ui('b6Max'));
  else {
    btn = button(`pill primary b6-up ${why === 'money' ? 'dim' : ''}`.trim(), () => {
      const r = upgradeItem(zoo, id);
      if (!r.ok) {
        sfx('oops');
        ctx.toast('zoo-no', pic('money-with-wings', 'toast-pic'), ui('b6NoMoney'));
        return;
      }
      sfx('win');
      ctx.touched();
      ctx.bars();
      ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), ui('b6Bought', { n: r.lv }));
      again();
    }, pic('up-arrow'), h('span', {}, ui('b6Upgrade', { n: lv + 1, cost: money(cost) })));
    btn.dataset.action = 'upgrade-item';
  }
  const weather = weatherMult({ seed: zoo.seed, day: zoo.day }, it.kind);
  const kindNote = HOT.test(it.kind) ? ui('b6Hot') : COLD.test(it.kind) ? ui('b6Cold') : null;
  const side = doorSide(facingOf(it));
  return h('div', { class: 'b6-levels', 'data-level': lv, 'data-weather': weather },
    h('div', { class: 'b6-row' }, chip(lv), pips(lv)),
    h('p', { class: 'zoo-sub b6-now' }, effectLine(lv, 'b6Now')),
    lv < MAX_LV ? h('p', { class: 'zoo-sub b6-next' }, effectLine(lv + 1, 'b6Next')) : null,
    kindNote ? h('p', { class: 'zoo-sub b6-weather' }, kindNote) : null,
    h('p', { class: 'zoo-sub b6-facing', 'data-facing': facingOf(it) }, ui('b6Facing', { side: ui(`b6Side${side}` as UiKey) })),
    btn);
}

/** The entrance gate's box, for the price panel (tap the gate). */
function gateBody(ctx: PanelCtx, openBrand: () => void): HTMLElement {
  const { zoo } = ctx;
  const host = h('div', { class: 'b6-gate' });
  const draw = (): void => {
    const lv = gateLevel(zoo);
    const g = zoo.extra.b6b.gate;
    const cost = gateCost(zoo);
    const preview = h('div', { class: 'b6-gate-pic', 'data-level': lv }, canvas(200, 124, (c) => drawGatePicture(c, zoo, 200)));
    let up: HTMLElement;
    if (lv >= MAX_LV) up = h('p', { class: 'panel-note b6-max' }, ui('b6Max'));
    else {
      up = button(`pill primary b6-up ${zoo.dollars < cost ? 'dim' : ''}`.trim(), () => {
        const r = upgradeGate(zoo);
        if (!r.ok) {
          sfx('oops');
          ctx.toast('zoo-no', pic('money-with-wings', 'toast-pic'), ui('b6NoMoney'));
          return;
        }
        sfx('win');
        ctx.touched();
        ctx.bars();
        ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), ui('b6Bought', { n: r.lv }));
        draw();
      }, pic('up-arrow'), h('span', {}, ui('b6Upgrade', { n: lv + 1, cost: money(cost) })));
      up.dataset.action = 'upgrade-gate';
    }
    const swatch = (pid: string, label: string, bg: string): HTMLElement => {
      const b = button(`b6-swatch ${g.pal === pid ? 'on' : ''}`.trim(), () => {
        if (setGatePalette(zoo, pid)) { sfx('tap'); ctx.touched(); }
        draw();
      }, '');
      b.style.background = bg;
      b.dataset.pal = pid;
      b.setAttribute('aria-label', label);
      b.setAttribute('aria-pressed', String(g.pal === pid));
      b.title = label;
      return b;
    };
    const palettes = h('div', { class: 'b6-swatches' }, swatch('theme', ui('b6GateTheme'), 'conic-gradient(#3aa850, #f2c22a, #e8442a, #3a78d8, #3aa850)'),
      ...PALETTES.map((p) => swatch(p.id, ui(`b6Pal${p.id[0].toUpperCase()}${p.id.slice(1)}` as UiKey), `linear-gradient(135deg, ${p.board} 50%, ${p.roof} 50%)`)));
    const sign = button(`pill act b6-sign ${g.sign ? 'on' : ''}`.trim(), () => { setGateSign(zoo, !g.sign); ctx.touched(); draw(); }, h('span', {}, ui('b6GateSign')));
    sign.dataset.action = 'gate-sign';
    sign.setAttribute('aria-pressed', String(g.sign));
    const rename = button('pill act b6-rename', () => openBrand(), pic('writing-hand'), h('span', {}, ui('b6GateRename')));
    rename.dataset.action = 'gate-rename';
    host.replaceChildren(
      preview,
      h('div', { class: 'b6-row' }, chip(lv), pips(lv), h('strong', { class: 'b6-gate-name' }, ui(`b6GateL${lv}` as UiKey))),
      h('p', { class: 'zoo-sub b6-attract' }, ui('b6GateAttract', { n: pct(gateAttract(zoo) - 1) })),
      up,
      h('p', { class: 'zoo-sub' }, ui('b6GateColours')), palettes, sign, rename);
  };
  draw();
  return host;
}

/** In the price panel: one small button with the gate's level; it opens the gate's own panel (picture, upgrade, colours, sign). */
export function gateSection(ctx: PanelCtx, openBrand: () => void, back: () => void): HTMLElement {
  const lv = gateLevel(ctx.zoo);
  const open = button('pill act b6-gate-open', () => {
    ctx.close();
    ctx.panel('zoo-b6-gate zoo-tall', ui('b6GateTitle'), [],
      button('pill act b6-back', () => { ctx.close(); back(); }, h('span', {}, '\u2190')),
      h('div', { class: 'zoo-scroll' }, gateBody(ctx, openBrand)));
  }, pic('sparkles'), h('b', { class: 'b6-gate-lv' }, String(lv)));
  open.dataset.action = 'open-gate';
  open.setAttribute('aria-label', ui('b6GateTitle'));
  open.title = ui('b6GateTitle');
  return open;
}
