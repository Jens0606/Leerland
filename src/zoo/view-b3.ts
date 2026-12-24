// The parts of the zoo screen that belong to batch 3: naming a baby, the age and breeding lines of an animal's card, the food picker and the trough, the
// toys' "likes" hints, the card album with the facts, and the sound game. Built from the zoo and a few hooks of the screen (see PanelCtx).
import { saveRound } from '../db';
import { farmRound } from '../farm/store';
import { lang, t, ui, type UiKey } from '../i18n';
import { normChallenge } from '../levels';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { dayNumber, noteLearning } from './bonus';
import { relocateAnimal, nameAnimal } from './actions';
import { breedInfo, type BreedWhy } from './breeding';
import { ITEM } from './catalogue';
import { cardOf, CARD_TOTAL, unlocked, unlockedCount } from './cards';
import { speciesOf, SPECIES } from './data';
import { FOOD_PIC, FOODS, eaters, eats, firstRefuser, foodsOf, type FoodKind } from './diet';
import { dollarsFor } from './economy';
import { troughState } from './feeding';
import { daysToNext, STAGES, STAGE_CHUB, STAGE_SCALE, stageOf, type Stage } from './growth';
import { animalsIn } from './habitat';
import { layoutOf } from './layout';
import type { PanelCtx } from './panels';
import { drawAnimalPicture } from './render';
import { analyse, type Analysis } from './sim';
import { animalCall } from './sounds';
import { soundQuestion, soundStars, SOUND_ROUNDS } from './soundquiz';
import { GROUP_NAME, SOUND_WORD } from './text-b3';
import { likedBy, likedHere, likedToys } from './toys';
import type { Species, Zoo, ZooAnimal } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const spFact = (s: Species): string => (lang() === 'af' ? s.funAf : s.funEn);
const itemName = (id: string): string => ITEM.get(id)?.name[lang()] ?? id;
const join = (xs: string[]): string => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${ui('b3Or')} ${xs[xs.length - 1]}`);

// ----- pictures -----

/** A canvas with an animal fitted in; `scale` and `chub` draw it as the baby, juvenile or elderly one is drawn in the zoo (smaller, a little rounder). */
export function stagePicture(sp: Species, stage: Stage, size = 84): HTMLCanvasElement {
  const c = h('canvas', { class: 'zoo-thumb b3-stage-pic', width: size * 2, height: size * 2, 'data-stage': stage });
  c.style.width = `${size}px`;
  c.style.height = `${size}px`;
  const g = c.getContext('2d');
  if (g) {
    g.scale(2, 2);
    const k = STAGE_SCALE[stage];
    const w = STAGE_CHUB[stage];
    g.translate(size / 2, size * 0.94);
    g.scale(k * w, k * (2 - w) * 0.97);
    g.translate(-size / 2, -size * 0.94);
    try { drawAnimalPicture(g, sp, size); } catch { /* a missing sprite is simply not drawn */ }
  }
  return c;
}

const STAGE_KEY: Record<Stage, UiKey> = { baby: 'b3Baby', juvenile: 'b3Juvenile', adult: 'b3Adult', elderly: 'b3Elderly' };
export const stageName = (a: Pick<ZooAnimal, 'age' | 'baby'>): string => ui(STAGE_KEY[stageOf(a)]);

/** "Baby · 2 days old" for the line under the name. */
export function ageText(a: Pick<ZooAnimal, 'age' | 'baby'>): string {
  const n = Math.floor(a.age);
  return `${stageName(a)} · ${n === 1 ? ui('b3AgeDay1') : ui('b3AgeDays', { n })}`;
}

/** The four stages side by side, the animal's own one lit. */
export function stageStrip(sp: Species, a: Pick<ZooAnimal, 'age' | 'baby'>): HTMLElement {
  const now = stageOf(a);
  return h('div', { class: 'b3-stages', 'data-stage': now }, ...STAGES.map((s) => h('div', { class: `b3-stage ${s === now ? 'now' : ''}`.trim(), 'data-stage': s },
    stagePicture(sp, s, 72), h('small', {}, ui(STAGE_KEY[s])))));
}

// ----- naming a baby (or any animal) -----

const NAMES_AF = ['Pippa', 'Boela', 'Vonkie', 'Stoffel', 'Tjoklits', 'Snuifie', 'Dassie', 'Mielie', 'Bokkie', 'Lenie', 'Sonskyn', 'Koekie', 'Pikkie', 'Rooibos', 'Klein Jan', 'Wolkie'];
const NAMES_EN = ['Biscuit', 'Sunny', 'Peanut', 'Pip', 'Ziggy', 'Button', 'Honey', 'Scout', 'Maple', 'Pebble', 'Clover', 'Ginger', 'Twinkle', 'Fudge', 'Bubbles', 'Mochi'];
/** Six names to start from (a few more each time, but the same for one baby). */
export const nameIdeas = (id: number): string[] => {
  const pool = lang() === 'af' ? NAMES_AF : NAMES_EN;
  const out: string[] = [];
  for (let i = 0; out.length < 6; i++) { const n = pool[(id * 5 + i * 3) % pool.length]; if (!out.includes(n)) out.push(n); if (i > 40) break; }
  return out;
};

export interface NameHooks { done(): void }

/** The name picker: the baby's picture, a text box, a few ideas, "Save" and "Later". */
export function namePicker(ctx: PanelCtx, id: number, hooks: NameHooks): void {
  const a = ctx.zoo.animals.find((x) => x.id === id);
  const sp = a && speciesOf(a.sp);
  if (!a || !sp) return;
  const title = a.baby ? ui('b3NameTitle') : ui('b3NameTitle').replace(/ba(ba|by)/i, spName(sp).toLowerCase());
  const input = h('input', { class: 'zoo-name-input', type: 'text', maxlength: '16', placeholder: ui('b3NameHelp'), 'aria-label': title, value: a.name ?? '' }) as HTMLInputElement;
  const save = (v: string): void => {
    const clean = v.trim();
    if (!clean) { input.focus(); return; }
    if (!nameAnimal(ctx.zoo, a.id, clean)) return;
    ctx.zoo.extra.stats.named++;
    ctx.touched();
    sfx('star');
    ctx.close();
    ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), ui('b3Named', { name: a.name ?? clean }));
    hooks.done();
  };
  const ok = button('pill primary big', () => save(input.value), pic('white-heavy-check-mark'), h('span', {}, t('zooNameSave')));
  ok.dataset.action = 'name-save';
  const later = button('pill act', () => { ctx.close(); hooks.done(); }, h('span', {}, ui('b3NameLater')));
  later.dataset.action = 'name-later';
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(input.value); });
  const ideas = nameIdeas(a.id).map((n) => {
    const b = button('pill act idea', () => { input.value = n; input.focus({ preventScroll: true }); }, n);
    b.dataset.idea = n;
    return b;
  });
  const dlg = ctx.panel('zoo-name zoo-baby-name', title, [title], h('div', { class: 'b3-name-head' }, stagePicture(sp, stageOf(a), 110), h('div', {}, h('strong', {}, spName(sp)), h('p', { class: 'zoo-sub' }, ageText(a)))),
    input, h('p', { class: 'zoo-sub' }, ui('b3NameHelp')), h('div', { class: 'zoo-ideas' }, ...ideas), h('div', { class: 'dialog-actions' }, ok, later));
  dlg.el.dataset.animal = String(a.id);
  setTimeout(() => input.focus({ preventScroll: true }), 50);
}

// ----- what an animal's card says about growing up, babies, food and toys -----

const WHY_KEY: Record<BreedWhy, UiKey> = {
  adults: 'b3WhyAdults', mood: 'b3WhyMood', room: 'b3WhyRoom', den: 'b3WhyDen', mixed: 'b3WhyMixed', rest: 'b3WhyRest', young: 'b3WhyYoung', full: 'b3WhyFull', shelter: 'b7bWhyShelter', sex: 'b7bWhySex',
};

/** The baby-watch line of a grown-up animal: what is missing, or that a baby is coming. */
export function babyWatch(zoo: Zoo, an: Analysis, a: ZooAnimal): HTMLElement | null {
  if (stageOf(a) !== 'adult') return null;
  const exId = an.exOf.get(a.id);
  if (exId === undefined) return null;
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return null;
  const info = breedInfo(zoo, L, an, ex, a.sp);
  const text = info.ready ? (info.need - info.days <= 1 ? ui('b3WatchSoon') : ui('b3WatchReady', { n: info.need - info.days })) : ui(WHY_KEY[info.why!]);
  return h('p', { class: `b3-watch ${info.ready ? 'ready' : 'wait'}`, 'data-ready': info.ready ? 1 : 0, 'data-why': info.why ?? '', 'data-days': info.days }, pic(info.ready ? 'baby' : 'hourglass-not-done', 'b3-ic'), h('strong', {}, `${ui('b3WatchTitle')}: `), text);
}

/** What the animal eats, as a line with pictures. */
export function eatsLine(sp: Species): HTMLElement {
  return h('p', { class: 'b3-eats', 'data-diet': sp.diet }, ...foodsOf(sp).map((f) => h('span', { class: 'b3-eat', 'data-food': f }, pic(FOOD_PIC[f], 'b3-ic'), foodName(f))));
}

/** "Next stage in 2 days", or a note for a retired animal. */
export function growthLine(a: Pick<ZooAnimal, 'age' | 'baby'>): string {
  const s = stageOf(a);
  if (s === 'elderly') return ui('b3RetiredNote');
  const n = daysToNext(a);
  return n <= 1 ? ui('b3NextTomorrow') : ui('b3NextIn', { n });
}

const FOOD_KEY: Record<FoodKind, UiKey> = { plants: 'b3FoodPlants', meat: 'b3FoodMeat', fish: 'b3FoodFish', insects: 'b3FoodInsects', nectar: 'b3FoodNectar' };
const NOUN_KEY = { meat: 'b3NounMeat', plants: 'b3NounPlants', fish: 'b3NounFish', both: 'b3NounBoth', insects: 'b3NounInsects', nectar: 'b3NounNectar' } as const;
export const foodName = (f: FoodKind): string => ui(FOOD_KEY[f]);

/** The toys an animal likes, those in its pen ticked. */
export function likesLine(sp: Species, items: ReadonlyArray<{ kind: string }>): HTMLElement {
  const have = new Set(likedHere(sp, items));
  const look = new Set(items.map((i) => i.kind));
  return h('p', { class: 'b3-likes', 'data-have': have.size },
    h('strong', {}, `${ui('b3Likes')}: `),
    ...likedToys(sp).flatMap((k, i) => [i ? h('span', {}, ', ') : null, h('span', { class: `b3-like ${look.has(k) ? 'yes' : ''}`.trim(), 'data-toy': k }, `${look.has(k) ? '✓ ' : ''}${itemName(k)}`)]).filter((n): n is HTMLElement => n !== null));
}

/** The "Likes" hint on a toy's card in the shop: the sorts of animal that love it, and which of the child's animals do. */
export function toyHint(zoo: Zoo, kind: string): HTMLElement | null {
  const mine = [...new Set(zoo.animals.map((a) => a.sp))].map((id) => speciesOf(id)).filter((s): s is Species => Boolean(s) && likedToys(s as Species).includes(kind)) as Species[];
  const groups = likedBy(kind).map((l) => l[lang()]);
  if (!mine.length && !groups.length) return null;
  const list = mine.length ? mine.slice(0, 3).map(spName) : groups.slice(0, 2);
  return h('small', { class: 'b3-toyhint', 'data-mine': mine.length }, `♥ ${ui('b3LikedBy', { list: list.join(', ') })}`);
}

// ----- the food picker -----

export interface FoodHooks {
  /** whether this food is right (the message to show either way) */
  check(food: FoodKind): { ok: boolean; msg: string };
  /** called when the right food was picked; returns a message, or null to say nothing more */
  right(food: FoodKind): string | null;
  /** the panel closed */
  done(): void;
}

export function foodPicker(ctx: PanelCtx, title: string, sub: Node | null, hooks: FoodHooks): void {
  const msg = h('p', { class: 'b3-food-msg panel-note', 'aria-live': 'polite' });
  const grid = h('div', { class: 'b3-foods' }, ...FOODS.map((f) => {
    const b = button('b3-food', () => {
      const r = hooks.check(f);
      if (!r.ok) {
        sfx('oops');
        msg.className = 'b3-food-msg panel-note no';
        msg.textContent = r.msg;
        b.classList.add('wrong');
        return;
      }
      b.classList.add('right');
      msg.className = 'b3-food-msg panel-note yes';
      msg.textContent = hooks.right(f) ?? r.msg;
      sfx('star');
      for (const x of grid.querySelectorAll('button')) (x as HTMLButtonElement).disabled = true;
      setTimeout(() => { if (grid.isConnected) { ctx.close(); hooks.done(); } }, 1300);
    }, pic(FOOD_PIC[f], 'b3-food-pic'), h('span', {}, foodName(f)));
    b.dataset.food = f;
    return b;
  }));
  const dlg = ctx.panel('zoo-food', title, [title], sub, grid, msg);
  dlg.el.dataset.panel = 'food';
}

/** What to say when a food is wrong for an animal: why, and what is right. */
export function refusal(sp: Species, food: FoodKind): string {
  const right = foodsOf(sp).map((f) => foodName(f).toLowerCase());
  return ui('b3NoFood', { name: spName(sp), food: foodName(food).toLowerCase(), noun: ui(NOUN_KEY[sp.diet]), right: join(right) });
}

/** The hint for a trough in a pen: no animal in it eats the food. */
export function troughRefusal(ids: readonly string[], food: FoodKind): string {
  const sp = firstRefuser(ids, food);
  return sp && ids.length === 1 ? refusal(sp, food) : sp ? refusal(sp, food) : ui('b3NoFoodNobody', { food: foodName(food).toLowerCase() });
}

/** The panel of a food picker for one animal. `fed` is called when the right food was chosen and has to do the feeding. */
export function feedPicker(ctx: PanelCtx, a: ZooAnimal, fed: (food: FoodKind) => string | null, after: () => void): void {
  const sp = speciesOf(a.sp);
  if (!sp) return;
  foodPicker(ctx, ui('b3FoodTitle'), h('div', { class: 'b3-feed-head' }, stagePicture(sp, stageOf(a), 84), h('div', {}, h('strong', {}, a.name ? `${a.name} · ${spName(sp)}` : spName(sp)), h('p', { class: 'zoo-sub' }, ageText(a)))), {
    check: (f) => (eats(sp, f) ? { ok: true, msg: ui('b3Yum', { name: a.name ?? spName(sp), food: foodName(f).toLowerCase() }) } : { ok: false, msg: refusal(sp, f) }),
    right: (f) => { ctx.zoo.extra.b3.fedRight++; return fed(f); },
    done: after,
  });
}

// ----- the trough on the card of the item -----

export function troughSection(ctx: PanelCtx, itemId: number, redraw: () => void): HTMLElement {
  const zoo = ctx.zoo;
  const L = layoutOf(zoo);
  const ex = L.exhibits.find((e) => e.items.some((i) => i.id === itemId));
  const here = ex ? animalsIn(zoo, L, ex) : [];
  const ids = here.map((a) => a.sp);
  const st = troughState(zoo, itemId);
  const fill = st ? st.fill : 0;
  const tone = fill >= 66 ? 'good' : fill >= 36 ? 'mid' : 'bad';
  const pick = button('pill primary big', () => troughPicker(ctx, itemId, redraw), pic(st ? FOOD_PIC[st.food] : 'leafy-green'), h('span', {}, st && fill > 0 ? ui('b3TroughFill') : ui('b3FoodPick')));
  pick.dataset.action = 'trough-fill';
  const eatersHere = st ? [...new Set(eaters(ids, st.food))].map((id) => speciesOf(id)).filter((s): s is Species => Boolean(s)).map(spName) : [];
  const keeper = zoo.staff.some((s) => s.kind === 'keeper');
  return h('div', { class: 'b3-trough', 'data-food': st?.food ?? '', 'data-fill': Math.round(fill) },
    h('p', { class: 'zoo-sub' }, st && fill > 0 ? ui('b3TroughNow', { food: foodName(st.food).toLowerCase() }) : ui('b3TroughEmpty')),
    h('div', { class: 'zoo-meter m-trough', 'data-value': Math.round(fill) }, h('span', { class: 'meter-label' }, ui('b3Fed')), h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${tone}`, style: `width:${Math.round(fill)}%` }))),
    eatersHere.length ? h('p', { class: 'zoo-sub' }, ui('b3TroughEaters', { list: eatersHere.slice(0, 4).join(', ') })) : null,
    h('p', { class: 'panel-note' }, keeper ? ui('b3TroughKeeper') : ui('b3TroughNoKeeper')),
    h('div', { class: 'dialog-actions zoo-actions' }, pick));
}

function troughPicker(ctx: PanelCtx, itemId: number, back: () => void): void {
  const zoo = ctx.zoo;
  const L = layoutOf(zoo);
  const ex = L.exhibits.find((e) => e.items.some((i) => i.id === itemId));
  const ids = ex ? animalsIn(zoo, L, ex).map((a) => a.sp) : [];
  const faces = h('div', { class: 'b3-who' }, ...[...new Set(ids)].slice(0, 6).map((id) => speciesOf(id)).filter((s): s is Species => Boolean(s)).map((s) => h('span', { class: 'b3-who-one' }, stagePicture(s, 'adult', 48), h('small', {}, spName(s)))));
  foodPicker(ctx, ui('b3FoodTitle'), faces, {
    check: (f) => {
      const ok = !ids.length || eaters(ids, f).length > 0;
      return ok ? { ok, msg: ui('b3YumTrough', { food: foodName(f).toLowerCase() }) } : { ok, msg: troughRefusal(ids, f) };
    },
    right: (f) => {
      zoo.extra.b3.troughs[String(itemId)] = { food: f, fill: 100 };
      zoo.extra.b3.fedRight++;
      ctx.touched();
      return ui('b3YumTrough', { food: foodName(f).toLowerCase() });
    },
    done: back,
  });
}

// ----- moving an animal to another pen -----

export function movePanel(ctx: PanelCtx, id: number, after: () => void, onMap?: () => void): void {
  const zoo = ctx.zoo;
  const a = zoo.animals.find((x) => x.id === id);
  const sp = a && speciesOf(a.sp);
  if (!a || !sp) return;
  const L = layoutOf(zoo);
  const an = analyse(zoo);
  const here = an.exOf.get(a.id);
  const rows = L.exhibits.filter((e) => e.id !== here && e.tiles.length).map((e) => {
    const inside = animalsIn(zoo, L, e);
    const kinds = [...new Set(inside.map((x) => x.sp))].map((s) => speciesOf(s)).filter((s): s is Species => Boolean(s));
    const b = button('pill act b3-move-to', () => {
      const r = relocateAnimal(zoo, a.id, e.id);
      if (r.ok) {
        ctx.touched();
        sfx('star');
        ctx.close();
        ctx.toast('zoo-yes', pic('house', 'toast-pic'), ui('b3MoveDone'));
        after();
      } else {
        sfx('oops');
        note.textContent = r.why === 'mixed' ? ui('b3WhyMixed') : r.why === 'full' ? ui('b3MoveFull') : r.why === 'ground' ? ui('b3MoveGround') : ui('b3MoveNone');
      }
    }, h('strong', {}, ui('b3PenN', { n: e.id + 1 })), h('span', {}, kinds.length ? kinds.slice(0, 3).map(spName).join(', ') : '—'));
    b.dataset.pen = String(e.id);
    return b;
  });
  const note = h('p', { class: 'panel-note b3-move-note', 'aria-live': 'polite' }, rows.length ? '' : ui('b3MoveNone'));
  // (needs batch) or tap the very tile on the map: the Move mode with this animal held
  const map = onMap ? button('pill act primary b3-move-map', () => { ctx.close(); onMap(); }, pic('backhand-index-pointing-down'), h('span', {}, ui('mvOnMap'))) : null;
  if (map) map.dataset.action = 'move-on-map';
  ctx.panel('zoo-move', ui('b3MoveTitle'), [ui('b3MoveTitle')], map, h('div', { class: 'b3-move-list' }, ...rows), note);
}

// ----- the card album -----

export interface CardHooks {
  /** leave the zoo screen to a path, or open another thing; the album can open the sound game */
  sounds(): void;
}

const GROUP_ORDER = Object.keys(GROUP_NAME);

/** How many unlocked cards were never opened (for the badge). */
export const unseenCards = (zoo: Zoo): number => SPECIES.filter((s) => unlocked(zoo, s.id) && !zoo.extra.b3.seen.includes(s.id)).length;

export function cardsPanel(ctx: PanelCtx, hooks: CardHooks, openId?: string): void {
  const zoo = ctx.zoo;
  let mine = zoo.everKept.length > 0;
  const body = h('div', { class: 'b3-cards-body' });
  const showCard = (id: string): void => {
    const sp = speciesOf(id);
    if (!sp || !unlocked(zoo, id)) return;
    if (!zoo.extra.b3.seen.includes(id)) { zoo.extra.b3.seen.push(id); ctx.touched(); ctx.bars(); }
    const card = cardOf(sp);
    const back = button('pill act', () => drawAlbum(), pic('card-index-dividers'), h('span', {}, ui('b3CardBack')));
    back.dataset.action = 'cards-back';
    const read = button('pill act', () => void say([spName(sp), spFact(sp)]), pic('speaker-high-volume'), h('span', {}, ui('b3CardRead')));
    read.dataset.action = 'card-read';
    body.replaceChildren(h('article', { class: 'b3-card', 'data-sp': sp.id, 'data-group': sp.group },
      h('header', { class: 'b3-card-head' }, stagePicture(sp, 'adult', 120), h('div', {}, h('h3', {}, spName(sp)), h('p', { class: 'zoo-sub' }, GROUP_NAME[sp.group]?.[lang()] ?? ''))),
      h('ol', { class: 'b3-facts' }, ...card.facts.map((f, i) => h('li', { class: 'b3-fact', 'data-fact': i }, f[lang()])))),
    h('div', { class: 'dialog-actions zoo-actions' }, read, back));
    void sp;
  };
  const drawAlbum = (): void => {
    const have = unlockedCount(zoo);
    const total = CARD_TOTAL();
    const mineB = button(`pill act ${mine ? 'on' : ''}`.trim(), () => { mine = true; drawAlbum(); }, ui('b3CardMine'));
    mineB.dataset.filter = 'mine';
    const allB = button(`pill act ${!mine ? 'on' : ''}`.trim(), () => { mine = false; drawAlbum(); }, ui('b3CardAll'));
    allB.dataset.filter = 'all';
    const play = button('pill primary', () => hooks.sounds(), pic('loudspeaker'), h('span', {}, ui('b3SoundOpen')));
    play.dataset.action = 'sounds-open';
    const head = h('div', { class: 'b3-cards-head' },
      h('p', { class: 'panel-note' }, ui('b3CardsHelp')),
      h('div', { class: 'zoo-meter b3-progress', 'data-have': have, 'data-total': total }, h('span', { class: 'meter-label' }, ui('b3CardsCount', { n: have, all: total })), h('span', { class: 'meter-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.round((100 * have) / Math.max(1, total))}%` }))),
      h('div', { class: 'zoo-groups' }, mineB, allB, play));
    const sections = GROUP_ORDER.map((g) => {
      const list = SPECIES.filter((s) => s.group === g && (!mine || unlocked(zoo, s.id)));
      if (!list.length) return null;
      list.sort((a, b) => Number(unlocked(zoo, b.id)) - Number(unlocked(zoo, a.id)) || a.price - b.price);
      return h('section', { class: 'b3-group', 'data-group': g }, h('h3', { class: 'zoo-sub' }, GROUP_NAME[g][lang()]),
        h('div', { class: 'b3-tiles' }, ...list.map((s) => {
          const open = unlocked(zoo, s.id);
          const isNew = open && !zoo.extra.b3.seen.includes(s.id);
          const b = button(`b3-tile ${open ? 'open' : 'locked'}`, () => {
            if (open) showCard(s.id);
            else { sfx('tap'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); hint.textContent = ui('b3CardLocked'); }
          }, open ? stagePicture(s, 'adult', 56) : h('span', { class: 'b3-q' }, '?'), h('small', {}, open ? spName(s) : '???'), isNew ? h('span', { class: 'b3-new' }, ui('b3CardNew')) : null);
          b.dataset.sp = s.id;
          b.dataset.state = open ? 'open' : 'locked';
          return b;
        })));
    });
    const hint = h('p', { class: 'panel-note b3-card-hint', 'aria-live': 'polite' });
    body.replaceChildren(head, hint, !have && mine ? h('p', { class: 'panel-note' }, ui('b3CardNone')) : h('div', {}), ...sections.filter((s): s is HTMLElement => s !== null));
  };
  ctx.panel('zoo-cards', ui('b3CardsTitle'), [ui('b3CardsTitle')], body);
  if (openId && unlocked(zoo, openId)) showCard(openId);
  else drawAlbum();
}

// ----- "Whose sound is it?" -----

export interface SoundHooks { /** the dollars were added */ paid(n: number): void }

export function soundsPanel(ctx: PanelCtx, hooks: SoundHooks, rnd: () => number = Math.random): void {
  const zoo = ctx.zoo;
  const p = ctx.profile;
  const owned = [...new Set([...zoo.everKept, ...zoo.animals.map((a) => a.sp)])];
  const recent: string[] = [];
  let round = 0;
  let firstTry = 0;
  const host = h('div', { class: 'b3-sound' });
  const next = (): void => {
    if (round >= SOUND_ROUNDS) return void finish();
    const q = soundQuestion(rnd, owned, recent);
    if (!q) return void finish();
    round++;
    recent.push(q.correct.id);
    if (recent.length > 4) recent.shift();
    let tries = 0;
    let over = false;
    const word = SOUND_WORD[q.call] ?? { af: '…', en: '…' };
    const msg = h('p', { class: 'panel-note b3-sound-msg', 'aria-live': 'polite' });
    const play = button('pill primary big', () => { animalCall(q.correct); }, pic('loudspeaker'), h('span', {}, ui('b3SoundPlay')));
    play.dataset.action = 'sound-play';
    const options = h('div', { class: 'b3-sound-options' }, ...q.options.map((s, i) => {
      const b = button('b3-sound-opt', () => {
        if (over) return;
        if (i === q.correctIndex) {
          over = true;
          if (tries === 0) firstTry++;
          b.classList.add('right');
          msg.className = 'panel-note b3-sound-msg yes';
          msg.textContent = ui('b3SoundRight');
          sfx('star');
          void say(spName(s));
          for (const x of options.querySelectorAll('button')) (x as HTMLButtonElement).disabled = true;
          setTimeout(() => { if (host.isConnected) next(); }, 1000);
          return;
        }
        tries++;
        b.classList.add('wrong');
        b.disabled = true;
        sfx('oops');
        msg.className = 'panel-note b3-sound-msg no';
        msg.textContent = tries >= 2 ? ui('b3SoundShown', { name: spName(q.correct) }) : ui('b3SoundTry');
        if (tries >= 2) {
          over = true;
          options.children[q.correctIndex]?.classList.add('right', 'shown');
          for (const x of options.querySelectorAll('button')) (x as HTMLButtonElement).disabled = true;
          setTimeout(() => { if (host.isConnected) next(); }, 1700);
        }
      }, stagePicture(s, 'adult', 76), h('span', {}, spName(s)));
      b.dataset.option = String(i);
      b.dataset.sp = s.id;
      return b;
    }));
    host.dataset.q = q.correct.id;
    host.dataset.call = q.call;
    host.dataset.round = String(round);
    host.replaceChildren(
      h('p', { class: 'zoo-sub b3-round' }, ui('b3SoundRound', { n: round, all: SOUND_ROUNDS })),
      h('div', { class: 'b3-sound-word', 'data-word': word.en }, word[lang()]),
      play, options, msg);
    animalCall(q.correct);
  };
  const finish = async (): Promise<void> => {
    const stars = soundStars(firstTry);
    const b3 = zoo.extra.b3;
    b3.sounds.plays++;
    b3.sounds.best = Math.max(b3.sounds.best, stars);
    let d = 0;
    try {
      const saved = await saveRound({
        profileId: p.id, game: 'zooquiz', item: 'sounds', stars, island: 'biology',
        record: { age: p.age, challenge: normChallenge(p.challenge), lang: lang(), tier: 3, total: SOUND_ROUNDS, firstTry, duration: 60000 },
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
    const again = button('pill primary', () => { round = 0; firstTry = 0; recent.length = 0; next(); }, pic('counterclockwise-arrows-button'), h('span', {}, ui('b3SoundAgain')));
    again.dataset.action = 'sound-again';
    const close = button('pill act', () => ctx.close(), h('span', {}, ui('b3SoundClose')));
    close.dataset.action = 'sound-close';
    host.dataset.done = '1';
    host.dataset.stars = String(stars);
    host.replaceChildren(h('div', { class: 'b3-sound-done', 'data-right': firstTry, 'data-dollars': d },
      h('div', { class: 'b3-sound-stars' }, '★'.repeat(stars), h('span', { class: 'dim' }, '★'.repeat(3 - stars))),
      h('p', { class: 'zoo-fact' }, d > 0 ? ui('b3SoundDone', { n: firstTry, all: SOUND_ROUNDS, dollars: money(d) }) : ui('b3SoundDoneNoPay', { n: firstTry, all: SOUND_ROUNDS })),
      h('div', { class: 'dialog-actions zoo-actions' }, again, close)));
  };
  ctx.panel('zoo-sounds', ui('b3SoundOpen'), [ui('b3SoundOpen')], h('p', { class: 'panel-note' }, ui('b3SoundHelp')), host);
  next();
}

