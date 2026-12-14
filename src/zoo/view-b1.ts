// The parts of the zoo screen that belong to the guided first pen, the animal needs on the shop card, the goals and trophies of each grade, and the
// daily tasks with the quiz of the day. They are built here from the zoo and a few hooks of the screen (see PanelCtx), so that view.ts stays small.
import { saveRound } from '../db';
import { farmRound } from '../farm/store';
import { lang, t, ui, type SayKey, type UiKey } from '../i18n';
import { normChallenge } from '../levels';
import { sfx } from '../sfx';
import { stickerArt, stickerDefs } from '../ui/sticker-art';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { dayNumber, noteLearning } from './bonus';
import { dailyRng, dailyRows, finishQuiz, quizOpen, quizSeed, TASK_BONUS } from './dailyzoo';
import { FP_STEPS, fpDone, tooSmall } from './firstpen';
import { goalsOfBand, goalStates } from './goals';
import { needFacts, type Climate, type House, type Lack } from './needspreview';
import type { PanelCtx } from './panels';
import { ZOO_QUIZ_GAME, ownedKinds, questionStage } from './quiz';
import type { Analysis } from './sim';
import { TROPHY_GAME, trophyRows } from './trophies';
import type { Diet, Species } from './types';
import { speciesOf } from './data';
import { zooQuestion, type ZQuestion } from './zooquestions';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;

// ----- the needs of an animal, on its shop card -----

const DIET_PIC: Record<Diet, string> = { meat: 'cut-of-meat', plants: 'leafy-green', fish: 'fish', both: 'fork-and-knife', insects: 'bug', nectar: 'blossom' };
const DIET_KEY: Record<Diet, SayKey> = { meat: 'zooDietMeat', plants: 'zooDietPlants', fish: 'zooDietFish', both: 'zooDietBoth', insects: 'zooDietInsects', nectar: 'zooDietNectar' };
const CLIMATE_PIC: Record<Climate, string> = { hotdry: 'cactus', warm: 'sun', hotwet: 'cloud-with-rain', mild: 'sun-behind-small-cloud', cold: 'snowflake', sea: 'water-wave' };
const CLIMATE_KEY: Record<Climate, UiKey> = { hotdry: 'npClHotdry', warm: 'npClWarm', hotwet: 'npClHotwet', mild: 'npClMild', cold: 'npClCold', sea: 'npClSea' };
const LACK_KEY: Record<Lack, UiKey> = {
  ground: 'npLackGround', space: 'npLackSpace', water: 'npLackWater', shelter: 'npLackShelter', mixed: 'npLackMixed', fence: 'npLackFence', mesh: 'npLackMesh', glass: 'npLackGlass', shade: 'npLackShade', play: 'npLackPlay', friends: 'npLackFriends',
};
const HARD_LACKS: readonly Lack[] = ['ground', 'space', 'water', 'shelter', 'mixed', 'fence', 'mesh', 'glass'];

/** What the animal needs, as small icons with plain words, and whether the child's pens could house it today. */
export function needsPreview(sp: Species, house: House): HTMLElement {
  const f = needFacts(sp);
  const chip = (icon: string, text: string, kind: string): HTMLElement => h('span', { class: `np-chip np-${kind}`, 'data-need': kind }, pic(icon, 'np-ic'), h('span', {}, text));
  const chips: HTMLElement[] = [];
  if (f.water) chips.push(chip('droplet', t('zooNeedWater'), 'water'));
  if (f.shade) chips.push(chip('deciduous-tree', ui('npShade'), 'shade'));
  chips.push(chip('straight-ruler', ui('npPen', { n: f.side }), 'room'));
  if (f.friends > 1) chips.push(chip('busts-in-silhouette', ui('npFriends', { n: f.friends }), 'friends'));
  if (f.climbing) chips.push(chip('person-climbing', ui('npClimb'), 'climb'));
  chips.push(chip(DIET_PIC[f.food], t(DIET_KEY[f.food]), 'food'));
  chips.push(chip(CLIMATE_PIC[f.climate], ui(CLIMATE_KEY[f.climate]), 'climate'));
  const hard = house.lacks.filter((l) => HARD_LACKS.includes(l));
  const soft = house.lacks.filter((l) => !HARD_LACKS.includes(l));
  const list = (ls: Lack[]): string => ls.map((l) => ui(LACK_KEY[l])).join(', ');
  const verdict = house.state === 'none'
    ? h('span', { class: 'np-fit none', 'data-fit': 'none' }, ui('npNoPen'))
    : house.state === 'yes'
      ? h('span', { class: 'np-fit yes', 'data-fit': 'yes', 'data-pen': house.pen }, `✓ ${ui('npFits', { n: house.pen + 1 })}`, soft.length ? h('small', {}, ` ${ui('npAlso', { list: list(soft) })}`) : null)
      : h('span', { class: 'np-fit no', 'data-fit': 'no', 'data-pen': house.pen }, `✗ ${ui('npNotYet', { list: list(hard) })}`);
  return h('span', { class: 'np' }, h('span', { class: 'np-chips' }, ...chips), verdict);
}

// ----- goals of the child's grade -----

/** The goals of the grade, with a bar each, a reward and a trophy; for the top of the goals panel. */
export function gradeGoals(ctx: PanelCtx, an: Analysis): HTMLElement | null {
  const band = ctx.zoo.band;
  const mine = new Set(goalsOfBand(band).map((g) => g.id));
  const rows = goalStates(ctx.zoo, an).filter((s) => mine.has(s.goal.id));
  if (!rows.length) return null;
  return h('div', { class: 'zoo-grade-goals', 'data-band': band },
    h('h3', { class: 'zoo-sub' }, ui('gpYours', { g: band })),
    ...rows.map((s) => h('div', { class: `zoo-goal grade-goal ${s.paid ? 'paid' : s.done ? 'ready' : ''}`.trim(), 'data-goal': s.goal.id, 'data-paid': s.paid ? 1 : 0 },
      h('span', { class: 'goal-mark' }, s.paid ? '✓' : s.done ? '★' : ''),
      h('span', { class: 'goal-name' }, s.goal.name[lang()]),
      h('span', { class: 'meter-bar goal-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, (100 * s.have) / s.need)}%` })),
      h('span', { class: 'price' }, ui('gpReward', { n: money(s.goal.dollars) })))));
}

// ----- trophies -----

/** The trophies of the zoo: the ones won (as the stickers they are in the sticker book) and the ones still to win. */
export function trophyBody(ctx: PanelCtx): HTMLElement {
  const rows = trophyRows(ctx.zoo);
  const mine = ctx.profile.stickers?.[TROPHY_GAME] ?? [];
  const got = rows.filter((r) => r.got).length;
  return h('div', { class: 'zoo-trophies', 'data-got': got },
    stickerDefs(),
    h('p', { class: 'panel-note' }, ui('tpCount', { n: got, all: rows.length })),
    h('div', { class: 'trophy-grid' }, ...rows.map((r) => {
      const sticker = mine.find((s) => s.at === r.key);
      return h('div', { class: `trophy ${r.got ? 'got' : ''}`.trim(), 'data-trophy': r.key, 'data-tier': r.tier },
        sticker ? stickerArt(sticker, 'trophy-art') : pic('trophy', 'trophy-pic'),
        h('span', { class: 'goal-name' }, r[lang()]));
    })),
    h('p', { class: 'panel-note' }, ui('tpHelp')));
}

// ----- the daily tasks and the quiz of the day -----

export interface DailyHooks {
  /** leave the zoo for another screen (the zoo is saved first) */
  leave: (path: string) => void;
}

/** What the child sees of today (a tab of the goals panel): three tasks, and the question of the day. */
export function dailyBody(ctx: PanelCtx, hooks: DailyHooks): HTMLElement {
  const zoo = ctx.zoo;
  const today = dayNumber(new Date());
  const rows = dailyRows(zoo);
  const body = h('div', { class: 'zoo-daily' });
  const tasks = h('div', { class: 'daily-tasks' }, ...rows.map((r) => h('div', { class: `zoo-goal daily-task ${r.paid ? 'paid' : r.done ? 'ready' : ''}`.trim(), 'data-task': r.task.id, 'data-paid': r.paid ? 1 : 0 },
    pic(r.task.icon, 'daily-pic'),
    h('span', { class: 'goal-name' }, r.task[lang()]),
    h('span', { class: 'meter-bar goal-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, (100 * r.have) / r.need)}%` })),
    h('span', { class: 'price' }, r.paid ? '✓' : `+${money(r.task.dollars)}`))));
  const bonus = h('p', { class: 'panel-note daily-bonus', 'data-bonus': zoo.daily.bonus ? 1 : 0 }, zoo.daily.bonus ? `✓ ${ui('dzBonus', { n: money(TASK_BONUS) })}` : ui('dzBonus', { n: money(TASK_BONUS) }), ' · ', ui('dzNew'));
  const quiz = h('div', { class: 'zoo-quiz-day', 'data-open': quizOpen(zoo, today) ? 1 : 0 });
  body.append(h('h3', { class: 'zoo-sub' }, t('dzTitle')), tasks, bonus, h('h3', { class: 'zoo-sub' }, ui('dzQuizTitle')), quiz);

  const more = button('pill act', () => hooks.leave(`/game/${ZOO_QUIZ_GAME}`), pic('lion'), h('span', {}, ui('dzQuizMore')));
  more.dataset.action = 'zoo-quiz';

  const owned = ownedKinds(zoo);
  const drawQuiz = (): void => {
    quiz.replaceChildren();
    if (!quizOpen(zoo, today)) {
      quiz.dataset.open = '0';
      quiz.append(h('p', { class: 'panel-note quiz-done' }, `✓ ${ui('dzQuizDone')}`));
      return;
    }
    // the same question all day: the seed is the day and the zoo
    const rnd = dailyRng(quizSeed(zoo, today));
    const q: ZQuestion | null = zooQuestion(owned.length ? owned : ['african-lion'].filter((id) => speciesOf(id)), ctx.profile.age, 3, rnd);
    if (!q) return;
    let tries = 0;
    let over = false;
    const msg = h('p', { class: 'panel-note quiz-msg', 'aria-live': 'polite' });
    const answers = h('div', { class: 'q-answers choices word-options daily-answers' });
    const finish = async (right: boolean): Promise<void> => {
      over = true;
      const stars = right ? (tries === 0 ? 3 : 2) : 1;
      const gain = finishQuiz(zoo, today);
      noteLearning(zoo.extra, today);
      ctx.touched();
      const a = q.answers[q.correct][lang()];
      msg.textContent = right ? ui('dzQuizRight', { n: money(gain) }) : ui('dzQuizWrong', { a, n: money(gain) });
      msg.className = `panel-note quiz-msg ${right ? 'good' : 'shown'}`;
      sfx(right ? 'win' : 'star');
      for (const [i, b] of [...answers.children].entries()) { (b as HTMLButtonElement).disabled = true; if (i === q.correct) b.classList.add('right', 'shown'); }
      quiz.dataset.open = '0';
      // like any other activity: stars and points for the child, water for the farm (the dollars are the bonus above)
      try {
        const p = ctx.profile;
        const saved = await saveRound({
          profileId: p.id, game: ZOO_QUIZ_GAME, item: 'day', stars, island: 'biology',
          record: { age: p.age, challenge: normChallenge(p.challenge), lang: lang(), tier: 3, total: 1, firstTry: tries === 0 && right ? 1 : 0, duration: 15000 },
        });
        if (saved.profile) Object.assign(p, saved.profile);
        const water = await farmRound(p.id, p.age, ZOO_QUIZ_GAME, stars).catch(() => 0);
        if (water) ctx.toast('zoo-yes', pic('droplet', 'toast-pic'), `+${water}`);
      } catch { /* the bonus is paid even when the points could not be stored */ }
      ctx.bars();
      void say(right ? t('zooGotIt') : a);
    };
    q.answers.forEach((a, i) => {
      const b = button('option', () => {
        if (over) return;
        if (i === q.correct) { b.classList.add('right'); void finish(true); return; }
        tries++;
        b.classList.add('wrong');
        b.disabled = true;
        sfx('oops');
        if (tries >= 2) void finish(false);
        else msg.textContent = ui('dzQuizTry');
      }, a[lang()]);
      b.dataset.option = String(i);
      answers.append(b);
    });
    quiz.append(questionStage(q), answers, msg);
    quiz.dataset.q = q.key;
  };
  drawQuiz();
  body.append(more);
  return body;
}

/** The daily tasks that are done (for the badge on the tool). */
export const dailyReady = (zoo: PanelCtx['zoo']): number => dailyRows(zoo).filter((r) => r.done && !r.paid).length;

// ----- the guided first pen -----

/** The labels of the six steps. */
export const FP_LABEL: Record<string, UiKey> = { pen: 'fpLabPen', water: 'fpLabWater', tree: 'fpLabTree', shelter: 'fpLabShelter', animal: 'fpLabAnimal', gate: 'fpLabGate' };

export interface FpActions { onSkip: () => void; onSay: () => void }

/** The guide's card: the meerkat's words for the step that is next, the six steps ticked off, a speaker and "Skip". */
export function firstPenCard(zoo: PanelCtx['zoo'], text: string, act: FpActions, meerkat: HTMLElement): HTMLElement[] {
  const done = fpDone(zoo);
  const n = done.indexOf(false) + 1 || done.length;
  const steps = h('ol', { class: 'fp-steps', 'aria-label': ui('fpTitle') }, ...FP_STEPS.map((s, i) => h('li', { class: `fp-step ${done[i] ? 'done' : i + 1 === n ? 'now' : ''}`.trim(), 'data-step': s.id, 'data-done': done[i] ? 1 : 0 },
    h('span', { class: 'fp-mark' }, done[i] ? '✓' : String(i + 1)), h('span', { class: 'fp-name' }, ui(FP_LABEL[s.id])))));
  const speak = button('round fp-say', act.onSay, pic('speaker-high-volume'));
  speak.dataset.action = 'fp-say';
  speak.setAttribute('aria-label', text);
  const skip = button('pill act fp-skip', act.onSkip, ui('fpSkip'));
  skip.dataset.action = 'fp-skip';
  skip.title = ui('fpSkipHelp');
  const small = tooSmall(zoo) ? h('small', { class: 'fp-small' }, ui('fpTooSmall')) : null;
  return [meerkat, h('span', { class: 'hint-text fp-text' }, h('small', { class: 'mission-count' }, `${ui('fpTitle')} · ${ui('fpStep', { n, all: FP_STEPS.length })}`), h('br'), text, small ? h('br') : null, small), speak, skip, steps];
}
