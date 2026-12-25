// The parts of the zoo screen that belong to batch 7a: the level chip and the level-up celebration, the animal's level and sex, pins (coins, low equipment,
// someone who wants to play or drink), the hands-on care games (clean a pen, play with an animal, pet), equipment charges and the tills.
// Built from the zoo and a few hooks of the screen (see B7aCtx). Shown text only: nothing here is spoken.
import './zoo-b7a.css';
import { lang, ui, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { stageOf } from './growth';
import { animalsIn } from './habitat';
import { ENTRANCE, type Layout } from './layout';
import type { PanelCtx } from './panels';
import { animalLevel, animalProgress, appealBonus, sexOf, switchSex } from './b7a-animals';
import { piles, pet, play, sweep, toyChoices, likesToy, giveWater, wants } from './b7a-care';
import { chargeShare, equipClass, gearOf, gearPins, gearUpgradePrice, hasGear, isEmpty, refill, refillCost, upgradeGear } from './b7a-equip';
import { GATE, collect, hasTill, tillCap, tillHas, tillLevel, tillMaxLevel, tillPins, tillUpgradePrice, upgradeTill } from './b7a-tills';
import { lastLimit, levelOpen, maxPlayerLevel, nextSpeciesLevel, opensAt, playerLevel, playerProgress, speciesLimit, takeLevelUps, unlockLevel, type LevelUp } from './b7a-xp';
import { ZOO_CONFIG as C } from './zoo-config';
import type { Species, ZooAnimal } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const itemName = (d: Item): string => d.name[lang()];
const animalName = (a: ZooAnimal): string => a.name || (speciesOf(a.sp) ? spName(speciesOf(a.sp)!) : '');

export interface B7aCtx extends PanelCtx {
  floatAt(x: number, y: number, text: string, colour?: string): void;
  burst(x: number, y: number, n?: number): void;
  speciesThumb(sp: Species, size?: number): HTMLElement;
  itemThumb(it: Item, size?: number): HTMLElement;
  /** the layer that the pins hang in, the chip that dollars are counted in, and where a world position is on the screen right now */
  pinLayer: HTMLElement;
  dollarChip: HTMLElement;
  project(x: number, y: number): { x: number; y: number };
  view(): { w: number; h: number; zoom: number };
  /** pins show only while the child is just looking at the zoo (not building) */
  playing(): boolean;
  layout(): Layout;
  /** open the card of an animal again (after a change) */
  animalCard(id: number): void;
}

interface PinEl { el: HTMLButtonElement; at: string; x: number; y: number; slot: number; ex: number | null; kind: string }

export function createB7a(ctx: B7aCtx) {
  const zoo = ctx.zoo;

  // ----- the level chip, the level panel and the celebration -----

  const chip = button('pill farm-chip zoo-chip b7-level-chip', () => levelPanel());
  chip.dataset.action = 'level';
  const cel = h('div', { class: 'b7-cel', hidden: true });
  ctx.pinLayer.parentElement?.append(cel);

  function drawChip(): void {
    const pr = playerProgress(zoo);
    chip.replaceChildren(h('span', { class: 'b7-lv-word' }, ui('b7aLevelShort')), h('span', { class: 'ra-num b7-lv-num' }, String(pr.lvl)), h('span', { class: 'ra-bar', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(pr.pct * 100)}%` })));
    chip.dataset.level = String(pr.lvl);
    chip.dataset.xp = String(Math.round(zoo.extra.b7a.xp));
    chip.setAttribute('aria-label', `${ui('b7aLevelTitle')}: ${pr.lvl}`);
  }

  function nameOfId(id: string): string {
    const sp = speciesOf(id);
    if (sp) return spName(sp);
    return ITEM.get(id)?.name[lang()] ?? id;
  }

  function celebrate(lu: LevelUp): void {
    sfx('win');
    ctx.burst(ENTRANCE.x + 0.5, ENTRANCE.y + 0.5, 26);
    const names = lu.opens.slice(0, 3).map(nameOfId);
    cel.replaceChildren(h('div', { class: 'b7-cel-card' },
      h('div', { class: 'b7-cel-stars', 'aria-hidden': 'true' }, '★ ★ ★'),
      h('strong', { class: 'b7-cel-title', 'data-level': lu.level }, ui('b7aLevelUp', { n: lu.level })),
      h('span', { class: 'b7-cel-sub' }, ui('b7aLevelUpSub', { money: money(lu.dollars) })),
      names.length ? h('span', { class: 'b7-cel-open' }, `${ui('b7aOpensNow')} ${names.join(', ')}${lu.opens.length > 3 ? ` ${ui('b7aOpensMore', { n: lu.opens.length - 3 })}` : ''}`) : null));
    cel.hidden = false;
    cel.classList.remove('go');
    void cel.offsetWidth;
    cel.classList.add('go');
    window.setTimeout(() => { cel.hidden = true; }, 3800);
    ctx.touched();
  }

  /** the next things that open, by level (names of items and kinds of animal) */
  function nextOpens(): Array<{ level: number; names: string[] }> {
    const out: Array<{ level: number; names: string[] }> = [];
    const now = playerLevel(zoo);
    for (let l = now + 1; l <= maxPlayerLevel() && out.length < 3; l++) {
      const ids = opensAt(l);
      if (ids.length) out.push({ level: l, names: ids.slice(0, 4).map(nameOfId) });
    }
    return out;
  }

  function levelPanel(): void {
    const pr = playerProgress(zoo);
    const sample = SAMPLE_SPECIES();
    const lim = sample ? speciesLimit(zoo, sample) : C.speciesLimit.base;
    const nextLim = sample ? nextSpeciesLevel(pr.lvl, sample) : 0;
    ctx.panel('zoo-b7a zoo-b7a-level', ui('b7aLevelTitle'), [],
      h('div', { class: 'b7-level-big' }, h('span', { class: 'ra-num b7-lv-num big', 'data-level': pr.lvl }, String(pr.lvl)), h('div', { class: 'b7-level-bar' }, h('span', { class: 'ra-bar wide' }, h('i', { style: `width:${Math.round(pr.pct * 100)}%` })), h('small', {}, pr.left ? ui('b7aXpLeft', { n: pr.left, l: pr.lvl + 1 }) : ui('b7aXpMax')))),
      h('p', { class: 'panel-note' }, ui('b7aXpHelp')),
      h('div', { class: 'zoo-scroll' },
        nextOpens().length ? h('h3', { class: 'zoo-sub' }, ui('b7aNextOpen')) : null,
        ...nextOpens().map((o) => h('div', { class: 'b7-open-row', 'data-level': o.level }, h('b', {}, ui('b7aLevel', { n: o.level })), h('span', {}, o.names.join(', ')))),
        h('h3', { class: 'zoo-sub' }, ui('b7aLimits')),
        h('p', { class: 'panel-note b7-limit-line' }, nextLim ? ui('b7aLimitLine', { n: lim, l: nextLim }) : ui('b7aLimitLineMax', { n: lim }))));
  }
  const SAMPLE_SPECIES = (): string | null => zoo.animals.find((a) => !a.baby)?.sp ?? null;

  // ----- limits, locked cards -----

  /** The words for the limit that stopped a purchase (or null when it was not a limit). */
  function limitText(): string | null {
    const l = lastLimit();
    if (!l) return null;
    if (l.kind === 'species') {
      const sp = speciesOf(l.id);
      return l.nextLevel ? ui('b7aSpeciesCap', { n: l.have, name: sp ? spName(sp) : '', l: l.nextLevel }) : ui('b7aSpeciesCapMax', { n: l.have, name: sp ? spName(sp) : '' });
    }
    return l.nextLevel ? ui('b7aShopCap', { n: l.limit, l: l.nextLevel }) : ui('b7aShopCapMax', { n: l.limit });
  }
  /** What a locked card shows: the zoo level it needs (when the level is what is missing), otherwise the star rating that the card always said. */
  function lockLabel(id: string, stars: number): { level: number | null; text: string } {
    const need = unlockLevel(id, stars);
    return levelOpen(zoo, id, stars) ? { level: null, text: `★${stars}` } : { level: need, text: ui('b7aLevel', { n: need }) };
  }

  // ----- the animal card -----

  function levelBadge(a: ZooAnimal): HTMLElement {
    const lv = animalLevel(zoo, a);
    const bonus = appealBonus(zoo, a);
    return h('div', { class: 'b7-animal-level', 'data-level': lv },
      h('span', { class: 'ra-num' }, String(lv)),
      h('div', { class: 'b7-al-body' },
        h('strong', {}, ui('b7aAnimalLevel', { n: lv })),
        h('span', { class: 'ra-bar wide' }, h('i', { style: `width:${Math.round(animalProgress(zoo, a) * 100)}%` })),
        bonus > 0 ? h('small', {}, ui('b7aAppeal', { n: bonus.toFixed(2).replace(/0+$/, '').replace(/\.$/, '') })) : null,
        stageOf(a) === 'baby' ? h('small', { class: 'b7-baby-draw' }, `${ui('b7aBabyDraw')}`) : null));
  }

  /** The level and the switch between boy and girl, for the animal's card. */
  function animalBlock(a: ZooAnimal, redraw: () => void): Node {
    const sex = sexOf(zoo, a);
    const sw = button(`pill act b7-sex ${sex === 'f' ? 'f' : 'm'}`, () => {
      const now = switchSex(zoo, a);
      ctx.touched();
      sfx('star');
      ctx.floatAt(a.x, a.y, now === 'f' ? '♀' : '♂', now === 'f' ? '#f48fb1' : '#64b5f6');
      redraw();
    }, h('span', { class: 'b7-sex-mark', 'aria-hidden': 'true' }, sex === 'f' ? '♀' : '♂'), h('span', {}, ui(sex === 'f' ? 'b7aSexF' : 'b7aSexM')), h('small', {}, ui('b7aSexHelp')));
    sw.dataset.action = 'sex';
    sw.dataset.sex = sex;
    sw.setAttribute('aria-label', `${ui('b7aSexNow', { sex: ui(sex === 'f' ? 'b7aSexF' : 'b7aSexM') })}. ${ui('b7aSexHelp')}`);
    return h('div', { class: 'b7-sec b7-animal-sec', 'data-sec': 'level' }, levelBadge(a), sw);
  }

  /** Pet and play buttons for the animal's card. */
  function animalActions(a: ZooAnimal, redraw: () => void): HTMLElement[] {
    const petB = button('pill act b7-pet', () => {
      const r = pet(zoo, a.id);
      if (!r.ok) return;
      ctx.touched();
      sfx('star');
      heartsOver(petB, 3);
      ctx.floatAt(a.x, a.y, '♥', '#f06292');
      ctx.burst(a.x, a.y, 3);
      if (r.levelUp) levelToast(a);
      ctx.bars();
      // (the card stays open: the child can pet again and again)
      const lvl = document.querySelector<HTMLElement>('.b7-animal-level');
      if (lvl) lvl.replaceWith(levelBadge(a));
    }, pic('red-heart'), h('span', {}, ui('b7aPet')));
    petB.dataset.action = 'pet';
    const playB = button('pill act b7-play', () => playGame(a, redraw), pic('soccer-ball'), h('span', {}, ui('b7aPlay')));
    playB.dataset.action = 'play';
    return [petB, playB];
  }
  const levelToast = (a: ZooAnimal): void => { ctx.toast('zoo-yes', pic('glowing-star', 'toast-pic'), ui('b7aAnimalUp', { name: animalName(a) })); };

  /** hearts that pop up from a button (a little animation, no sound needed) */
  function heartsOver(from: HTMLElement, n: number): void {
    for (let i = 0; i < n; i++) {
      const hh = h('span', { class: 'b7-heart', 'aria-hidden': 'true' }, '♥');
      hh.style.setProperty('--dx', `${(Math.random() - 0.5) * 70}px`);
      hh.style.animationDelay = `${i * 0.09}s`;
      from.append(hh);
      window.setTimeout(() => hh.remove(), 1300);
    }
  }

  // ----- the pen's care buttons -----

  function penActions(exId: number, redraw: () => void): HTMLElement[] {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    if (!ex || !animalsIn(zoo, L, ex).length) return [];
    const n = piles(zoo, L, exId);
    const clean = button(`pill act b7-clean ${n ? '' : 'dim'}`.trim(), () => cleanGame(exId, redraw), pic('broom'), h('span', {}, ui('b7aClean')), n ? h('small', { class: 'b7-count', 'data-piles': n }, String(n)) : null);
    clean.dataset.action = 'clean';
    clean.dataset.piles = String(n);
    const drink = button('pill act b7-water', () => {
      const got = giveWater(zoo, L, exId);
      ctx.touched();
      if (got) { sfx('star'); ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), ui('b7aWatered')); } else ctx.toast('zoo-warn', pic('droplet', 'toast-pic'), ui('b7aWaterNone'));
      ctx.bars();
      redraw();
    }, pic('droplet'), h('span', {}, ui('b7aWater')));
    drink.dataset.action = 'water';
    return [clean, drink];
  }

  // ----- the games -----

  function stageBox(cls: string): HTMLElement {
    return h('div', { class: `b7-stage ${cls}`.trim() });
  }

  /** Clean a pen: piles of mess to tap or swipe away (the pen's dirt goes down as they go). */
  function cleanGame(exId: number, back: () => void): void {
    const L = ctx.layout();
    const ex = L.exhibits[exId];
    const list = ex ? animalsIn(zoo, L, ex) : [];
    const all = piles(zoo, L, exId);
    if (!list.length) return;
    if (!all) {
      ctx.toast('zoo-yes', pic('broom', 'toast-pic'), ui('b7aCleanNone'));
      return;
    }
    const st = stageBox('b7-clean-stage');
    const sp = speciesOf(list[0].sp);
    if (sp) st.append(h('div', { class: 'b7-peeker' }, ctx.speciesThumb(sp, 84)));
    let left = all;
    let swept = 0;
    let dollars = 0;
    const count = h('p', { class: 'b7-progress', 'data-left': left }, ui('b7aCleanCount', { a: 0, b: all }));
    const broom = h('span', { class: 'b7-broom', 'aria-hidden': 'true' }, pic('broom'));
    st.append(broom);
    const els: HTMLElement[] = [];
    const finish = (): void => {
      sfx('win');
      ctx.toast('zoo-yes', pic('broom', 'toast-pic'), ui('b7aCleanDone', { money: money(dollars) }));
      ctx.burst(list[0].x, list[0].y, 10);
      ctx.touched();
      ctx.bars();
      window.setTimeout(() => { ctx.close(); back(); }, 700);
    };
    const wipe = (m: HTMLElement): void => {
      if (m.dataset.gone) return;
      m.dataset.gone = '1';
      const r = sweep(zoo, L, exId, 1, left);
      left--;
      swept++;
      dollars += r.dollars;
      sfx('coin');
      m.classList.add('gone');
      window.setTimeout(() => m.remove(), 380);
      count.textContent = ui('b7aCleanCount', { a: swept, b: all });
      count.dataset.left = String(left);
      st.dataset.left = String(left);
      ctx.touched();
      if (left <= 0) finish();
    };
    for (let i = 0; i < all; i++) {
      // (spread over the yard in a fixed pattern, so that it is never hidden behind the animal)
      const x = 10 + ((i * 37 + 13) % 78);
      const y = 14 + ((i * 53 + 7) % 66);
      const m = h('button', { class: 'b7-mess', type: 'button', 'aria-label': ui('b7aClean') }, h('i', {}), h('i', {}), h('i', {})) as HTMLButtonElement;
      m.style.left = `${x}%`;
      m.style.top = `${y}%`;
      m.style.setProperty('--r', `${(i * 47) % 360}deg`);
      m.addEventListener('click', () => wipe(m));
      els.push(m);
      st.append(m);
    }
    st.dataset.left = String(left);
    // sweeping: the broom follows the finger, and everything it passes is swept away
    let down = false;
    const at = (e: PointerEvent): { x: number; y: number } => { const r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    st.addEventListener('pointerdown', (e) => { down = true; const p = at(e); broom.style.transform = `translate(${p.x}px, ${p.y}px)`; broom.classList.add('on'); });
    st.addEventListener('pointermove', (e) => {
      const p = at(e);
      broom.style.transform = `translate(${p.x}px, ${p.y}px)`;
      if (!down) return;
      const r = st.getBoundingClientRect();
      for (const m of els) {
        if (m.dataset.gone) continue;
        const b = m.getBoundingClientRect();
        if (Math.hypot(b.left + b.width / 2 - r.left - p.x, b.top + b.height / 2 - r.top - p.y) < 36) wipe(m);
      }
    });
    const up = (): void => { down = false; broom.classList.remove('on'); };
    st.addEventListener('pointerup', up);
    st.addEventListener('pointercancel', up);
    st.addEventListener('pointerleave', up);
    const d = ctx.panel('zoo-b7a zoo-b7a-game zoo-b7a-clean-panel', ui('b7aCleanTitle'), [], h('p', { class: 'panel-note' }, ui('b7aCleanHelp')), st, count);
    d.el.dataset.game = 'clean';
  }

  /** Play with an animal: choose a toy, then tap or drag it about; the animal runs after it and gets happier. */
  function playGame(a: ZooAnimal, back: () => void): void {
    const sp = speciesOf(a.sp);
    if (!sp) return;
    const toys = toyChoices(a.sp).map((k) => ITEM.get(k)!).filter(Boolean);
    const st = stageBox('b7-play-stage');
    const pal = h('div', { class: 'b7-peeker b7-pal' }, ctx.speciesThumb(sp, 96));
    st.append(pal);
    const need = C.care.playTaps;
    let taps = 0;
    let toy: Item | null = null;
    const toyEl = h('span', { class: 'b7-toy', hidden: true });
    st.append(toyEl);
    const count = h('p', { class: 'b7-progress', 'data-taps': 0 }, '');
    const picker = h('div', { class: 'b7-toy-row' }, ...toys.map((it) => {
      const b = button('b7-toy-btn', () => choose(it), ctx.itemThumb(it, 56), h('small', {}, itemName(it)), likesToy(a.sp, it.id) ? h('em', { class: 'b7-likes' }, '♥') : null);
      b.dataset.toy = it.id;
      if (likesToy(a.sp, it.id)) b.classList.add('liked');
      return b;
    }));
    const help = h('p', { class: 'panel-note b7-play-help' }, ui('b7aPlayPick'));
    function choose(it: Item): void {
      toy = it;
      toyEl.replaceChildren(ctx.itemThumb(it, 48));
      toyEl.hidden = false;
      toyEl.style.left = '50%';
      toyEl.style.top = '70%';
      for (const b of picker.querySelectorAll<HTMLElement>('.b7-toy-btn')) b.classList.toggle('on', b.dataset.toy === it.id);
      help.textContent = `${ui('b7aPlayHelp', { name: animalName(a) })}${likesToy(a.sp, it.id) ? ` ${ui('b7aPlayLikes')}` : ''}`;
      st.dataset.toy = it.id;
      count.textContent = `${taps}/${need}`;
    }
    const moveTo = (px: number, py: number): void => {
      const r = st.getBoundingClientRect();
      const x = Math.max(8, Math.min(92, ((px - r.left) / r.width) * 100));
      const y = Math.max(25, Math.min(88, ((py - r.top) / r.height) * 100));
      toyEl.style.left = `${x}%`;
      toyEl.style.top = `${y}%`;
      pal.style.left = `${x}%`;
      pal.style.top = `${Math.max(18, y - 16)}%`;
      pal.classList.remove('hop');
      void pal.offsetWidth;
      pal.classList.add('hop');
    };
    let drag = false;
    let finished = false;
    const hit = (e: PointerEvent): void => {
      if (!toy || finished) return;
      moveTo(e.clientX, e.clientY);
      taps++;
      sfx('tap');
      heartsOver(pal, 1);
      count.textContent = `${taps}/${need}`;
      st.dataset.taps = String(taps);
      count.dataset.taps = String(taps);
      if (taps >= need) done();
    };
    st.addEventListener('pointerdown', (e) => { drag = true; hit(e); });
    st.addEventListener('pointermove', (e) => { if (drag && toy && !finished) moveTo(e.clientX, e.clientY); });
    const stop = (): void => { drag = false; };
    st.addEventListener('pointerup', stop);
    st.addEventListener('pointercancel', stop);
    function done(): void {
      finished = true;
      const r = play(zoo, a.id, toy!.id);
      sfx('win');
      ctx.floatAt(a.x, a.y, `+${r.happy} ♥`, '#f48fb1');
      ctx.burst(a.x, a.y, 8);
      ctx.toast('zoo-yes', pic('soccer-ball', 'toast-pic'), ui('b7aPlayDone', { name: animalName(a), xp: C.xp.play }));
      if (r.levelUp) levelToast(a);
      ctx.touched();
      ctx.bars();
      window.setTimeout(() => { ctx.close(); back(); }, 800);
    }
    const d = ctx.panel('zoo-b7a zoo-b7a-game zoo-b7a-play-panel', ui('b7aPlayTitle', { name: animalName(a) }), [], help, picker, st, count);
    d.el.dataset.game = 'play';
  }

  // ----- equipment and tills on a thing's card -----

  function gearBlock(it: { id: number; kind: string }, redraw: () => void): Node | null {
    const placed = zoo.items.find((x) => x.id === it.id);
    const def = ITEM.get(it.kind);
    const cls = equipClass(it.kind);
    if (!placed || !def || !cls) return null;
    const g = gearOf(zoo, placed);
    const share = chargeShare(zoo, placed);
    const q = refillCost(zoo, placed);
    const label = ui(cls === 'toy' ? 'b7aRepair' : 'b7aRefill', { money: money(q.cost) });
    const fillB = button(`pill act b7-refill ${q.missing ? '' : 'dim'}`.trim(), () => {
      const r = refill(zoo, it.id);
      if (!r.ok) { ctx.toast('zoo-warn', pic(r.why === 'money' ? 'money-with-wings' : 'toolbox', 'toast-pic'), r.why === 'money' ? ui('b7aNoMoney') : ui('b7aGearFull')); return; }
      sfx('coin');
      ctx.floatAt(placed.x + 0.5, placed.y + 0.5, `-${money(r.cost)}`, '#ffab91');
      ctx.toast('zoo-yes', pic('toolbox', 'toast-pic'), ui('b7aFilled', { money: money(r.cost) }));
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic(cls === 'toy' ? 'hammer-and-wrench' : 'bucket'), h('span', {}, label));
    fillB.dataset.action = 'refill';
    const price = gearUpgradePrice(zoo, placed);
    const upB = button(`pill act b7-upgrade ${price === null ? 'dim' : ''}`.trim(), () => {
      const r = upgradeGear(zoo, it.id);
      if (!r.ok) { ctx.toast('zoo-warn', pic(r.why === 'money' ? 'money-with-wings' : 'toolbox', 'toast-pic'), r.why === 'money' ? ui('b7aNoMoney') : ui('b7aMaxed')); return; }
      sfx('win');
      ctx.toast('zoo-yes', pic('glowing-star', 'toast-pic'), ui('b7aUpgraded', { n: r.lvl }));
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic('up-arrow'), h('span', {}, price === null ? ui('b7aMaxed') : ui('b7aUpgrade', { money: money(price) })));
    upB.dataset.action = 'gear-upgrade';
    const kind: UiKey = cls === 'feed' ? 'b7aGearFeed' : cls === 'water' ? 'b7aGearWater' : 'b7aGearToy';
    return h('div', { class: 'b7-sec b7-gear', 'data-sec': 'gear', 'data-charge': Math.round(g.c), 'data-max': g.max, 'data-level': g.lvl },
      h('div', { class: 'b7-gear-head' }, h('strong', {}, `${ui(kind)} · ${ui('b7aGearLevel', { n: g.lvl })}`), h('span', {}, ui('b7aGearCount', { c: Math.round(g.c), max: g.max }))),
      h('div', { class: 'zoo-meter' }, h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${share > 0.5 ? 'good' : share > C.equip.lowAt ? 'mid' : 'bad'}`, style: `width:${Math.round(share * 100)}%` }))),
      h('p', { class: 'panel-note' }, isEmpty(zoo, placed) ? ui('b7aGearEmpty') : ui('b7aGearOk')),
      h('div', { class: 'b7-row' }, fillB, upB));
  }

  function tillBlock(key: string, redraw: () => void): Node {
    const has = Math.floor(tillHas(zoo, key));
    const cap = tillCap(zoo, key);
    const lvl = tillLevel(zoo, key);
    const colB = button(`pill act primary b7-collect ${has > 0 ? '' : 'dim'}`.trim(), () => {
      const n = collect(zoo, key);
      if (n <= 0) { ctx.toast('zoo-warn', pic('coin', 'toast-pic'), ui('b7aTillEmpty')); return; }
      sfx('coin');
      coinFly(colB, n);
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic('money-bag'), h('span', {}, ui('b7aCollect', { money: money(has) })));
    colB.dataset.action = 'collect';
    const price = tillUpgradePrice(zoo, key);
    const upB = button(`pill act b7-upgrade ${price === null ? 'dim' : ''}`.trim(), () => {
      const r = upgradeTill(zoo, key);
      if (!r.ok) { ctx.toast('zoo-warn', pic('coin', 'toast-pic'), r.why === 'money' ? ui('b7aNoMoney') : ui('b7aMaxed')); return; }
      sfx('win');
      ctx.toast('zoo-yes', pic('money-bag', 'toast-pic'), ui('b7aTillUpDone'));
      ctx.touched();
      ctx.bars();
      redraw();
    }, pic('up-arrow'), h('span', {}, price === null ? ui('b7aMaxed') : ui('b7aTillUp', { money: money(price) })));
    upB.dataset.action = 'till-upgrade';
    const share = cap ? Math.min(1, tillHas(zoo, key) / cap) : 0;
    return h('div', { class: 'b7-sec b7-till', 'data-sec': 'till', 'data-till': has, 'data-cap': cap, 'data-level': lvl, 'data-max': tillMaxLevel(key) },
      h('div', { class: 'b7-gear-head' }, h('strong', {}, `${ui(key === GATE ? 'b7aGateTill' : 'b7aTill')} · ${ui('b7aGearLevel', { n: lvl })}`), h('span', {}, ui('b7aTillHas', { money: money(has), cap: money(cap) }))),
      h('div', { class: 'zoo-meter' }, h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${share > 0.9 ? 'bad' : 'mid'}`, style: `width:${Math.round(share * 100)}%` }))),
      h('p', { class: 'panel-note' }, share >= C.tills.fullAt ? ui('b7aTillFull') : ui('b7aTillHelp')),
      h('div', { class: 'b7-row' }, colB, upB));
  }

  /** What a thing's card adds: its till (when it takes a fee) and its charges (when it runs down). */
  function itemBlocks(it: { id: number; kind: string }, redraw: () => void): Node[] {
    const out: Node[] = [];
    if (hasTill(it.kind)) out.push(tillBlock(String(it.id), redraw));
    if (hasGear(it.kind)) { const g = gearBlock(it, redraw); if (g) out.push(g); }
    return out;
  }
  const gateBlock = (redraw: () => void): Node => tillBlock(GATE, redraw);

  // ----- coins that fly to the dollars -----

  function coinFly(from: HTMLElement, n: number): void {
    const a = from.getBoundingClientRect();
    const b = ctx.dollarChip.getBoundingClientRect();
    const count = Math.min(8, Math.max(3, Math.round(Math.log2(n + 1))));
    for (let i = 0; i < count; i++) {
      const c = h('span', { class: 'b7-coin', 'aria-hidden': 'true' }, '$');
      c.style.left = `${a.left + a.width / 2}px`;
      c.style.top = `${a.top + a.height / 2}px`;
      document.body.append(c);
      const dx = b.left + b.width / 2 - (a.left + a.width / 2);
      const dy = b.top + b.height / 2 - (a.top + a.height / 2);
      const anim = c.animate([
        { transform: 'translate(-50%, -50%) scale(0.6)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.3 + (i - count / 2) * 16}px), calc(-50% + ${dy * 0.3 - 50}px)) scale(1.1)`, opacity: 1, offset: 0.35 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.5)`, opacity: 0.9 },
      ], { duration: 700 + i * 70, delay: i * 60, easing: 'ease-in', fill: 'forwards' });
      anim.onfinish = () => c.remove();
      window.setTimeout(() => c.remove(), 1800);
    }
    dollarPop();
  }
  function dollarPop(): void {
    ctx.dollarChip.classList.remove('b7-pop');
    void ctx.dollarChip.offsetWidth;
    ctx.dollarChip.classList.add('b7-pop');
  }

  // ----- pins -----

  const pinEls = new Map<string, PinEl>();
  interface Want7 { key: string; kind: 'coin' | 'gear' | 'play' | 'water'; x: number; y: number; ex: number | null; label: string; badge?: string; tap: () => void; high: boolean }

  function wantsNow(): Want7[] {
    if (!ctx.playing()) return [];
    const L = ctx.layout();
    const out: Want7[] = [];
    for (const p of tillPins(zoo)) {
      out.push({ key: `coin:${p.key}`, kind: 'coin', x: p.x, y: p.y, ex: null, label: ui('b7aPinCoin'), badge: money(p.n), high: true, tap: () => {
        const el = pinEls.get(`coin:${p.key}`)?.el;
        const n = collect(zoo, p.key);
        if (n > 0) {
          sfx('coin');
          if (el) coinFly(el, n);
          ctx.floatAt(p.x, p.y, `+${money(n)}`, '#fff59d');
          ctx.touched();
          ctx.bars();
        }
      } });
    }
    for (const g of gearPins(zoo, L)) {
      out.push({ key: `gear:${g.id}`, kind: 'gear', x: g.x, y: g.y, ex: null, label: ui('b7aPinGear'), high: g.empty, tap: () => {
        const r = refill(zoo, g.id);
        if (r.ok) {
          sfx('coin');
          ctx.floatAt(g.x, g.y, `-${money(r.cost)}`, '#ffab91');
          ctx.touched();
          ctx.bars();
        } else if (r.why === 'money') ctx.toast('zoo-warn', pic('money-with-wings', 'toast-pic'), ui('b7aNoMoney'));
      } });
    }
    for (const w of wants(zoo, L)) {
      const ex = L.exhibits[w.ex];
      if (!ex || !ex.tiles.length) continue;
      let sx = 0;
      let sy = 0;
      for (const [x, y] of ex.tiles) { sx += x; sy += y; }
      const a = zoo.animals.find((z) => z.id === w.animal);
      out.push({ key: `${w.kind}:${w.ex}`, kind: w.kind, x: sx / ex.tiles.length + 0.5, y: sy / ex.tiles.length + 0.5, ex: w.ex, label: ui(w.kind === 'play' ? 'b7aPinPlay' : 'b7aPinWater'), high: false, tap: () => {
        if (w.kind === 'water') {
          const got = giveWater(zoo, L, w.ex);
          if (got) { sfx('star'); ctx.floatAt(sx / ex.tiles.length + 0.5, sy / ex.tiles.length + 0.5, '💧', '#81d4fa'); ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), ui('b7aWatered')); ctx.touched(); ctx.bars(); }
        } else if (a) playGame(a, () => ctx.animalCard(a.id));
      } });
    }
    return out;
  }

  /** Makes the pin buttons match what is wanted now (called with the bars, about once a second). */
  function syncPins(): void {
    const want = wantsNow();
    const keep = new Set<string>();
    const slots = new Map<number, number>();
    for (const w of want) {
      keep.add(w.key);
      let slot = 0;
      if (w.ex !== null) { slot = slots.get(w.ex) ?? 0; slots.set(w.ex, slot + 1); }
      const old = pinEls.get(w.key);
      if (old) {
        old.x = w.x; old.y = w.y; old.slot = slot;
        const b = old.el.querySelector('.b7-pin-badge');
        if (b && w.badge) b.textContent = w.badge;
        old.el.classList.toggle('high', w.high);
        continue;
      }
      const icon = w.kind === 'coin' ? 'money-bag' : w.kind === 'gear' ? 'wrench' : w.kind === 'water' ? 'droplet' : 'soccer-ball';
      const el = button(`ra-pin b7-pin b7-pin-${w.kind} ${w.high ? 'high' : ''}`.trim(), () => w.tap(), h('span', { class: 'ra-pin-in' }, pic(icon)), w.badge ? h('span', { class: 'b7-pin-badge' }, w.badge) : null);
      el.dataset.pin = `b7-${w.kind}`;
      el.dataset.key = w.key;
      el.setAttribute('aria-label', w.label);
      el.hidden = true;
      ctx.pinLayer.append(el);
      pinEls.set(w.key, { el, at: '', x: w.x, y: w.y, slot, ex: w.ex, kind: w.kind });
    }
    for (const [k, v] of pinEls) if (!keep.has(k)) { v.el.remove(); pinEls.delete(k); }
    place();
  }

  /** Puts each pin over its place (every frame: the picture moves and zooms); a pin that would stick out of the picture is hidden. */
  function place(): void {
    if (!pinEls.size) return;
    const view = ctx.view();
    const pad = 26;
    const L = ctx.layout();
    for (const v of pinEls.values()) {
      let s = ctx.project(v.x, v.y);
      let x: number;
      let y: number;
      if (v.ex !== null) {
        // (hangs over the top corner of the pen, beside the pen's own pin)
        const ex = L.exhibits[v.ex];
        if (ex) for (const [tx, ty] of ex.tiles) { const t = ctx.project(tx + 0.5, ty + 0.5); if (t.y < s.y) s = t; }
        x = Math.round(s.x + (v.slot + 1) * 40);
        y = Math.round(s.y - 34 * view.zoom);
      } else {
        x = Math.round(s.x);
        y = Math.round(s.y - (v.kind === 'coin' ? 56 : 40) * view.zoom);
      }
      const hide = x < pad || x > view.w - pad || y < 2 * pad + 8 || y > view.h - 8;
      // (just under the top bar and the level chip a pin slides down a little instead of hiding behind them)
      if (!hide && y < 150) y = 150;
      const at = hide ? 'h' : `${x},${y}`;
      if (at === v.at) continue;
      v.at = at;
      v.el.hidden = hide;
      if (!hide) v.el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
    }
  }

  /** Called with the bars: the chip, any level-ups (a celebration for each, one after the other) and the pins. */
  let celebrating = false;
  function sync(): void {
    drawChip();
    const ups = takeLevelUps(zoo);
    if (ups.length && !celebrating) {
      celebrating = true;
      ups.forEach((u, i) => window.setTimeout(() => { celebrate(u); if (i === ups.length - 1) celebrating = false; }, i * 3900));
    }
    syncPins();
  }

  return {
    chip, sync, place, limitText, lockLabel, cleanPen: cleanGame, animalBlock, animalActions, penActions, itemBlocks, gateBlock, levelPanel, celebrate,
    /** (tests) what the pins show, and ways to reach the games */
    debug: { pins: () => [...pinEls.entries()].map(([k, v]) => ({ key: k, kind: v.kind, hidden: v.el.hidden })), playGame, cleanGame, wantsNow },
  };
}

export type B7a = ReturnType<typeof createB7a>;
