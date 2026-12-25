// The parts of the zoo screen that belong to batch 7b: the breeding panel (odds, checklist, fertility feed), rare colours (sparkle), the family tree, the collector's album,
// growing and shrinking a pen, decoration room and popularity, shelter and Breeding Centre levels, and the Visitor Centre. Shown text only: nothing here is spoken.
import './zoo-b7b.css';
import { lang, ui, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { stickerArt, stickerDefs } from '../ui/sticker-art';
import { ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { stageOf } from './growth';
import { animalsIn } from './habitat';
import { breedInfo } from './breeding';
import { analyse } from './sim';
import { layoutOf, type Layout } from './layout';
import type { PanelCtx } from './panels';
import { drawAnimalPicture } from './render';
import { animalLevel } from './b7a-animals';
import { gearPins } from './b7a-equip';
import { CENTRE_ID, buyFeed, centreLevel, centreLevelOf, famOf, feedMaxed, feedPrice, luckOf, oddsOf, shelterLevelOf, shelterNeed, thingUpgradePrice, upgradeThing, penShelterLevel } from './b7b-breed';
import { breedChecks, type CheckId } from './b7b-check';
import { COLLECTIONS, claim, claimable, doneOn, giftPens, isDone, lockOf, pageOf, pageState, placeGift, progressOf, rewardOf, type Collection, type Star } from './b7b-album';
import { kinOf, treeOf, type Kin } from './b7b-family';
import { SIDES, decorCost, decorOf, gateConnected, growPen, growPrice, growWhy, lastDecorStop, penBox, penPopularity, shrinkPen, shrinkRefund, shrinkWhy, type PenWhy, type Side } from './b7b-pen';
import { rareChance, variantById, variantsOf } from './b7b-variants';
import { variantIds } from './b7b-tint';
import { B7B_CONFIG as B } from './zoo-config';
import type { Species, ZooAnimal } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const colourName = (sp: string, v: string): string => { const x = variantById(sp, v); return x ? (lang() === 'af' ? x.af : x.en) : ''; };
const animalName = (a: ZooAnimal): string => a.name || (speciesOf(a.sp) ? spName(speciesOf(a.sp)!) : '');
const pct = (n: number): number => Math.round(n * 100);

export interface B7bCtx extends PanelCtx {
  floatAt(x: number, y: number, text: string, colour?: string): void;
  burst(x: number, y: number, n?: number): void;
  layout(): Layout;
  animalCard(id: number): void;
  exhibitCard(id: number): void;
  itemCard(id: number): void;
  openBook(): void;
}

const WHY_KEY: Record<PenWhy, UiKey> = {
  shape: 'b7bWhyShape', shared: 'b7bWhyShared', land: 'b7bWhyLand', taken: 'b7bWhyTaken', path: 'b7bWhyPath', entrance: 'b7bWhyEntrance', big: 'b7bWhyBig', small: 'b7bWhySmall', item: 'b7bWhyItem', animal: 'b7bWhyAnimal', money: 'b7bNoMoney', nothing: 'b7bWhyTaken',
};
const CHECK_KEY: Record<CheckId, UiKey> = {
  adults: 'b7bChkAdults', mood: 'b7bChkMood', sex: 'b7bChkSex', den: 'b7bChkDen', shelter: 'b7bChkShelter', room: 'b7bChkRoom', mixed: 'b7bChkMixed', rest: 'b7bChkRest', young: 'b7bChkYoung',
};
const SIDE_KEY: Record<Side, UiKey> = { N: 'b7bSideN', E: 'b7bSideE', S: 'b7bSideS', W: 'b7bSideW' };
const SIDE_ARROW: Record<Side, string> = { N: '↗', E: '↘', S: '↙', W: '↖' };

export function createB7b(ctx: B7bCtx) {
  const zoo = ctx.zoo;

  // ----- portraits (a rare colour is drawn through the same recolouring as in the zoo) -----

  function portrait(spId: string, v: string, size: number, cls = ''): HTMLElement {
    const sp = speciesOf(spId);
    const c = h('canvas', { class: `zoo-thumb b7b-portrait ${cls}`.trim(), width: size * 2, height: size * 2 }) as HTMLCanvasElement;
    c.style.width = `${size}px`;
    c.style.height = `${size}px`;
    const g = c.getContext('2d');
    const def = v ? variantById(spId, v) : null;
    if (g && sp) {
      g.scale(2, 2);
      try { drawAnimalPicture(g, sp, size, undefined, false, def ? { op: def.op, key: `${spId}~${v}` } : undefined); } catch { /* a missing picture is not drawn */ }
    }
    const wrap = h('span', { class: `b7b-pwrap ${def ? 'rare' : ''}`.trim(), 'data-variant': v || '' }, c);
    if (def) wrap.append(sparkles());
    return wrap;
  }
  const sparkles = (): HTMLElement => h('span', { class: 'b7b-sparkles', 'aria-hidden': 'true' }, ...[0, 1, 2].map((i) => h('i', { class: `b7b-sp b7b-sp${i}` }, '✦')));

  /** The face of an animal for its card: its picture, in its rare colour with a sparkle when it has one. */
  function faceOf(a: ZooAnimal, size: number, fallback: HTMLElement): HTMLElement {
    const v = zoo.extra.b7b.fam[String(a.id)]?.v ?? '';
    return v && variantById(a.sp, v) ? portrait(a.sp, v, size) : fallback;
  }
  const rareLine = (a: ZooAnimal): HTMLElement | null => {
    const v = zoo.extra.b7b.fam[String(a.id)]?.v ?? '';
    return v && variantById(a.sp, v) ? h('p', { class: 'b7b-rare-tag', 'data-variant': v }, '✦ ', ui('b7bRareTag', { colour: colourName(a.sp, v) })) : null;
  };

  // ----- buttons on the animal card -----

  function animalButtons(a: ZooAnimal): HTMLElement[] {
    const out: HTMLElement[] = [];
    if (stageOf(a) === 'adult') {
      const b = button('pill act b7b-babies', () => breedPanel(a.id), pic('baby'), h('span', {}, ui('b7bBabies')));
      b.dataset.action = 'babies';
      out.push(b);
    }
    const f = button('pill act b7b-family', () => familyPanel(a.id), pic('family'), h('span', {}, ui('b7bFamily')));
    f.dataset.action = 'family';
    out.push(f);
    return out;
  }

  // ----- the breeding panel -----

  function breedPanel(animalId: number): void {
    const a = zoo.animals.find((x) => x.id === animalId);
    const sp = a && speciesOf(a.sp);
    if (!a || !sp) return;
    const an = analyse(zoo);
    const L = ctx.layout();
    const exId = an.exOf.get(a.id);
    const ex = exId === undefined ? undefined : L.exhibits[exId];
    const redraw = (): void => breedPanel(animalId);
    const odds = oddsOf(zoo, a.sp);
    const luck = luckOf(zoo, a.sp);
    const cl = centreLevel(zoo);
    const info = ex ? breedInfo(zoo, L, an, ex, a.sp) : null;
    const checks = ex ? breedChecks(zoo, L, an, ex, a.sp) : [];
    const bar = (n: number, cls: string): HTMLElement => h('span', { class: `meter-bar b7b-oddsbar ${cls}`.trim() }, h('span', { class: 'meter-fill good', style: `width:${pct(n)}%` }));
    const part = (key: UiKey, v: number): HTMLElement | null => (v > 0 ? h('li', { class: 'b7b-part' }, h('span', {}, ui(key)), h('b', {}, `+${pct(v)}%`)) : null);
    const oddsBlock = h('div', { class: 'b7-sec b7b-odds', 'data-sec': 'odds', 'data-odds': pct(odds.total) },
      h('strong', { class: 'b7b-odds-big' }, ui('b7bOdds', { n: pct(odds.total) })),
      bar(odds.total, ''),
      odds.sure ? h('p', { class: 'panel-note b7b-sure' }, ui('b7bSure')) : h('ul', { class: 'b7b-parts' },
        h('li', { class: 'b7b-part' }, h('span', {}, ui('b7bOddsBase')), h('b', {}, `${pct(odds.base)}%`)), part('b7bOddsCentre', odds.centre), part('b7bOddsPity', odds.pity), part('b7bOddsFeed', odds.feed)),
      luck.pity > 0 && !odds.sure ? h('p', { class: 'panel-note b7b-tried' }, ui('b7bTried')) : null,
      h('p', { class: 'panel-note' }, ui('b7bPityNote')));
    // the fertility feed
    const maxed = feedMaxed(zoo, a.sp);
    const price = feedPrice(zoo, a.sp);
    const feedB = button(`pill act b7b-feed ${maxed ? 'dim' : zoo.dollars < price ? 'short' : ''}`.trim(), () => {
      const r = buyFeed(zoo, a.sp);
      if (!r.ok) { ctx.toast('zoo-warn', pic(r.why === 'money' ? 'money-with-wings' : 'zoo-feed', 'toast-pic'), r.why === 'money' ? ui('b7bNoMoney') : ui('b7bFeedMax')); return; }
      sfx('coin');
      ctx.floatAt(a.x, a.y, `-${money(r.cost)}`, '#ffab91');
      ctx.toast('zoo-yes', pic('zoo-feed', 'toast-pic'), ui('b7bFeedDone', { n: pct(oddsOf(zoo, a.sp).total) }));
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic('zoo-feed'), h('span', {}, maxed ? ui('b7bFeedMax') : ui('b7bFeed', { money: money(price) })));
    feedB.dataset.action = 'fertility-feed';
    feedB.dataset.price = String(price);
    const feedBlock = h('div', { class: 'b7-sec b7b-feedsec', 'data-sec': 'feed', 'data-uses': luck.feed }, feedB, h('small', { class: 'panel-note' }, ui('b7bFeedHelp')));
    // the checklist
    const list = h('ul', { class: 'b7b-checks' }, ...checks.map((c) => h('li', { class: `b7b-check ${c.ok ? 'ok' : 'no'}`, 'data-check': c.id, 'data-ok': c.ok ? 1 : 0 },
      h('span', { class: 'b7b-tick', 'aria-hidden': 'true' }, c.ok ? '✓' : '○'), h('span', {}, ui(CHECK_KEY[c.id], { have: c.have ?? 0, need: c.need ?? 0 })))));
    const status = info ? (info.ready ? h('p', { class: 'b7b-ready' }, ui('b7bReady')) : null) : null;
    const bond = info && info.parents.length ? h('p', { class: 'b7b-bondline', 'data-days': info.days }, ui('b7bBond', { a: Math.min(info.need, info.days), b: info.need })) : null;
    const centreBlock = cl
      ? h('p', { class: 'zoo-sub b7b-centre-line', 'data-level': cl }, '🏠 ', ui('b7bCentreLv', { n: cl }), ' · ', ui('b7bCentreInfo', { a: info?.need ?? 2, b: restOf(), c: pct(odds.centre) }))
      : h('p', { class: 'panel-note b7b-nocentre' }, ui('b7bNoCentre'));
    const rc = rareChance(a.sp, cl);
    const rare = h('p', { class: 'zoo-sub b7b-rarechance', 'data-chance': pct(rc) }, rc > 0 ? `✦ ${ui('b7bRareChance', { n: Math.round(rc * 1000) / 10 })}` : ui('b7bRareNone'));
    const rules = h('p', { class: 'panel-note b7b-levelrule' }, ui('b7bLevelRule'));
    const dlg = ctx.panel('zoo-b7b zoo-b7b-breed', ui('b7bBreedTitle'), [],
      h('div', { class: 'zoo-card-head' }, portrait(a.sp, zoo.extra.b7b.fam[String(a.id)]?.v ?? '', 84), h('div', {}, h('strong', {}, animalName(a)), h('p', { class: 'zoo-sub' }, ui('b7bBreedSub', { name: spName(sp) })), rareLine(a))),
      h('div', { class: 'zoo-scroll' }, status, bond, oddsBlock, feedBlock, h('h3', { class: 'zoo-sub' }, ui('b7bChecklist')), list, centreBlock, rare, rules),
      h('div', { class: 'dialog-actions zoo-actions' }, button('pill act', () => ctx.animalCard(animalId), h('span', {}, '←'))));
    dlg.el.dataset.panel = 'breed';
    dlg.el.dataset.animal = String(a.id);
  }
  const restOf = (): number => (centreLevel(zoo) ? B.centre.rest[centreLevel(zoo) - 1] : 5);

  // ----- the family tree -----

  function kinCard(k: Kin, role = ''): HTMLElement {
    if (!k.rec) {
      const live = zoo.animals.find((x) => x.id === k.id);
      if (live) { const r = famOf(zoo, live); return kinCard({ ...k, rec: r }, role); }
      return h('div', { class: `b7b-kin unknown ${role}`.trim(), 'data-known': 0 }, h('span', { class: 'b7b-kin-q' }, '?'), h('small', {}, role === 'self' ? '' : ' '));
    }
    const r = k.rec;
    const sp = speciesOf(r.sp);
    const label = r.n || (sp ? spName(sp) : '?');
    const el = h('div', { class: `b7b-kin ${role} ${k.alive ? 'alive' : 'gone'}`.trim(), 'data-known': 1, 'data-id': k.id, 'data-level': r.lv, 'data-variant': r.v },
      portrait(r.sp, r.v, role === 'self' ? 68 : 52), h('strong', { class: 'b7b-kin-name' }, label), h('small', {}, `${r.sx === 'f' ? '♀' : '♂'} ${ui('b7bLvShort', { n: r.lv })}`), k.alive ? null : h('small', { class: 'b7b-gone' }, ui('b7bGone')));
    return el;
  }
  function familyPanel(animalId: number): void {
    const a = zoo.animals.find((x) => x.id === animalId);
    if (!a) return;
    const t = treeOf(zoo, a);
    const row = (title: UiKey, kin: Kin[], cls: string): HTMLElement => h('div', { class: `b7b-row ${cls}`, 'data-row': cls }, h('h3', { class: 'zoo-sub' }, ui(title)), h('div', { class: 'b7b-kin-row' }, ...(kin.length ? kin.map((k) => kinCard(k)) : [h('p', { class: 'panel-note' }, '—')])));
    const dlg = ctx.panel('zoo-b7b zoo-b7b-family', ui('b7bFamilyTitle'), [],
      h('div', { class: 'zoo-scroll' },
        row('b7bGrand', [...t.grand], 'grand'),
        row('b7bParents', [...t.parents], 'parents'),
        h('div', { class: 'b7b-row self' }, h('h3', { class: 'zoo-sub' }, ui('b7bYou')), h('div', { class: 'b7b-kin-row' }, kinCard(t.self, 'self'))),
        t.siblings.length ? row('b7bSiblings', t.siblings, 'siblings') : null,
        row('b7bChildren', t.children, 'children'),
        !t.parents.some((p) => p.known) && !t.siblings.length && !t.children.length ? h('p', { class: 'panel-note b7b-nofamily' }, ui('b7bNoFamily')) : null),
      h('div', { class: 'dialog-actions zoo-actions' }, button('pill act', () => ctx.animalCard(animalId), h('span', {}, '←'))));
    dlg.el.dataset.panel = 'family';
    dlg.el.dataset.animal = String(a.id);
  }

  // ----- the collector's album -----

  let albumPage: Star = 1;
  function albumPanel(page?: Star): void {
    if (page) albumPage = page;
    const gifts = zoo.extra.b7b.gifts;
    const tabs = h('div', { class: 'zoo-groups b7b-pages' }, ...([1, 2, 3] as Star[]).map((s) => {
      const st = pageState(zoo, s);
      const b = button(`pill act ${s === albumPage ? 'on' : ''} ${st.open ? '' : 'locked'}`.trim(), () => albumPanel(s), h('span', {}, `${'★'.repeat(s)}`), h('small', {}, ui('b7bDoneCount', { a: doneOn(zoo, s), b: pageOf(s).length })));
      b.dataset.page = String(s);
      b.setAttribute('aria-label', ui('b7bPageStars', { n: s }));
      return b;
    }));
    const st = pageState(zoo, albumPage);
    const giftBlock = gifts.length ? h('div', { class: 'b7-sec b7b-gifts', 'data-sec': 'gifts' }, h('h3', { class: 'zoo-sub' }, ui('b7bWaiting')),
      ...gifts.map((g, i) => {
        const sp = speciesOf(g.sp);
        const b = button('pill act primary b7b-place', () => placePanel(i), h('span', {}, ui('b7bPlaceIn')));
        b.dataset.action = 'place-gift';
        return h('div', { class: 'b7b-gift', 'data-sp': g.sp, 'data-variant': g.v }, portrait(g.sp, g.v, 56), h('div', {}, h('strong', {}, sp ? spName(sp) : g.sp), h('small', {}, `✦ ${colourName(g.sp, g.v)}`)), b);
      })) : null;
    const rows = st.open ? pageOf(albumPage).map((c) => collectionRow(c)) : [h('p', { class: 'panel-note b7b-pagelock', 'data-need': st.need - st.have }, `🔒 ${ui('b7bPageLocked', { n: st.need - st.have })}`)];
    const dlg = ctx.panel('zoo-b7b zoo-b7b-album', ui('b7bAlbum'), [],
      h('p', { class: 'panel-note b7b-help' }, ui('b7bAlbumHelp')),
      tabs,
      h('div', { class: 'zoo-scroll b7b-album-list', 'data-page': albumPage }, giftBlock, ...rows));
    dlg.el.dataset.panel = 'album';
    dlg.el.dataset.page = String(albumPage);
  }

  function collectionRow(c: Collection): HTMLElement {
    const sp = speciesOf(c.sp);
    const lock = lockOf(zoo, c);
    const prog = progressOf(zoo, c);
    const done = isDone(zoo, c);
    const full = prog >= c.count;
    const r = rewardOf(c);
    const cls = done ? 'done' : lock ? 'locked' : full ? 'ready' : '';
    let right: HTMLElement;
    if (done) right = h('span', { class: 'b7b-done' }, ui('b7bClaimed'));
    else if (lock) right = h('span', { class: 'b7b-lock' }, '🔒 ', lock.why === 'kind' ? ui('b7bLockedKind', { n: lock.level ?? 1 }) : ui('b7bLockedPage'));
    else if (full) {
      const b = button('pill act primary b7b-claim', () => claimIt(c), h('span', {}, ui('b7bClaim')));
      b.dataset.action = 'claim';
      right = b;
    } else right = h('span', { class: 'b7b-count' }, ui('b7bProgress', { a: prog, b: c.count }));
    return h('div', { class: `b7b-coll ${cls}`.trim(), 'data-coll': c.id, 'data-star': c.star, 'data-progress': prog, 'data-count': c.count, 'data-done': done ? 1 : 0 },
      portrait(c.sp, done || !lock ? c.reward : '', 52, lock ? 'dim' : ''),
      h('div', { class: 'b7b-coll-body' },
        h('strong', {}, sp ? spName(sp) : c.sp),
        h('small', {}, ui('b7bCollect', { n: c.count, l: c.lvl })),
        h('span', { class: 'meter-bar b7b-collbar' }, h('span', { class: 'meter-fill good', style: `width:${Math.round((100 * prog) / c.count)}%` })),
        h('small', { class: 'b7b-reward' }, ui('b7bReward', { money: money(r.dollars), xp: r.xp, colour: colourName(c.sp, c.reward) }))),
      right);
  }

  function claimIt(c: Collection): void {
    const r = claim(zoo, c.id, ctx.profile);
    if (!r.ok) return;
    sfx('win');
    ctx.burst(0, 0, 20);
    ctx.touched();
    ctx.bars();
    ctx.toast('zoo-yes level-up', pic('trophy', 'toast-pic'), h('strong', { 'data-b7b': 'claimed' }, ui('b7bAlbumDone')), `+${money(r.dollars)} · ${r.xp} XP`);
    if (r.award) {
      ctx.toast('zoo-yes sticker-won', stickerDefs(), stickerArt(r.award.sticker, 'toast-sticker'));
    }
    albumPanel(c.star);
  }

  /** The pens where a waiting animal can go. */
  function placePanel(giftIndex: number): void {
    const g = zoo.extra.b7b.gifts[giftIndex];
    const sp = g && speciesOf(g.sp);
    if (!g || !sp) return;
    const L = ctx.layout();
    const pens = giftPens(zoo, L, g.sp);
    const list = pens.map((p) => {
      const b = button('pill act b7b-pen-pick', () => {
        const r = placeGift(zoo, giftIndex, p.id);
        if (!r.ok) return;
        sfx('win');
        const a = zoo.animals.find((x) => x.id === r.id);
        if (a) { ctx.burst(a.x, a.y, 14); ctx.floatAt(a.x, a.y, '✦', '#ffd54f'); }
        ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), ui('b7bPlaced', { name: spName(sp) }), ui('b7bPlacedNote'));
        ctx.touched();
        ctx.bars();
        albumPanel();
      }, h('span', {}, ui('b7bPenRow', { n: p.id + 1, free: p.free, fit: pct(p.fit) })));
      b.dataset.pen = String(p.id);
      return b;
    });
    const dlg = ctx.panel('zoo-b7b zoo-b7b-place', ui('b7bPickPen'), [],
      h('div', { class: 'zoo-card-head' }, portrait(g.sp, g.v, 84), h('div', {}, h('strong', {}, spName(sp)), h('small', {}, `✦ ${colourName(g.sp, g.v)}`))),
      h('div', { class: 'zoo-scroll b7b-pen-list' }, ...(list.length ? list : [h('p', { class: 'panel-note' }, ui('b7bNoPen'))])),
      h('div', { class: 'dialog-actions zoo-actions' }, button('pill act', () => albumPanel(), h('span', {}, '←'))));
    dlg.el.dataset.panel = 'place';
  }

  /** The button for the toolbar (not spoken), with a badge when a collection can be claimed. */
  function albumTool(): HTMLButtonElement {
    const n = claimable(zoo).length + zoo.extra.b7b.gifts.length;
    const b = button('farm-tool zoo-tool t-more b7b-tool', () => albumPanel(), pic('framed-picture'), h('span', { class: 'tool-name' }, ui('b7bAlbumShort')), n ? h('span', { class: 'badge' }, String(n)) : null);
    b.dataset.tool = 'album';
    b.dataset.badge = String(n);
    return b;
  }

  // ----- the Visitor Centre -----

  function visitorPanel(): void {
    const s = zoo.stats;
    const b = zoo.extra.b7b;
    const L = ctx.layout();
    const pins = new Set(gearPins(zoo, L).map((p) => p.ex));
    const stat = (k: UiKey, v: string | number): HTMLElement => h('div', { class: 'b7b-stat' }, h('span', {}, ui(k)), h('b', {}, String(v)));
    const rows = [...new Set(zoo.animals.map((a) => a.sp))].map((id) => speciesOf(id)).filter((x): x is Species => Boolean(x)).map((sp) => {
      const list = zoo.animals.filter((a) => a.sp === sp.id);
      const lv = Math.max(...list.map((a) => animalLevel(zoo, a)));
      const exs = new Set(list.map((a) => L.exhibits.find((e) => animalsIn(zoo, L, e).some((x) => x.id === a.id))?.id).filter((x): x is number => x !== undefined));
      const low = [...exs].some((e) => pins.has(e));
      const rare = list.filter((a) => zoo.extra.b7b.fam[String(a.id)]?.v).length;
      return h('div', { class: 'b7b-ov-row', 'data-sp': sp.id, 'data-low': low ? 1 : 0 }, portrait(sp.id, '', 40), h('strong', {}, `${spName(sp)} × ${list.length}`), h('small', {}, `${ui('b7bLvShort', { n: lv })}${rare ? ` · ✦${rare}` : ''}`), h('small', { class: low ? 'b7b-low' : 'b7b-fine' }, low ? `⚠ ${ui('b7bGearLow')}` : `✓ ${ui('b7bGearOk')}`));
    });
    const album = button('pill act primary b7b-open-album', () => albumPanel(), pic('framed-picture'), h('span', {}, ui('b7bOpenAlbum')));
    album.dataset.action = 'open-album';
    const book = button('pill act', () => ctx.openBook(), pic('open-book'), h('span', {}, ui('b7bOpenBook')));
    const dlg = ctx.panel('zoo-b7b zoo-b7b-visitor', ui('b7bVisitorTitle'), [],
      h('p', { class: 'panel-note' }, ui('b7bVisitorAbout')),
      h('div', { class: 'zoo-scroll' },
        h('h3', { class: 'zoo-sub' }, ui('b7bStats')),
        h('div', { class: 'b7b-stats' }, stat('b7bStatGuests', s.guestsTotal), stat('b7bStatStars', `${'★'.repeat(zoo.stars)}`), stat('b7bStatAnimals', zoo.animals.length), stat('b7bStatBabies', s.babies), stat('b7bStatRare', b.rareBorn), stat('b7bStatAlbum', `${b.done.length}/${COLLECTIONS.length}`)),
        h('h3', { class: 'zoo-sub' }, ui('b7bOverview')),
        h('div', { class: 'b7b-overview' }, ...(rows.length ? rows : [h('p', { class: 'panel-note' }, ui('b7bNoAnimals'))]))),
      h('div', { class: 'dialog-actions zoo-actions' }, album, book));
    dlg.el.dataset.panel = 'visitor';
  }

  // ----- the pen: bigger, smaller, decoration room, popularity -----

  function penBlock(exId: number, redraw: () => void): HTMLElement | null {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    if (!ex) return null;
    const box = penBox(zoo, ex);
    const dec = decorOf(ex);
    const pop = penPopularity(zoo, L, ex);
    const info = h('div', { class: 'b7b-penfacts', 'data-used': dec.used, 'data-room': dec.room, 'data-pop': pop.total },
      h('p', { class: 'zoo-sub b7b-decor' }, '🌳 ', ui('b7bDecor', { used: dec.used, room: dec.room }), ' · ', dec.over ? ui('b7bDecorOver') : ui('b7bDecorLeft', { n: dec.left })),
      h('p', { class: 'zoo-sub b7b-pop' }, '★ ', ui('b7bPop', { n: pop.total }), ' (', ui('b7bPopParts', { a: pop.things, b: pop.animals }), ')'),
      ex.gates.length && !gateConnected(zoo, L, exId) ? h('p', { class: 'panel-note b7b-gatepath' }, ui('b7bGatePath')) : null);
    const grid = h('div', { class: 'b7b-sides' });
    if (box) {
      grid.append(h('p', { class: 'zoo-sub b7b-size', 'data-w': box.w, 'data-h': box.h }, ui('b7bPenSize', { w: box.w, h: box.h })));
      for (const s of SIDES) {
        const gw = growWhy(zoo, L, exId, s);
        const sw = shrinkWhy(zoo, L, exId, s);
        const up = button(`pill act b7b-grow ${gw ? 'dim' : ''}`.trim(), () => doGrow(exId, s, redraw), h('span', { class: 'b7b-arrow' }, SIDE_ARROW[s]), h('span', {}, ui('b7bGrow', { money: money(growPrice(box, s)) })));
        up.dataset.action = 'grow';
        up.dataset.side = s;
        up.dataset.why = gw ?? '';
        up.setAttribute('aria-label', `${ui(SIDE_KEY[s])}: ${ui('b7bGrow', { money: money(growPrice(box, s)) })}`);
        const dn = button(`pill act b7b-shrink ${sw ? 'dim' : ''}`.trim(), () => doShrink(exId, s, redraw), h('span', { class: 'b7b-arrow' }, SIDE_ARROW[s]), h('span', {}, ui('b7bShrink', { money: money(shrinkRefund(box, s)) })));
        dn.dataset.action = 'shrink';
        dn.dataset.side = s;
        dn.dataset.why = sw ?? '';
        dn.setAttribute('aria-label', `${ui(SIDE_KEY[s])}: ${ui('b7bShrink', { money: money(shrinkRefund(box, s)) })}`);
        grid.append(h('div', { class: 'b7b-side', 'data-side': s }, h('span', { class: 'b7b-side-name' }, `${SIDE_ARROW[s]} ${ui(SIDE_KEY[s])}`), up, dn));
      }
    } else grid.append(h('p', { class: 'panel-note b7b-noshape' }, ui('b7bWhyShape')));
    return h('div', { class: 'b7-sec b7b-pen', 'data-sec': 'pen' }, info, h('h3', { class: 'zoo-sub' }, ui('b7bPenTitle')), h('p', { class: 'panel-note' }, ui('b7bPenHelp')), grid);
  }
  const whyText = (w: PenWhy): string => (w === 'money' ? ui('b7bNoMoney') : ui(WHY_KEY[w]));
  function doGrow(exId: number, side: Side, redraw: () => void): void {
    const r = growPen(zoo, exId, side);
    if (!r.ok) { sfx('tap'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), whyText(r.why)); return; }
    sfx('win');
    ctx.touched();
    ctx.toast('zoo-yes', pic('zoo-pen', 'toast-pic'), ui('b7bGrown'), `-${money(r.cost)}`);
    ctx.bars();
    redraw();
  }
  function doShrink(exId: number, side: Side, redraw: () => void): void {
    const r = shrinkPen(zoo, exId, side);
    if (!r.ok) { sfx('tap'); ctx.toast('zoo-no', pic('prohibited', 'toast-pic'), whyText(r.why)); return; }
    sfx('coin');
    ctx.touched();
    ctx.toast('zoo-yes', pic('zoo-pen', 'toast-pic'), ui('b7bShrunk', { money: money(-r.cost) }));
    ctx.bars();
    redraw();
  }

  /** The message when a decoration could not be put in a pen that is full; null when the last stop was not that. */
  function capText(): string | null {
    const s = lastDecorStop();
    return s ? ui('b7bDecorFull', { used: s.used, room: s.room }) : null;
  }

  // ----- a thing's card: shelter and centre levels, tiles and popularity -----

  function upgradeRow(it: { id: number; kind: string }, kind: 'centre' | 'shelter', redraw: () => void): HTMLElement {
    const lvl = kind === 'centre' ? centreLevelOf(zoo, it.id) : shelterLevelOf(zoo, it.id);
    const price = thingUpgradePrice(zoo, it.id, kind);
    const b = button(`pill act b7-upgrade b7b-upgrade ${price === null ? 'dim' : ''}`.trim(), () => {
      const r = upgradeThing(zoo, it.id, kind);
      if (!r.ok) { ctx.toast('zoo-warn', pic(r.why === 'money' ? 'money-with-wings' : 'toolbox', 'toast-pic'), r.why === 'money' ? ui('b7bNoMoney') : ui('b7bMaxed')); return; }
      sfx('win');
      ctx.toast('zoo-yes', pic('glowing-star', 'toast-pic'), ui('b7bUpgraded', { n: r.lvl }));
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic('up-arrow'), h('span', {}, price === null ? ui('b7bMaxed') : ui('b7bUpgrade', { money: money(price) })));
    b.dataset.action = kind === 'centre' ? 'centre-upgrade' : 'shelter-upgrade';
    const label = kind === 'centre' ? ui('b7bCentreLv', { n: lvl }) : ui('b7bShelterLv', { n: lvl });
    return h('div', { class: `b7-sec b7b-${kind}`, 'data-sec': kind, 'data-level': lvl }, h('strong', {}, label), kind === 'centre' ? h('small', {}, ui('b7bCentreInfo', { a: B.centre.bond[lvl - 1], b: B.centre.rest[lvl - 1], c: pct(B.centre.bonus[lvl - 1]) })) : null, b);
  }
  function itemBlocks(it: { id: number; kind: string }, redraw: () => void): Node[] {
    const def = ITEM.get(it.kind);
    if (!def) return [];
    const out: Node[] = [];
    if (it.kind === CENTRE_ID) out.push(upgradeRow(it, 'centre', redraw));
    if (def.tag === 'shelter') out.push(upgradeRow(it, 'shelter', redraw));
    if (it.kind === 'visitor-centre') {
      const b = button('pill act primary b7b-open-visitor', () => visitorPanel(), pic('information'), h('span', {}, ui('b7bVisitorTitle')));
      b.dataset.action = 'open-visitor';
      out.push(h('div', { class: 'b7-sec', 'data-sec': 'visitor' }, b));
    }
    const note = itemNote(def);
    if (note) out.push(note);
    return out;
  }
  /** How many decoration tiles an item takes in a pen and the popularity it adds (a small line for the shop card and the thing's card). */
  function itemNote(def: Item): HTMLElement | null {
    if (def.building) return null;
    const c = decorCost(def);
    return h('p', { class: 'zoo-sub b7b-itemnote', 'data-tiles': c, 'data-pop': def.appeal }, c ? ui('b7bTiles', { n: c }) : ui('b7bTilesFree'), def.appeal ? ` · ${ui('b7bItemPop', { n: def.appeal })}` : '');
  }
  function shopNote(def: Item): HTMLElement | null {
    if (def.building || !['scenery', 'habitat', 'toys'].includes(def.cat)) return null;
    const c = decorCost(def);
    return h('small', { class: 'b7b-shopnote', 'data-tiles': c }, c ? ui('zuxSpaceN', { n: c }) : ui('zuxSpaceFree'), def.appeal ? h('span', { class: 'b7b-shop-pop' }, ui('b7bItemPop', { n: def.appeal })) : '');
  }

  return {
    animalButtons, faceOf, rareLine, breedPanel, familyPanel, albumPanel, albumTool, visitorPanel, penBlock, itemBlocks, shopNote, capText, portrait,
    debug: { doGrow, doShrink, placePanel, claimIt, kinOf: (id: number) => kinOf(zoo, id), penPopularity, shelterNeed, penShelterLevel, variantsOf, layoutOf, variantIds },
  };
}
export type B7b = ReturnType<typeof createB7b>;
