// The meerkat's wardrobe panel and the little pictures of the dressed meerkat. Built from the zoo and a few hooks of the screen (see PanelCtx).
import { lang, ui, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { drawMeerkat, MEERKAT_H, MEERKAT_W } from './art/guide';
import type { PanelCtx } from './panels';
import { TROPHY } from './trophies';
import { GARMENTS, SLOTS, buyGarment, owns, wear, type Garment, type Slot } from './wardrobe';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const SLOT_KEY: Record<Slot, UiKey> = { hat: 'wrHat', glasses: 'wrGlasses', scarf: 'wrScarf', charm: 'wrCharm' };
/** The height (in the meerkat's picture) that the thumbnail of a slot is centred on. */
const FOCUS: Record<Slot, number> = { hat: 26, glasses: 42, scarf: 70, charm: 82 };

/** A canvas with the meerkat as it is dressed now (still, not talking). `k` is the size: 1 is MEERKAT_W by MEERKAT_H. */
export function meerkatPicture(dress: Record<string, string>, k: number, cls = 'zoo-meerkat-pic'): HTMLCanvasElement {
  const c = h('canvas', { class: cls, width: Math.round(MEERKAT_W * k), height: Math.round(MEERKAT_H * k), 'aria-hidden': 'true' });
  const g = c.getContext('2d');
  if (g) drawMeerkat(g, c.width / 2, (MEERKAT_H - 6) * k, k, { t: 0.5, talk: false }, dress);
  return c;
}

/** A small picture of one garment on the meerkat (just the head or the chest of it). */
function thumb(gm: Garment): HTMLCanvasElement {
  const s = 1.15;
  const c = h('canvas', { class: 'wr-thumb', width: 64, height: 64, 'aria-hidden': 'true' });
  const g = c.getContext('2d');
  if (g) drawMeerkat(g, 32, 34 + (MEERKAT_H - 6 - FOCUS[gm.slot]) * s, s, { t: 0.5, talk: false }, { [gm.slot]: gm.id });
  return c;
}

export interface WardrobeActions {
  /** the meerkat on the screen is drawn again */
  changed(): void;
}

/** What has to be done to get a garment, in words. */
function need(ctx: PanelCtx, gm: Garment): string {
  const u = gm.unlock;
  if (u.kind === 'price') return ui('wrBuy', { n: money(u.dollars) });
  if (u.kind === 'trophy') return ui('wrTrophy', { name: TROPHY.get(u.id)?.[lang()] ?? u.id });
  if (u.kind === 'goals') return ui('wrGoals', { n: u.n });
  void ctx;
  return '';
}

export function wardrobePanel(ctx: PanelCtx, act: WardrobeActions): void {
  const { zoo } = ctx;
  const draw = (): void => {
    const have = GARMENTS.filter((g) => owns(zoo, g.id)).length;
    const head = h('div', { class: 'wr-head' },
      meerkatPicture(zoo.extra.dress, 1.25, 'wr-preview'),
      h('div', { class: 'wr-intro' }, h('p', { class: 'panel-note' }, ui('wrHelp')), h('small', { class: 'wr-count', 'data-have': have }, ui('wrCount', { n: have, all: GARMENTS.length }))));
    const sections = SLOTS.map((slot) => {
      const worn = zoo.extra.dress[slot] ?? '';
      const none = button(`wr-item wr-none ${worn === '' ? 'on' : ''}`.trim(), () => { wear(zoo, '', slot); ctx.touched(); act.changed(); draw(); }, h('span', { class: 'wr-label' }, ui('wrNone')));
      none.dataset.garment = `none-${slot}`;
      const items = GARMENTS.filter((g) => g.slot === slot).map((gm) => {
        const mine = owns(zoo, gm.id);
        const on = worn === gm.id;
        const state = on ? 'worn' : mine ? 'owned' : gm.unlock.kind === 'price' ? 'buy' : 'locked';
        const b = button(`wr-item ${state}`, () => {
          if (mine) {
            wear(zoo, gm.id);
            ctx.touched();
            act.changed();
            draw();
            return;
          }
          if (gm.unlock.kind === 'price') {
            const r = buyGarment(zoo, gm.id);
            if (r.ok) {
              sfx('coin');
              ctx.touched();
              ctx.bars();
              act.changed();
              ctx.toast('zoo-yes', pic('top-hat', 'toast-pic'), ui('wrBought'));
              draw();
            } else ctx.toast('zoo-no', pic('warning', 'toast-pic'), ui('wrPoor'));
            return;
          }
          ctx.toast('zoo-no', pic('locked', 'toast-pic'), need(ctx, gm));
        }, thumb(gm), h('span', { class: 'wr-label' }, gm[lang()]),
        h('small', { class: 'wr-state' }, on ? `✓ ${ui('wrWorn')}` : mine ? '' : need(ctx, gm)));
        b.dataset.garment = gm.id;
        b.dataset.state = state;
        b.setAttribute('aria-pressed', String(on));
        return b;
      });
      return h('section', { class: 'wr-slot', 'data-slot': slot }, h('h3', { class: 'zoo-sub' }, ui(SLOT_KEY[slot])), h('div', { class: 'wr-grid' }, none, ...items));
    });
    box.replaceChildren(head, ...sections);
  };
  const box = h('div', { class: 'wr-body' });
  const dlg = ctx.panel('zoo-wardrobe-panel', ui('wrWardrobe'), [], box);
  dlg.el.querySelector('.speaker')?.remove();
  draw();
}
