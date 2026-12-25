// What every game shares: who is playing at which level, saving a finished
// round, and the "you did it" panel with the stars.
import { moveOn, refresh, replace, state } from '../app';
import { saveRound, type RoundSaved } from '../db';
import { game as gameOf } from './registry';
import { nextGameAfter } from './next-game';
import { closeDialogs } from '../ui/common';
import { SAY_MANY, lang, t, ui, type SayManyKey } from '../i18n';
import { CHALLENGE_PIC, CHALLENGE_SAY, type Challenge, type Level } from '../levels';
import { KIND_PIC } from '../wallet';
import { stickerArt, stickerDefs } from '../ui/sticker-art';
import { clockIsUp } from '../playclock';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic, pick, stars, wait } from '../ui/dom';
import { avatar, walletBadge } from '../ui/common';

export function level(): Level {
  const p = state.profile!;
  return { age: p.age, challenge: p.challenge };
}

/** One of the wordings of a phrase, picked at random. */
export function oneOf(key: SayManyKey): string {
  return pick(SAY_MANY[key][lang()]);
}

export interface Finished {
  game: string;
  item: string;
  stars: 1 | 2 | 3;
  tier: number;
  nextTier?: number;
  total: number;
  firstTry: number;
  score?: number;
  /** extra points: more found than was asked */
  extra?: number;
  /** the level of the map this round was played at */
  level?: number;
  /** the setting it is paid as, when that is not the child's own */
  setting?: Challenge;
  startedAt: number;
}

/** Stores the round and adds its stars to the child's total. */
export async function storeRound(f: Finished): Promise<RoundSaved> {
  const p = state.profile!;
  const saved = await saveRound({
    profileId: p.id,
    game: f.game,
    item: f.item,
    stars: f.stars,
    tier: f.nextTier,
    score: f.score,
    island: gameOf(f.game)?.island,
    extra: f.extra,
    level: f.level,
    record: {
      age: p.age,
      challenge: f.setting ?? p.challenge,
      lang: lang(),
      tier: f.tier,
      total: f.total,
      firstTry: f.firstTry,
      duration: Date.now() - f.startedAt,
    },
  });
  if (saved.profile) Object.assign(p, saved.profile);
  else p.stars = saved.totalStars;
  // Every round brings water to the child's farm.
  saved.water = await import('../farm/store').then((m) => m.farmRound(p.id, p.age, f.game, f.stars)).catch(() => undefined);
  // ... and dollars to the child's zoo (more for more stars and harder settings, less for the same game again and again)
  saved.dollars = await import('../zoo/state').then((m) => m.zooRound(p.id, f.stars, f.setting ?? p.challenge, saved.paid?.factor ?? 1, f.level ?? 0, f.game)).catch(() => undefined);
  return saved;
}

export interface ResultActions {
  again: () => void;
  back: () => void;
  /** e.g. the next letter */
  next?: () => void;
  /** the words under that button ("Next" when nothing is said) */
  nextName?: string;
}

/** A round button with its name under it (an icon alone is not always understood). */
function labelled(b: HTMLElement, text: string): HTMLElement {
  return h('div', { class: 'result-act' }, b, h('small', {}, text));
}

/** The button to the game after this one on the island (its own picture on it), or nothing when there is none. */
export function nextGameButton(id: string): HTMLElement | null {
  const g = nextGameAfter(id, state.profile!.age);
  if (!g) return null;
  const b = button('round big next-game', () => {
    closeDialogs();
    moveOn(id, `/game/${g.id}`);
  }, pic(g.pic, 'next-game-pic'), icon('next'));
  b.dataset.action = 'next-game';
  b.dataset.to = g.id;
  b.setAttribute('aria-label', `${ui('nextGame')}: ${t(g.title)}`);
  return labelled(b, ui('nextGame'));
}

/** The panel at the end of a round: stars, praise, and what to do next. */
export function showResults(host: HTMLElement, f: Finished, saved: RoundSaved, actions: ResultActions, extra?: HTMLElement): HTMLElement {
  const row = stars(0, 'huge');
  const total = h('span', { class: 'player-chip' }, avatar(state.profile!, 'small'), walletBadge(state.profile!));
  const score = f.score !== undefined
    ? h('p', { class: 'score-line' }, `${ui('score')}: `, h('strong', { 'data-score': f.score }, String(f.score)), saved.best !== undefined ? `  ·  ${ui('best')}: ${saved.best}` : '')
    : null;
  const again = button('round big', actions.again, icon('again'));
  again.setAttribute('aria-label', t('again'));
  again.dataset.action = 'again';
  const backBtn = button('round big', actions.back, icon('home'));
  backBtn.setAttribute('aria-label', t('back'));
  backBtn.dataset.action = 'back';
  const next = actions.next ? button('round big primary', actions.next, icon('next')) : null;
  if (next) {
    next.setAttribute('aria-label', actions.nextName ?? t('next'));
    next.dataset.action = 'next';
  }
  // The water this round earned for the farm; a tap goes there. The farm takes the
  // place of the finished game, so that "back" leads to the other games.
  const toFarm = saved.water ? button('pill water-won', () => replace('/farm'), pic('droplet'), `+${saved.water}`, pic('tractor')) : null;
  if (toFarm) {
    toFarm.dataset.water = String(saved.water);
    toFarm.dataset.action = 'farm';
    toFarm.setAttribute('aria-label', `${t('farmWaterEarned')} ${t('farmTitle')}`);
  }
  const toZoo = saved.dollars ? button('pill dollars-won', () => replace('/zoo'), pic('dollar-banknote'), `+$${saved.dollars}`, pic('lion')) : null;
  if (toZoo) {
    toZoo.dataset.dollars = String(saved.dollars);
    toZoo.dataset.action = 'zoo';
    toZoo.setAttribute('aria-label', `+$${saved.dollars} ${t('zooTitle')}`);
  }
  const paid = saved.paid;
  const earned = paid && paid.points > 0
    ? h('p', { class: 'earned-line', 'data-kind': paid.kind, 'data-points': paid.points, 'data-bonus': paid.bonus, 'data-factor': paid.factor },
        `+${paid.points} `, pic(KIND_PIC[paid.kind], 'wallet-pic'),
        paid.general ? ` +${paid.general} ` : null,
        paid.general ? h('span', { class: 'star on' }, '★') : null,
        paid.bonus > 0 ? h('small', {}, ` ${ui('levelBonus', { n: paid.bonus })}`) : null,
        paid.extra ? h('small', { class: 'extra-pts', 'data-extra': paid.extra }, ` +${paid.extra} ${ui('searchBonus')}`) : null,
        paid.factor < 1 ? h('small', { class: 'repeat-note' }, ` ${ui('repeatPaysLess')}`) : null)
    : null;
  const opened = saved.unlocked
    ? h('p', { class: 'unlocked-line', 'data-level': saved.unlocked }, pic(CHALLENGE_PIC[saved.unlocked]), ` ${ui('levelUnlocked', { name: t(CHALLENGE_SAY[saved.unlocked]) })}`)
    : null;
  const won = saved.sticker
    ? h('div', { class: 'sticker-won', 'data-theme': saved.sticker.sticker.theme, 'data-tier': saved.sticker.sticker.tier, 'data-upgraded': saved.sticker.upgraded ? 1 : 0 },
        stickerDefs(), stickerArt(saved.sticker.sticker, 'big'), h('strong', {}, ui(saved.sticker.upgraded ? 'stickerBetter' : 'stickerNew')))
    : null;
  const panel = h('div', { class: 'results', 'data-stars': f.stars },
    // (nothing right at the first try: a kinder word, and the next level does not open yet)
    h('h2', {}, f.firstTry === 0 && f.total > 0 ? ui('resultsTryAgain') : t('youDidIt')),
    extra ?? null,
    row,
    saved.newBest ? h('p', { class: 'new-best' }, t('newBest')) : null,
    score,
    h('div', { class: 'results-total' }, total, toFarm, toZoo, earned, won, opened),
    h('div', { class: 'results-actions' }, labelled(backBtn, t('back')), labelled(again, t('again')), next ? labelled(next, actions.nextName ?? t('next')) : null, nextGameButton(f.game)));
  host.append(panel);
  void (async () => {
    sfx('win');
    await wait(500);
    for (let i = 0; i < f.stars; i++) {
      if (!panel.isConnected) return;
      row.children[i].classList.add('on', 'pop');
      row.dataset.stars = String(i + 1);
      sfx('star');
      await wait(330);
    }
    if (!panel.isConnected) return;
    const count = t(f.stars === 3 ? 'stars3' : f.stars === 2 ? 'stars2' : 'stars1');
    await say(saved.newBest ? [t('newBest'), count] : [oneOf(f.firstTry === 0 && f.total > 0 ? 'tryAgain' : 'praise'), count]);
    // The round is over and has been praised. If the play time for today ran
    // out meanwhile, this is the moment for "see you tomorrow".
    await wait(1200);
    if (panel.isConnected && clockIsUp()) void refresh();
  })();
  return panel;
}
