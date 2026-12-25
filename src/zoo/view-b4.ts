// The parts of the zoo screen that belong to batch 4: what guests ask for and what they like (on the guest's card), the happiness breakdown, staff levels and
// training, the petting corner's line on a pen's card, the school trip's progress and its teacher's question, and the toasts for it all.
// Built from the zoo and a few hooks of the screen (see PanelCtx and B4Hooks).
import { saveRound } from '../db';
import { farmRound } from '../farm/store';
import { lang, t, ui, type UiKey } from '../i18n';
import { normChallenge, type GradeBand } from '../levels';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { dayNumber, noteLearning } from './bonus';
import { PET_SPECIES, isPetCorner, litterTiles, petInfo, requestOf, tapGuest } from './b4-guests';
import { dislikeOf, likeOf, type Dislike, type Thing } from './b4-likes';
import { happinessParts, type HapPart, type PartId } from './b4-happy';
import { type B4Ev, type ReqKind } from './b4-rt';
import { MAX_LEVEL, PERK, TRAIN_DAYS, canTrain, levelOf, levelProgress, trainCost, trainStaff, awayAtTraining, type TrainWhy } from './b4-staff';
import { tripBonus, tripAnswer, tripTask } from './b4-trip';
import { STAFF } from './catalogue';
import { speciesOf } from './data';
import { dollarsFor } from './economy';
import { layoutOf, type Layout } from './layout';
import { penalties } from './mood';
import type { PanelCtx } from './panels';
import { ZQ_SAY, answerText, zooQuestion, type ZQuestion } from './zooquestions';
import { stagePicture } from './view-b3';
import type { Fix } from './mood';
import type { Species, Zoo, ZooStaff, ZooVisitor } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);
const staffName = (kind: ZooStaff['kind']): string => STAFF.get(kind)?.name[lang()] ?? kind;

export interface B4Hooks {
  floatAt(x: number, y: number, text: string, colour?: string): void;
  burst(x: number, y: number, n?: number): void;
  goFix(fix: Fix): void;
  /** draw the card that is open again */
  redraw(): void;
  /** a species card, thumbnail */
  speciesThumb(sp: Species, size?: number): HTMLElement;
}

// ----- farm points for the little activities -----

/** The little zoo activities (a request answered, a pet, a class question) give a few farm points a day, so that tapping is no way to grind. */
export const CREDIT_PER_DAY = 6;
export async function earnPoints(ctx: PanelCtx): Promise<number> {
  const b = ctx.zoo.extra.b4;
  const day = dayNumber(new Date());
  if (b.creditDay !== day) { b.creditDay = day; b.creditN = 0; }
  if (b.creditN >= CREDIT_PER_DAY) return 0;
  b.creditN++;
  ctx.touched();
  try {
    const water = await farmRound(ctx.profile.id, ctx.profile.age, 'zooquiz', 1);
    if (water) ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), `+${water}`);
    return water;
  } catch {
    return 0;
  }
}

// ----- what guests ask for, like and mind -----

const REQ_TEXT: Record<ReqKind, UiKey> = { toilet: 'b4ReqToilet', snack: 'b4ReqSnack', shade: 'b4ReqShade', bench: 'b4ReqBench', species: 'b4ReqSpecies', photo: 'b4ReqPhoto' };
const REQ_HOW: Record<ReqKind, UiKey> = { toilet: 'b4HowToilet', snack: 'b4HowSnack', shade: 'b4HowShade', bench: 'b4HowBench', species: 'b4HowSpecies', photo: 'b4HowPhoto' };
export const REQ_PIC: Record<ReqKind, string> = { toilet: 'toilet', snack: 'hamburger', shade: 'umbrella-on-ground', bench: 'chair', species: 'lion', photo: 'camera' };
const THING_KEY: Record<Thing, UiKey> = { pets: 'b4ThingPets', photos: 'b4ThingPhotos', snacks: 'b4ThingSnacks', shade: 'b4ThingShade', rides: 'b4ThingRides' };
const DISLIKE_KEY: Record<Dislike, UiKey> = { litter: 'b4DisLitter', queues: 'b4DisQueues', crowds: 'b4DisCrowds' };

export const reqText = (kind: ReqKind, sp?: string): string => {
  const s = sp ? speciesOf(sp) : undefined;
  return ui(REQ_TEXT[kind], { name: s ? spName(s).toLowerCase() : '' });
};

/** The request of a guest on the guest's card (what they ask, how to answer, how long it lasts), or null. */
export function requestBlock(zoo: Zoo, v: ZooVisitor): HTMLElement | null {
  const q = requestOf(zoo, v.id);
  if (!q) return null;
  const sp = q.sp ? speciesOf(q.sp) : undefined;
  return h('div', { class: 'b4-req', 'data-kind': q.kind, 'data-ack': q.ack ? '1' : '0', 'data-sp': q.sp ?? '' },
    pic(REQ_PIC[q.kind], 'b4-req-pic'),
    h('div', { class: 'b4-req-body' },
      h('strong', {}, reqText(q.kind, q.sp)),
      h('small', {}, ui(REQ_HOW[q.kind])),
      h('small', { class: 'dim' }, q.ack ? ui('b4ReqAcked') : ui('b4ReqLeft', { n: Math.ceil(q.left) })),
      sp ? h('small', { class: 'dim' }, spName(sp)) : null));
}

/** What the guest likes and does not like, and what weighs on them most. */
export function likesBlock(zoo: Zoo, v: ZooVisitor, groupName: string): HTMLElement {
  const pen = penalties(v);
  const bad = (Object.entries(pen) as Array<[string, number]>).filter(([, n]) => n >= 4).sort((a, b) => b[1] - a[1]).slice(0, 3);
  void zoo;
  return h('div', { class: 'b4-likes', 'data-like': likeOf(v), 'data-dislike': dislikeOf(v) },
    h('p', { class: 'zoo-sub b4-like' }, ui('b4Likes', { list: `${ui('b4Fav', { group: groupName })}, ${ui(THING_KEY[likeOf(v)])}` })),
    h('p', { class: 'zoo-sub b4-dislike' }, ui('b4Dislikes', { list: ui(DISLIKE_KEY[dislikeOf(v)]) })),
    h('p', { class: 'zoo-sub b4-why', 'data-bad': bad.map(([k]) => k).join(',') }, `${ui('b4WhyBad')}: `, bad.length ? bad.map(([k]) => (NEED_NAME[k] ?? k)).join(', ') : ui('b4WhyNothing')));
}
/** The words for the worries (the same words the mood panel uses). */
let NEED_NAME: Record<string, string> = {};
export const setNeedNames = (m: Record<string, string>): void => { NEED_NAME = m; };

/** The child taps a guest: a request is answered (a photo is taken; any other is answered "I will help" once). Returns whether something happened. */
export function answerTap(ctx: PanelCtx, hooks: B4Hooks, v: ZooVisitor): boolean {
  const r = tapGuest(ctx.zoo, v.id);
  if (!r) return false;
  ctx.touched();
  sfx(r.done ? 'coin' : 'star');
  if (r.done) {
    hooks.burst(v.x, v.y, 8);
    void earnPoints(ctx);
  } else if (r.n > 0) hooks.floatAt(v.x, v.y, `+${money(r.n)}`, '#fff59d');
  ctx.bars();
  return true;
}

// ----- the happiness breakdown -----

const PART_LABEL: Record<PartId, UiKey> = { food: 'b4HapFood', toilets: 'b4HapToilets', clean: 'b4HapClean', animals: 'b4HapAnimals', queues: 'b4HapQueues', weather: 'b4HapWeather', safety: 'b4HapSafety' };
const PART_GOOD: Record<PartId, UiKey> = { food: 'b4GoodFood', toilets: 'b4GoodToilets', clean: 'b4GoodClean', animals: 'b4GoodAnimals', queues: 'b4GoodQueues', weather: 'b4GoodWeather', safety: 'b4GoodSafety' };
const PART_TIP: Record<PartId, UiKey> = { food: 'b4TipFood', toilets: 'b4TipToilets', clean: 'b4TipClean', animals: 'b4TipAnimals', queues: 'b4TipQueues', weather: 'b4TipWeather', safety: 'b4TipSafety' };
export const PART_PIC: Record<PartId, string> = { food: 'hamburger', toilets: 'toilet', clean: 'broom', animals: 'lion', queues: 'hourglass-not-done', weather: 'sun-behind-cloud', safety: 'shield' };

/** The seven parts of why guests are happy, as bars: each says what is good, or what to do about it. */
export function happinessSection(zoo: Zoo, hooks: B4Hooks): HTMLElement {
  const L = layoutOf(zoo);
  const parts = happinessParts(zoo, L);
  const bins = zoo.items.filter((i) => i.kind === 'bin').length;
  const row = (p: HapPart): HTMLElement => {
    const fix = p.tone === 'good' ? null : button('pill act b4-hap-fix', () => hooks.goFix(p.fix), h('span', {}, ui('b4HapFix')));
    if (fix) fix.dataset.fix = p.id;
    return h('li', { class: `b4-hap-row ${p.tone}`, 'data-part': p.id, 'data-value': p.value, 'data-tone': p.tone },
      pic(PART_PIC[p.id], 'b4-hap-pic'),
      h('div', { class: 'b4-hap-what' },
        h('div', { class: 'b4-hap-head' }, h('strong', {}, ui(PART_LABEL[p.id])), h('span', { class: 'b4-hap-num' }, `${p.value}%`)),
        h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${p.tone}`, style: `width:${p.value}%` })),
        h('small', {}, p.tone === 'good' ? ui(PART_GOOD[p.id]) : ui(PART_TIP[p.id])),
        p.id === 'clean' ? h('small', { class: 'dim b4-hap-extra', 'data-litter': litterTiles(zoo), 'data-bins': bins }, `${ui('b4HapLitter', { n: litterTiles(zoo) })} · ${ui('b4HapBins', { n: bins })}`) : null,
        p.id === 'safety' ? h('small', { class: 'dim b4-hap-extra' }, ui('b4RangerNote')) : null),
      fix);
  };
  return h('div', { class: 'b4-hap', 'data-parts': parts.length },
    h('h3', { class: 'zoo-sub b4-hap-title' }, ui('b4HapTitle')),
    h('p', { class: 'panel-note' }, ui('b4HapHelp')),
    h('ul', { class: 'b4-hap-list' }, ...parts.map(row)));
}

// ----- staff levels and training -----

const PERK_KEY: Record<(typeof PERK)[keyof typeof PERK], UiKey> = {
  keeper: 'b4PerkKeeper', cleaner: 'b4PerkCleaner', vet: 'b4PerkVet', guide: 'b4PerkGuide', cheer: 'b4PerkCheer', shop: 'b4PerkShop', guard: 'b4PerkGuard', photo: 'b4PerkPhoto', ranger: 'b4PerkRanger',
};
const WHY_TRAIN: Record<TrainWhy, UiKey> = { max: 'b4TrainMax', away: 'b4TrainAway', money: 'b4TrainMoney', nobody: 'b4TrainMax' };

/** A little badge for the staff list ("Level 2", or "On a course"). */
export function levelChip(s: ZooStaff): HTMLElement {
  return h('span', { class: 'b4-lvl-chip', 'data-level': levelOf(s), 'data-away': awayAtTraining(s) ? '1' : '0' }, awayAtTraining(s) ? ui('b4AwayTag') : ui('b4Level', { n: levelOf(s) }));
}

/** The level, the experience bar, what the level does and the training button, for a staff member's card. */
export function levelBlock(ctx: PanelCtx, s: ZooStaff, hooks: B4Hooks): HTMLElement {
  const lvl = levelOf(s);
  const pr = levelProgress(s);
  const away = awayAtTraining(s);
  const stars = '★'.repeat(lvl) + '☆'.repeat(MAX_LEVEL - lvl);
  const why = canTrain(ctx.zoo, s);
  const go = button(`pill act primary b4-train ${why ? 'dim' : ''}`.trim(), () => {
    const r = trainStaff(ctx.zoo, s.id);
    if (!r.ok) {
      sfx('tap');
      ctx.toast('zoo-no', pic('graduation-cap', 'toast-pic'), ui(WHY_TRAIN[r.why], { n: s.train ?? 0 }));
      return;
    }
    sfx('star');
    ctx.touched();
    ctx.bars();
    ctx.toast('zoo-yes', pic('graduation-cap', 'toast-pic'), ui('b4TrainSent', { name: staffName(s.kind), n: r.days }));
    hooks.redraw();
  }, pic('graduation-cap'), h('span', {}, lvl >= MAX_LEVEL ? ui('b4TrainMax') : ui('b4TrainGo', { cost: money(trainCost(s)) })));
  go.dataset.action = 'train';
  go.dataset.why = why ?? '';
  go.dataset.cost = String(trainCost(s));
  return h('div', { class: 'b4-level', 'data-level': lvl, 'data-xp': Math.round(s.xp ?? 0), 'data-away': away ? '1' : '0' },
    h('div', { class: 'b4-level-head' }, h('strong', { class: 'b4-level-name' }, lvl >= MAX_LEVEL ? ui('b4LevelMax', { n: lvl }) : ui('b4Level', { n: lvl })), h('span', { class: 'b4-level-stars', 'aria-hidden': 'true' }, stars)),
    h('span', { class: 'meter-bar b4-xp' }, h('span', { class: 'meter-fill good', style: `width:${Math.round(pr.pct * 100)}%` })),
    h('small', { class: 'zoo-sub' }, lvl >= MAX_LEVEL ? ui('b4XpMax') : ui('b4Xp', { a: Math.round(pr.have), b: pr.span })),
    h('small', { class: 'dim b4-perk' }, ui('b4PerkAll')),
    h('small', { class: 'dim b4-perk' }, ui(PERK_KEY[PERK[s.kind]])),
    away ? h('p', { class: 'panel-note b4-away' }, pic('graduation-cap', 'note-pic'), ui('b4TrainAway', { n: s.train ?? 0 })) : go,
    away || lvl >= MAX_LEVEL ? null : h('small', { class: 'dim' }, ui('b4TrainHelp', { n: TRAIN_DAYS })));
}

// ----- the petting corner on a pen's card -----

export function petBlock(zoo: Zoo, L: Layout, exId: number): HTMLElement | null {
  const ex = L.exhibits[exId];
  if (!ex) return null;
  const info = petInfo(zoo, L, ex);
  if (!info.corner) return null;
  const names = [...PET_SPECIES].slice(0, 4).map((id) => speciesOf(id)).filter((s): s is Species => Boolean(s)).map(spName);
  return h('div', { class: 'b4-pet', 'data-ready': info.ready.length, 'data-resting': info.resting.length, 'data-tame': info.tame },
    h('strong', {}, `${ui('b4PetTitle')}: `, info.tame ? ui('b4PetInfo', { ready: info.ready.length, rest: info.resting.length }) : ui('b4PetNoTame', { list: names.join(', ') })),
    info.tame && !info.ready.length ? h('small', { class: 'dim' }, ui('b4PetRest')) : null,
    h('small', { class: 'dim' }, ui('b4PetTotal', { n: zoo.extra.b4.petted })));
}
export { isPetCorner };

/** The line under an item of batch 4 on its card. */
export function itemAbout(kind: string): string | null {
  return kind === 'pet-corner' ? ui('b4AboutPet') : kind === 'shade-sail' ? ui('b4AboutShade') : kind === 'photo-spot' ? ui('b4AboutPhoto') : null;
}

// ----- the school trip -----

const asked = new WeakMap<Zoo, ZQuestion>();
const recent: string[] = [];

/** Whether the trip chip shows, and what it says. */
export function tripChip(zoo: Zoo): { text: string; short: string; ready: boolean } | null {
  const task = tripTask(zoo);
  if (!task) return null;
  const a = Math.min(task.seen.size, task.need);
  return { text: ui('b4TripChip', { a, n: task.need }), short: `${a}/${task.need}`, ready: task.asked && task.answered === 'none' };
}

/** The class's progress, and (when they have seen enough) the teacher's question. */
export function tripPanel(ctx: PanelCtx, hooks: B4Hooks): void {
  const { zoo, profile: p } = ctx;
  const task = tripTask(zoo);
  if (!task) return;
  const seen = [...task.seen].map((id) => speciesOf(id)).filter((s): s is Species => Boolean(s));
  const progress = h('div', { class: 'b4-trip-progress', 'data-seen': Math.min(task.seen.size, task.need), 'data-need': task.need },
    h('p', { class: 'zoo-fact' }, ui('b4TripGoal', { n: task.need })),
    h('span', { class: 'meter-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, (100 * task.seen.size) / task.need)}%` })),
    h('p', { class: 'zoo-sub' }, ui('b4TripProgress', { a: Math.min(task.seen.size, task.need), n: task.need })),
    h('div', { class: 'b4-trip-seen' }, ...seen.slice(0, 8).map((s) => h('span', { class: 'b4-trip-sp', title: spName(s) }, stagePicture(s, 'adult', 48), h('small', {}, spName(s))))));
  const host = h('div', { class: 'b4-trip-q' });
  const drawQ = (): void => {
    if (!task.asked) {
      host.replaceChildren(h('p', { class: 'panel-note' }, ui('b4TripWait', { n: Math.max(0, task.need - task.seen.size) })));
      return;
    }
    if (task.answered !== 'none') {
      host.replaceChildren(h('p', { class: 'panel-note b4-trip-done', 'data-answered': task.answered }, task.answered === 'right' ? ui('b4TripRight', { n: task.bonus }) : ui('b4TripDone')));
      return;
    }
    let q = asked.get(zoo);
    if (!q) {
      q = zooQuestion([...task.seen], p.age as GradeBand, 2, Math.random, recent) ?? undefined;
      if (q) { asked.set(zoo, q); recent.push(q.key); if (recent.length > 8) recent.shift(); }
    }
    if (!q) { host.replaceChildren(h('p', { class: 'panel-note' }, ui('b4TripDone'))); return; }
    const sp = speciesOf(q.sp)!;
    const question = q;
    const msg = h('p', { class: 'panel-note b4-trip-msg' });
    const options = h('div', { class: 'b4-trip-options' }, ...question.answers.map((a, i) => {
      const b = button('pill act b4-trip-opt', () => void choose(i), h('span', {}, answerText(a, lang())));
      b.dataset.option = String(i);
      return b;
    }));
    const choose = async (i: number): Promise<void> => {
      for (const x of options.querySelectorAll('button')) (x as HTMLButtonElement).disabled = true;
      const right = i === question.correct;
      options.children[question.correct]?.classList.add('right');
      void say(answerText(question.answers[i], lang()));
      if (right) {
        const bonus = tripAnswer(zoo, true);
        sfx('win');
        msg.className = 'panel-note b4-trip-msg yes';
        msg.textContent = ui('b4TripRight', { n: bonus });
        hooks.floatAt(5.5, 11, `+${money(bonus)}`, '#fff59d');
        hooks.burst(5.5, 11, 14);
        // the answer is a little learning round too: it pays like one, and the farm gets its points
        let d = 0;
        try {
          const saved = await saveRound({ profileId: p.id, game: 'zooquiz', item: 'trip', stars: 3, island: 'biology', record: { age: p.age, challenge: normChallenge(p.challenge), lang: lang(), tier: 2, total: 1, firstTry: 1, duration: 30000 } });
          if (saved.profile) Object.assign(p, saved.profile);
          const water = await farmRound(p.id, p.age, 'zooquiz', 3).catch(() => 0);
          if (water) ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), `+${water}`);
          d = dollarsFor(3, normChallenge(p.challenge), saved.paid?.factor ?? 1, 0);
        } catch {
          d = dollarsFor(3, normChallenge(p.challenge), 1, 0);
        }
        if (d > 0) { zoo.dollars += d; zoo.stats.learned += d; zoo.stats.rounds++; noteLearning(zoo.extra, dayNumber(new Date())); }
      } else {
        tripAnswer(zoo, false);
        sfx('oops');
        msg.className = 'panel-note b4-trip-msg no';
        msg.textContent = ui('b4TripWrong', { a: answerText(question.answers[question.correct], lang()) });
      }
      asked.delete(zoo);
      ctx.touched();
      ctx.bars();
    };
    const qb = button('pill act', () => void say([t(ZQ_SAY[question.type])]), pic('speaker-high-volume'), h('span', {}, t(ZQ_SAY[question.type])));
    qb.dataset.action = 'trip-hear';
    host.replaceChildren(h('div', { class: 'b4-trip-ask', 'data-q': question.sp, 'data-type': question.type },
      h('p', { class: 'zoo-sub' }, ui('b4TripQuestion')),
      h('div', { class: 'b4-trip-head' }, stagePicture(sp, 'adult', 72), h('strong', {}, spName(sp))), qb, options, msg));
  };
  drawQ();
  ctx.panel('zoo-trip', ui('b4TripTitle'), [ui('b4TripTitle')], progress, host, h('p', { class: 'panel-note' }, ui('b4TripBonus', { n: tripBonus(task.need) })));
}

// ----- the toasts -----

/** What to tell the child about an event of batch 4. Returns true when it was one. */
export function reactB4(e: B4Ev, ctx: PanelCtx, hooks: B4Hooks, budget: { n: number }): void {
  if (e.k === 'req') {
    hooks.floatAt(e.x, e.y, `+${money(e.n)}`, '#fff59d');
    if (e.ack) return;
    hooks.burst(e.x, e.y, 8);
    if (budget.n++ < 2) ctx.toast('zoo-yes', pic(REQ_PIC[e.req], 'toast-pic'), h('strong', { 'data-b4': 'req', 'data-kind': e.req }, ui('b4ReqThanks', { name: e.name })), `+${money(e.n)}`);
    sfx('coin');
    void earnPoints(ctx);
  } else if (e.k === 'level') {
    if (budget.n++ < 3) ctx.toast('zoo-yes level-up', pic('graduation-cap', 'toast-pic'), h('strong', { 'data-b4': 'level', 'data-trained': e.trained ? '1' : '0' }, ui(e.trained ? 'b4TrainBack' : 'b4LevelUp', { name: staffName(e.kind), n: e.lvl })));
    sfx('star');
  } else if (e.k === 'pet') {
    hooks.floatAt(e.x, e.y, `♥${e.n ? ` +${money(e.n)}` : ''}`, '#f48fb1');
    void earnPoints(ctx);
  } else if (e.k === 'trip-ask') {
    ctx.toast('zoo-yes level-up', pic('school', 'toast-pic'), h('strong', { 'data-b4': 'trip-ask' }, ui('b4TripAsk')));
    sfx('fanfare');
  } else if (e.k === 'report') {
    const answer = e.answered === 'right' ? ui('b4ReportRight') : e.answered === 'wrong' ? ui('b4ReportWrong') : ui('b4ReportNone');
    const total = e.bonus + e.tip;
    ctx.toast('zoo-yes level-up', pic('school-backpack', 'toast-pic'), h('strong', { 'data-b4': 'report', 'data-answered': e.answered, 'data-seen': e.seen, 'data-need': e.need }, ui('b4ReportTitle')),
      h('small', {}, ui('b4ReportLine', { seen: e.seen, need: e.need, answer })), h('small', {}, e.happy ? ui('b4ReportKids', { n: e.kids }) : ''), total ? `+${money(total)}` : null);
    sfx(total ? 'coin' : 'tap');
  }
}

