// The screen parts of the "needs" batch: the "What I need" checklist (on an animal's card and, for every kind inside, on a pen's card) with a Fix-it
// button on every cross; the "This animal needs" panel that opens from the animals shop (what a pen for it must have, and a ready pen in one tap);
// and the pills of the animal mode bar. The rules are needs.ts and readypen.ts; the fixes are the zoo's older actions, handed in through the context.
import './zoo-needs.css';
import { lang, t, ui, type SayKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import type { Done } from './actions';
import { levelChoice, setWallLevel, wallLevelName, WALL_TRACK } from './b6a-wall';
import { BASE_LEVEL } from './b6a-tiles';
import { FENCE, GROUND, ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { FOOD_PIC } from './diet';
import { eatsSentence } from './eatsay';
import { HARD, houser, lacksOf, newcomer } from './needspreview';
import { isOpen } from './actions';
import { SPECIES } from './data';
import { animalsIn, needsOf } from './habitat';
import { animalNeeds, badCount, penNeeds, regroundPen, worstFirst, type NeedId, type NeedRow } from './needs';
import type { Layout } from './layout';
import type { PanelCtx } from './panels';
import { buildReady, readyPen, type ReadyPen } from './readypen';
import { foodName } from './view-b3';
import type { Species, Terrain, ZooAnimal } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const itemName = (id: string): string => ITEM.get(id)?.name[lang()] ?? id;

export interface NeedsCtx extends PanelCtx {
  layout(): Layout;
  animalCard(id: number): void;
  exhibitCard(id: number): void;
  feedCard(id: number): void;
  fenceCard(id: number): void;
  startFit(exId: number, kind: 'grow' | 'shrink'): void;
  /** the place mode, with the ghost already inside this pen */
  startPlace(kind: string, exId?: number): void;
  startAnimal(sp: string): void;
  done(r: Done, label: string, at?: { x: number; y: number }, again?: () => Done): boolean;
  healPen(exId: number): void;
  cleanPen(exId: number, back: () => void): void;
  feedPen(exId: number): void;
  movePanel(animalId: number): void;
  look(x: number, y: number): void;
  speciesThumb(sp: Species, size: number): HTMLCanvasElement;
  itemThumb(it: Item, size: number): HTMLCanvasElement;
  groundThumb(terrain: Terrain, size: number): HTMLCanvasElement;
  fenceThumb(kind: string, size: number): HTMLCanvasElement;
}

const NEED_PIC: Record<NeedId, string> = {
  mixed: 'warning', vet: 'hospital', hungry: 'ear-of-corn', glass: 'window', tank: 'straight-ruler', mesh: 'bird', ground: 'herb', water: 'droplet', space: 'straight-ruler',
  shelter: 'house', fence: 'brick', clean: 'broom', shade: 'deciduous-tree', friends: 'busts-in-silhouette', play: 'teddy-bear', trough: 'bucket',
};
const SAY_OF: Partial<Record<NeedId, SayKey>> = {
  mixed: 'zooNeedNeighbours', glass: 'zooNeedGlass', tank: 'zooNeedTank', mesh: 'zooNeedMesh', ground: 'zooNeedGround', water: 'zooNeedWater', space: 'zooNeedSpace',
  shelter: 'zooNeedShelter', fence: 'zooNeedStrongFence', shade: 'zooNdShade', friends: 'zooNeedFriends', play: 'zooNdPlay', trough: 'zooNdTrough',
};
/** The words of a row (a spoken line where there is one: the voice reads it when the line is tapped). */
export function needLabel(r: NeedRow): string {
  const ok = r.state === 'ok';
  if (r.id === 'vet') return ok ? t('zooHealth') : t('zooNdSick');
  if (r.id === 'hungry') return ok ? ui('ndOkFed') : t('zooThHungry');
  if (r.id === 'clean') return ok ? ui('ndClean') : t('zooThDirty');
  return t(SAY_OF[r.id] ?? 'zooNeedWater');
}

export function createNeeds(ctx: NeedsCtx) {
  const zoo = ctx.zoo;

  /** The small words after the name of a need. */
  function detail(r: NeedRow): string | null {
    if (r.id === 'space' && r.n !== undefined) return ui('ndRoomWords', { free: r.free ?? 0, want: r.n });
    if (r.id === 'friends' && r.state !== 'ok') return ui('ndFriendsShort', { n: r.n ?? 1 });
    if (r.id === 'fence' && r.state !== 'ok') return ui('ndFenceLevel', { n: r.n ?? 1 });
    if (r.id === 'ground' && r.fix.kind === 'ground') return GROUND.get(r.fix.terrain)?.name[lang()] ?? null;
    if (r.id === 'trough' && r.state === 'warn') return ui('ndNice');
    if ((r.id === 'hungry' || r.id === 'clean' || r.id === 'vet') && r.state !== 'ok' && (r.n ?? 0) > 1) return `×${r.n}`;
    return null;
  }

  /** The words on the Fix-it button, and whether the child can pay for it. */
  function fixWords(r: NeedRow): { text: string; price: number } {
    const f = r.fix;
    const p = r.price;
    const withPrice = (s: string): string => (p > 0 ? `${s} · ${money(p)}` : s);
    switch (f.kind) {
      case 'place': return { text: withPrice(ui('ndFixPlace', { name: itemName(f.item) })), price: p };
      case 'ground': return { text: withPrice(ui('ndFixGround', { name: GROUND.get(f.terrain)?.name[lang()] ?? f.terrain })), price: p };
      case 'fence': return { text: withPrice(ui('ndFixFence')), price: p };
      case 'fencecard': return { text: ui('zuxFence'), price: 0 };
      case 'vet': return { text: withPrice(ui('ndFixVet')), price: p };
      case 'clean': return { text: ui('b7aClean'), price: 0 };
      case 'buy': return { text: withPrice(ui('ndFixBuy', { n: f.n })), price: p };
      case 'move': return { text: ui('ndFixMove'), price: 0 };
      case 'grow': return { text: ui('ndFixGrow'), price: 0 };
      case 'feed': return { text: ui('ndFixFeed'), price: 0 };
      case 'feedpen': return { text: t('zooFeedAll'), price: 0 };
      default: return { text: t('zooFixIt'), price: 0 };
    }
  }

  /** Does what the Fix-it button says. `after` draws the card again. */
  function fix(r: NeedRow, exId: number, sp: Species, animalId: number | undefined, after: () => void): void {
    const f = r.fix;
    const L = ctx.layout();
    const first = animalId ?? zoo.animals.find((a) => a.sp === sp.id && L.exhibits[exId] && L.exhibits[exId].tiles.some(([x, y]) => Math.floor(a.x) === x && Math.floor(a.y) === y))?.id;
    if (f.kind === 'place') { ctx.close(); ctx.startPlace(f.item, exId); ctx.toast('zoo-yes', pic('backhand-index-pointing-down', 'toast-pic'), ui('ndPlaceHere')); return; }
    if (f.kind === 'feed') { if (first !== undefined) ctx.feedCard(first); return; }
    if (f.kind === 'feedpen') { ctx.feedPen(exId); after(); return; }
    if (f.kind === 'grow') { ctx.startFit(exId, 'grow'); return; }
    if (f.kind === 'fencecard') { ctx.fenceCard(exId); return; }
    if (f.kind === 'fence') {
      const q = levelChoice(zoo, L, exId, f.level);
      if (q.why === 'stars') { sfx('tap'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b6aWallStars', { n: WALL_TRACK.stars[f.level] ?? 0 })); ctx.fenceCard(exId); return; }
      if (q.why === 'same' || q.why === 'none') { ctx.fenceCard(exId); return; }
      const r2 = setWallLevel(zoo, L, exId, f.level);
      if (ctx.done(r2, 'wall', undefined, () => setWallLevel(zoo, ctx.layout(), exId, f.level))) { sfx('win'); ctx.toast('zoo-yes', pic('building-construction', 'toast-pic'), ui('b6aWallDone', { name: wallLevelName(f.level, lang()) })); }
      after();
      return;
    }
    if (f.kind === 'vet') { ctx.healPen(exId); after(); return; }
    if (f.kind === 'clean') { ctx.cleanPen(exId, after); return; }
    if (f.kind === 'buy') { ctx.close(); ctx.startAnimal(f.sp); ctx.toast('zoo-yes', pic('backhand-index-pointing-down', 'toast-pic'), t('zooTapEnclosure')); return; }
    if (f.kind === 'move') { if (f.animal >= 0) ctx.movePanel(f.animal); else if (first !== undefined) ctx.movePanel(first); return; }
    if (f.kind === 'ground') {
      const ex = L.exhibits[exId];
      const at = ex?.tiles[0] ? { x: ex.tiles[0][0] + 0.5, y: ex.tiles[0][1] + 0.5 } : undefined;
      if (ctx.done(regroundPen(zoo, exId, f.terrain), 'ground', at, () => regroundPen(zoo, exId, f.terrain))) ctx.toast('zoo-yes', pic('herb', 'toast-pic'), `${GROUND.get(f.terrain)?.name[lang()] ?? ''} ✓`);
      after();
    }
  }

  /** One row of the checklist: a tick or a cross, the picture, the words and (for a cross) the Fix-it button. */
  function rowEl(r: NeedRow, exId: number, sp: Species, animalId: number | undefined, after: () => void): HTMLElement {
    const mark = r.state === 'ok' ? '✓' : r.state === 'warn' ? '!' : '✗';
    // (the words are the second child, as on the older lists: the voice reads them when they are tapped, and the small print is not part of them)
    const li = h('li', { class: `need nd-row ${r.state === 'ok' ? 'ok' : r.state === 'warn' ? 'warn' : 'bad'}`, 'data-need': r.id, 'data-state': r.state },
      h('span', { class: 'need-mark', 'aria-hidden': 'true' }, mark), h('span', { class: 'nd-words' }, needLabel(r)), pic(NEED_PIC[r.id], 'nd-ic'),
      detail(r) ? h('small', { class: 'nd-detail' }, detail(r)) : null);
    if (r.state !== 'ok' && r.fix.kind !== 'none') {
      const w = fixWords(r);
      const short = w.price > zoo.dollars;
      const b = button(`pill act nd-fix ${r.state === 'bad' ? 'primary' : ''} ${short ? 'dim' : ''}`.trim(), () => {
        if (short) { sfx('tap'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), t('zooNoMoney')); return; }
        fix(r, exId, sp, animalId, after);
      }, pic('hammer-and-wrench', 'nd-fix-pic'), h('span', {}, w.text));
      b.dataset.action = 'fix';
      b.dataset.fix = r.fix.kind;
      b.dataset.need = r.id;
      b.dataset.price = String(w.price);
      b.setAttribute('aria-label', `${t('zooFixIt')}: ${w.text}`);
      li.append(b);
    }
    return li;
  }

  /** The list for one kind: worst first, with the count of crosses on top; the ticks are folded away behind one button, so the crosses stand out. */
  function list(rows: NeedRow[], exId: number, sp: Species, animalId: number | undefined, after: () => void): HTMLElement {
    const sorted = worstFirst(rows);
    const bad = badCount(rows);
    const head = h('p', { class: `zoo-sub nd-count ${bad ? 'bad' : 'good'}`, 'data-bad': bad }, bad === 0 ? `✓ ${ui('ndAllGood')}` : bad === 1 ? ui('ndBadOne') : ui('ndBadCount', { n: bad }));
    const els = sorted.map((r) => rowEl(r, exId, sp, animalId, after));
    const ticks = els.filter((el) => el.dataset.state === 'ok');
    for (const el of ticks) el.hidden = true;
    const ul = h('ul', { class: 'zoo-needs nd-list' }, ...els);
    const more: HTMLButtonElement | null = ticks.length ? button('pill act nd-show', () => {
      const show = ticks[0].hidden;
      for (const el of ticks) el.hidden = !show;
      more!.replaceChildren(h('span', {}, show ? ui('ndHideTicks') : ui('ndShowTicks', { n: ticks.length })));
      more!.setAttribute('aria-expanded', String(show));
    }, h('span', {}, ui('ndShowTicks', { n: ticks.length }))) : null;
    if (more) { more.dataset.action = 'show-ticks'; more.setAttribute('aria-expanded', 'false'); }
    return h('div', { class: 'nd-block', 'data-sp': sp.id, 'data-bad': bad }, head, ul, more);
  }

  /** The checklist of one animal (for the top of its card). */
  function animalBlock(animalId: number, after: () => void): HTMLElement | null {
    const an = animalNeeds(zoo, animalId, ctx.layout());
    if (!an) return null;
    return h('div', { class: 'b3-sec nd-sec', 'data-sec': 'needs' }, h('h3', { class: 'zoo-sub nd-title' }, ui('ndTitle')), list(an.rows, an.ex.id, an.sp, animalId, after));
  }

  /** The checklists of every kind in a pen (the kind with the worst need first). */
  function penBlock(exId: number, after: () => void): HTMLElement | null {
    const kinds = penNeeds(zoo, exId, ctx.layout());
    if (!kinds.length) return null;
    return h('div', { class: 'b3-sec nd-sec nd-pen', 'data-sec': 'needs' }, h('h3', { class: 'zoo-sub nd-title' }, ui('ndPenTitle')),
      ...kinds.map((k) => h('div', { class: 'zoo-ex-row nd-kind', 'data-sp': k.sp.id }, ctx.speciesThumb(k.sp, 48), h('strong', {}, `${spName(k.sp)} × ${k.animals.length}`), list(k.rows, exId, k.sp, undefined, after))));
  }

  /** Who could live in a pen as it is now: the kinds already there first, then the cheapest that it suits (a tap starts buying one). */
  function whoFits(exId: number): HTMLElement | null {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    if (!ex) return null;
    const there = animalsIn(zoo, L, ex);
    const here = new Set(there.map((a) => a.sp));
    const fits = SPECIES.filter((sp) => isOpen(zoo, sp.id, sp.stars) && !lacksOf(needsOf(zoo, ex, sp, [...there, newcomer(sp.id)])).some((l) => HARD.includes(l)))
      .sort((a, b) => Number(here.has(b.id)) - Number(here.has(a.id)) || a.price - b.price).slice(0, 8);
    const chips = fits.map((sp) => {
      const b = button(`nd-who ${zoo.dollars < sp.price ? 'short' : ''}`.trim(), () => { ctx.close(); ctx.startAnimal(sp.id); ctx.toast('zoo-yes', pic('backhand-index-pointing-down', 'toast-pic'), t('zooTapEnclosure')); }, ctx.speciesThumb(sp, 44), h('span', { class: 'nd-who-name' }, spName(sp)), h('small', { class: 'price' }, money(sp.price)));
      b.dataset.action = 'who-buy';
      b.dataset.sp = sp.id;
      return b;
    });
    return h('div', { class: 'b3-sec nd-sec nd-who-sec', 'data-sec': 'who', 'data-n': fits.length }, h('h3', { class: 'zoo-sub nd-title' }, ui('ndWhoFits')),
      chips.length ? h('div', { class: 'nd-who-list' }, ...chips) : h('p', { class: 'panel-note' }, ui('ndWhoNone')), chips.length ? h('p', { class: 'panel-note' }, ui('ndWhoHelp')) : null);
  }

  // ----- the "This animal needs" panel -----

  function readyNote(rp: ReadyPen): string | null {
    if (rp.why === 'space') return ui('ndReadyNoSpace', { n: rp.spec.side });
    if (rp.why === 'money') return ui('ndReadyNoMoney', { money: money(rp.cost), have: money(zoo.dollars) });
    if (rp.why === 'locked') return ui('ndReadyLocked', { name: FENCE.get(rp.spec.locked as never)?.name[lang()] ?? GROUND.get(rp.spec.locked as Terrain)?.name[lang()] ?? rp.spec.locked ?? '' });
    return null;
  }

  function speciesPanel(spId: string, speak = true): void {
    const sp = speciesOf(spId);
    if (!sp) return;
    const rp = readyPen(zoo, sp);
    const spec = rp.spec;
    const fact = (ic: Node, text: string, id: string): HTMLElement => h('li', { class: 'nd-fact', 'data-fact': id }, ic, h('span', {}, text));
    const fenceName = FENCE.get(spec.fence)?.name[lang()] ?? spec.fence;
    const base = BASE_LEVEL[spec.fence];
    const facts = h('ul', { class: 'nd-facts' },
      fact(ctx.groundThumb(spec.ground, 40), ui('ndGroundIs', { name: GROUND.get(spec.ground)?.name[lang()] ?? spec.ground }), 'ground'),
      fact(pic('straight-ruler', 'nd-ic'), ui('ndPenSize', { n: spec.side }), 'size'),
      fact(ctx.fenceThumb(spec.fence, 40), ui('ndFenceIs', { name: base !== undefined && spec.level > base ? `${fenceName} · ${wallLevelName(spec.level, lang())}` : fenceName }), 'fence'),
      fact(pic(FOOD_PIC[spec.food], 'nd-ic'), ui('ndFoodIs', { name: foodName(spec.food) }), 'food'),
      fact(pic('droplet', 'nd-ic'), sp.needsWater || sp.habitat === 'ocean' ? ui('ndWaterYes') : ui('ndWaterNo'), 'water'),
      ...spec.items.filter((k) => ITEM.get(k)?.tag === 'shelter').map((k) => fact(ctx.itemThumb(ITEM.get(k)!, 40), ui('ndShelterYes', { name: itemName(k) }), 'shelter')),
      ...spec.items.filter((k) => ITEM.get(k)?.tag === 'tree').map((k) => fact(ctx.itemThumb(ITEM.get(k)!, 40), ui('ndShadeYes', { name: itemName(k) }), 'shade')),
      fact(pic('busts-in-silhouette', 'nd-ic'), sp.social[0] > 1 ? ui('ndFriendsN', { n: sp.social[0] }) : ui('ndAlone'), 'friends'),
      ...spec.items.filter((k) => ITEM.get(k)?.tag === 'toy' || ITEM.get(k)?.tag === 'perch').map((k) => fact(ctx.itemThumb(ITEM.get(k)!, 40), ui('ndToy', { name: itemName(k) }), 'toy')));
    const note = readyNote(rp);
    const ready = button(`pill primary big nd-ready ${rp.why ? 'dim' : ''}`.trim(), () => {
      if (rp.why || !rp.at) { sfx('tap'); if (note) ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), note); return; }
      const at = rp.at;
      const r = buildReady(zoo, sp, at.x, at.y);
      const mid = { x: at.x + spec.side / 2, y: at.y + spec.side / 2 };
      if (!ctx.done(r, 'ready-pen', mid, () => buildReady(zoo, sp, at.x, at.y))) return;
      sfx('win');
      ctx.close();
      ctx.look(mid.x, mid.y);
      ctx.toast('zoo-yes', pic('building-construction', 'toast-pic'), ui('ndReadyBuilt', { name: spName(sp) }));
      void say(t('zooPlanBuilt'));
      ctx.startAnimal(sp.id);
    }, pic('building-construction'), h('span', {}, rp.why ? ui('ndReady') : `${ui('ndReady')} · ${money(rp.cost)}`));
    ready.dataset.action = 'ready-pen';
    ready.dataset.why = rp.why ?? '';
    ready.dataset.cost = String(rp.cost);
    const house = houser(zoo)(sp);
    const putIn = button('pill primary big nd-putin', () => { ctx.close(); ctx.startAnimal(sp.id); }, ctx.speciesThumb(sp, 32), h('span', {}, `${ui('ndPutIn')} · ${money(sp.price)}`));
    putIn.dataset.action = 'put-in-pen';
    putIn.dataset.fit = house.state;
    const dlg = ctx.panel('zoo-animal-needs', ui('ndAnimalNeeds', { name: spName(sp) }), [spName(sp), eatsSentence(sp, lang())],
      h('div', { class: 'zoo-scroll' },
        h('div', { class: 'zoo-card-head' }, ctx.speciesThumb(sp, 84), h('div', {}, h('p', { class: 'zoo-fact' }, eatsSentence(sp, lang())), h('p', { class: 'zoo-sub' }, `${money(sp.price)} · ${t(HABITAT_KEY[sp.habitat] ?? 'zooHaGrass')}`))),
        h('div', { class: 'nd-ready-box', 'data-why': rp.why ?? '' },
          ready, note ? h('p', { class: 'panel-note nd-why' }, note) : null,
          h('p', { class: 'panel-note' }, ui('ndReadyWhat')),
          rp.why ? null : h('p', { class: 'zoo-sub nd-parts' }, ui('ndReadyParts', { pen: money(rp.parts.pen), wall: money(rp.parts.wall), things: money(rp.parts.things) }))),
        facts,
        h('p', { class: 'panel-note nd-fit', 'data-fit': house.state }, house.state === 'yes' ? `✓ ${ui('npFits', { n: house.pen + 1 })} ${ui('ndPutInHelp')}` : house.state === 'none' ? ui('ndNoPenYet') : ui('ndPutInHelp'))),
      h('div', { class: 'dialog-actions zoo-actions' }, putIn));
    dlg.el.dataset.panel = 'needs';
    dlg.el.dataset.species = sp.id;
    if (speak) void say(spName(sp));
  }

  /** The pills of the animal mode bar: the ready pen (when it can be had) and the needs panel. */
  function modePills(spId: string): HTMLElement[] {
    const sp = speciesOf(spId);
    if (!sp) return [];
    const rp = readyPen(zoo, sp);
    const out: HTMLElement[] = [];
    const needsB = button('pill act nd-pill', () => speciesPanel(spId, false), pic('light-bulb'), h('span', {}, ui('ndNeedsBtn')));
    needsB.dataset.action = 'animal-needs';
    out.push(needsB);
    if (!rp.why) {
      const rb = button('pill act nd-pill nd-pill-ready', () => speciesPanel(spId, false), pic('building-construction'), h('span', {}, `${ui('ndReady')} · ${money(rp.cost)}`));
      rb.dataset.action = 'ready-pen-pill';
      out.push(rb);
    }
    return out;
  }

  return { animalBlock, penBlock, whoFits, speciesPanel, modePills, debug: { speciesPanel } };
}
export type NeedsUi = ReturnType<typeof createNeeds>;

const HABITAT_KEY: Record<string, SayKey> = {
  savanna: 'zooHaSavanna', forest: 'zooHaForest', jungle: 'zooHaJungle', desert: 'zooHaDesert', arctic: 'zooHaArctic', ocean: 'zooHaOcean', wetland: 'zooHaWetland', grass: 'zooHaGrass', rock: 'zooHaRock', aviary: 'zooHaAviary', reptile: 'zooHaReptile', farm: 'zooHaFarm',
};
export type { ZooAnimal };
