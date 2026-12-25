// Games for two, side by side on one tablet: who plays along, the four
// games, and the end of a match. The rules are in logic.ts.
//
// Two children touch the screen at the same moment. A "click" is only made
// for one finger at a time, so everything here listens for the touch itself.
import { back, go, reloadProfiles, replace, state, type Screen } from '../../app';
import { thing } from '../../content/seek';
import { seekTask, SEEK_PICTURE_UP_TO } from '../seek/view';
import { sceneSvg } from '../seek/view';
import { playerOf, playersOfSeats } from './seats';
import { listRounds, saveRound, type Profile } from '../../db';
import { WORD_BY_ID } from '../../content/words';
import { hook as testHook } from '../../hook';
import { AVATARS, lang, t, ui, type Lang, type SayKey } from '../../i18n';
import { nextGameButton } from '../common';
import { GRADE_BANDS, GRADE_LABEL, type GradeBand } from '../../levels';
import { dayOf } from '../../playtime';
import { sfx } from '../../sfx';
import { say, stopVoice } from '../../voice/player';
import { button, h, icon, pic } from '../../ui/dom';
import { avatar, topBar } from '../../ui/common';
import {
  DUEL_GAMES, EYES_WIN, SEEK_WIN, TUG_SECONDS, TUG_WIN, boardFull, drop, duelStars, eyesBoard, fourRules, newBoard, pairsDeck,
  triesATurn, tugTask, winningLine, youngest, type DuelGame, type EyesBoard, type Outcome, type Player, type TugTask,
} from './logic';

const TITLE: Record<DuelGame, SayKey> = { tug: 'gameTug', eyes: 'gameEyes', pairs2: 'gamePairs2', four: 'gameFour', seek2: 'gameSeek2' };
const RULE: Record<DuelGame, SayKey> = { tug: 'tugRule', eyes: 'eyesRule', pairs2: 'pairsRule', four: 'fourRule', seek2: 'seekRule' };

/** The rules as they are read out: four in a row is three in a row for the youngest. */
function ruleClips(game: DuelGame, players: [Player, Player]): string[] {
  if (game !== 'four') return [t(RULE[game])];
  const need = fourRules(players[0].age, players[1].age).need;
  if (need[0] === 3 && need[1] === 3) return [t('fourRuleSmall')];
  return need.includes(3) ? [t('fourRule'), t('fourRuleThree')] : [t('fourRule')];
}

const wordPic = (id: string) => WORD_BY_ID.get(id)!.pic;
const rnd = Math.random;

/** Listens for a touch (or a pen, or a mouse) going down, and for a key press on the button. */
function press(el: HTMLElement, fn: () => void): void {
  let lastDown = 0;
  el.addEventListener('pointerdown', () => {
    lastDown = Date.now();
    if (!(el as HTMLButtonElement).disabled) fn();
  });
  el.addEventListener('click', (e) => {
    // (a click that no pointer made comes from the keyboard or a screen reader; one that follows a touch is the same tap)
    if (Date.now() - lastDown < 800) return;
    if (e.detail === 0 && !(el as HTMLButtonElement).disabled) fn();
  });
}

/**
 * Fits a grid of equal squares into the room it has: as big as they can be,
 * in as many columns as that takes. The grid gets --cols and --cell.
 */
function fitSquares(m: { cleanup: Array<() => void> }, room: HTMLElement, grid: HTMLElement, count: number, o: { cols?: number; rows?: number; max: number; gap: number; pad?: number }): void {
  const fit = () => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const w = room.clientWidth - 2 * (o.pad ?? 0) * rem;
    const tall = room.clientHeight - 2 * (o.pad ?? 0) * rem;
    if (w <= 0 || tall <= 0) return;
    const gap = o.gap * rem;
    // the biggest squares win; among equally big ones, the rows with the fewest empty places, then the squarest board
    let best = { cols: o.cols ?? 1, cell: 0, waste: Infinity, lean: Infinity };
    for (let cols = o.cols ?? 1; cols <= (o.cols ?? count); cols++) {
      const rows = o.rows ?? Math.ceil(count / cols);
      const cell = Math.min((w - (cols - 1) * gap) / cols, (tall - (rows - 1) * gap) / rows, o.max * rem);
      const waste = cols * rows - count;
      const lean = Math.abs(cols - rows);
      if (cell > best.cell + 2 || (cell > best.cell - 2 && (waste < best.waste || (waste === best.waste && lean < best.lean)))) best = { cols, cell: Math.max(cell, best.cell > cell ? best.cell : cell), waste, lean };
    }
    grid.style.setProperty('--cols', String(best.cols));
    grid.style.setProperty('--cell', `${Math.floor(best.cell)}px`);
  };
  const watch = new ResizeObserver(fit);
  watch.observe(room);
  m.cleanup.push(() => watch.disconnect());
  fit();
}

/** A friend who is visiting: plays along at a grade band, nothing is stored. */
function guest(age: GradeBand, me: Profile): Player {
  const animal = AVATARS.find((a) => a !== me.animal && !state.profiles.some((p) => p.animal === a)) ?? AVATARS.find((a) => a !== me.animal)!;
  return { id: null, name: ui('duelGuest'), animal, colour: '#c9d6df', lang: lang(), age, challenge: 'normal' };
}

// ----- who plays along? -----

function pickerScreen(game: DuelGame): Screen {
  const me = state.profile!;
  const others = state.profiles.filter((p) => p.id !== me.id && !p.test);
  const cards = h('div', { class: 'duel-partners' });
  for (const p of others) {
    const b = button('profile-card duel-partner', () => go(`/game/${game}/${p.id}`), avatar(p, 'big'), h('strong', {}, p.name), h('small', {}, GRADE_LABEL[p.age]));
    b.dataset.partner = p.id;
    cards.append(b);
  }
  const ages = h('div', { class: 'duel-guest-ages' });
  for (const age of GRADE_BANDS) {
    const b = button('seg duel-guest-age', () => go(`/game/${game}/guest-${age}`), GRADE_LABEL[age]);
    b.dataset.partner = `guest-${age}`;
    ages.append(b);
  }
  cards.append(h('div', { class: 'card duel-guest' }, avatar(guest('2-3', me), 'big'), h('strong', {}, ui('duelGuest')), h('small', {}, ui('duelGuestAge')), ages));
  const title = t('duelWho');
  const el = h('main', { class: 'screen duel-pick' }, topBar({ title, say: [t(TITLE[game]), title] }), cards);
  void say([t(TITLE[game]), title]);
  return { el };
}

// ----- a match -----

interface Hook {
  game: DuelGame;
  players: Array<{ id: string | null; age: GradeBand; lang: Lang }>;
  scores: [number, number];
  /** whose turn it is, in the games with turns */
  turn: number;
  /** what each side has to tap (tug: the number; eyes: the word), or the whole board (memory: the words of the cards) */
  answers: string[];
  over: null | { winner: number; stars: number[] };
}

interface Match {
  game: DuelGame;
  players: [Player, Player];
  el: HTMLElement;
  /** the strip above the two sides: the rope, the race track */
  band: HTMLElement;
  sides: [HTMLElement, HTMLElement];
  heads: [HTMLElement, HTMLElement];
  scoreEls: [HTMLElement, HTMLElement];
  /** the board both play on, for the games with turns */
  board: HTMLElement;
  scores: [number, number];
  hook: Hook;
  over: boolean;
  disposed: boolean;
  timers: number[];
  /** things to undo when the screen goes */
  cleanup: Array<() => void>;
  later(ms: number, fn: () => void): void;
  setScore(side: number, n: number): void;
  setTurn(side: number, note?: string): void;
  finish(winner: number): void;
}

function sideHead(p: Player, i: number): { head: HTMLElement; score: HTMLElement } {
  const score = h('span', { class: 'duel-score', 'data-score': 0 }, '0');
  const head = h('div', { class: `duel-head h${i}` }, avatar(p, 'small'), h('span', { class: 'duel-name' }, p.name), score, h('span', { class: 'duel-note' }));
  return { head, score };
}

type Layout = 'side' | 'face' | 'swap';
const LAYOUTS: Layout[] = ['side', 'face', 'swap'];
const LAYOUT_KEY = 'leerland-duel-layout';

function savedLayout(): Layout {
  try {
    const v = localStorage.getItem(LAYOUT_KEY) as Layout | null;
    return v && LAYOUTS.includes(v) ? v : 'side';
  } catch {
    return 'side';
  }
}

function applyLayout(el: HTMLElement, layout: Layout): void {
  LAYOUTS.forEach((l) => el.classList.toggle(`layout-${l}`, l === layout));
  el.dataset.layout = layout;
}

/** Side by side, or two children facing each other across the tablet (the far one upside down). */
function layoutButton(el: () => HTMLElement): HTMLButtonElement {
  const b = button('round layout-btn', () => {
    const cur = (el().dataset.layout as Layout) ?? 'side';
    const next = LAYOUTS[(LAYOUTS.indexOf(cur) + 1) % LAYOUTS.length];
    try {
      localStorage.setItem(LAYOUT_KEY, next);
    } catch {
      /* not remembered */
    }
    applyLayout(el(), next);
  }, icon('rotate'));
  b.setAttribute('aria-label', 'layout');
  return b;
}

function makeMatch(game: DuelGame, players: [Player, Player], turns: boolean, again: () => void): Match {
  const heads = [sideHead(players[0], 0), sideHead(players[1], 1)];
  const sides: [HTMLElement, HTMLElement] = [h('section', { class: 'duel-side s0', 'data-side': 0 }), h('section', { class: 'duel-side s1', 'data-side': 1 })];
  const band = h('div', { class: 'duel-band' });
  const board = h('div', { class: 'duel-board' });
  const field = turns
    ? h('div', { class: 'duel-field turns' }, h('div', { class: 'duel-heads' }, heads[0].head, heads[1].head), board)
    : h('div', { class: 'duel-field split' }, band, h('div', { class: 'duel-sides' }, sides[0], sides[1]));
  if (!turns) sides.forEach((s, i) => s.append(heads[i].head));
  const el: HTMLElement = h('main', { class: `screen duel duel-${game}` }, topBar({ back, title: t(TITLE[game]), say: ruleClips(game, players), right: [layoutButton(() => el)] }), field);
  applyLayout(el, savedLayout());
  const startedAt = Date.now();

  const m: Match = {
    game,
    players,
    el,
    band,
    sides,
    heads: [heads[0].head, heads[1].head],
    scoreEls: [heads[0].score, heads[1].score],
    board,
    scores: [0, 0],
    hook: { game, players: players.map((p) => ({ id: p.id, age: p.age, lang: p.lang })), scores: [0, 0], turn: 0, answers: ['', ''], over: null },
    over: false,
    disposed: false,
    timers: [],
    cleanup: [],
    later(ms, fn) {
      m.timers.push(window.setTimeout(() => {
        if (!m.disposed) fn();
      }, ms));
    },
    setScore(side, n) {
      m.scores[side] = n;
      m.hook.scores[side] = n;
      m.scoreEls[side].textContent = String(n);
      m.scoreEls[side].dataset.score = String(n);
      m.scoreEls[side].classList.remove('bump');
      void m.scoreEls[side].offsetWidth;
      m.scoreEls[side].classList.add('bump');
    },
    setTurn(side, note) {
      m.hook.turn = side;
      const named = ui('duelTurnOf', { name: players[side].name });
      // both read whose turn it is (each on their own side of the table); the one whose turn it is also gets any special note
      m.heads.forEach((head, i) => {
        head.classList.toggle('turn', i === side);
        head.querySelector('.duel-note')!.textContent = i === side && note ? note : named;
      });
      el.dataset.turn = String(side);
      el.dataset.turnName = players[side].name;
    },
    finish(winner) {
      if (m.over || m.disposed) return;
      m.over = true;
      el.classList.add('over');
      void endOfMatch(m, winner, Date.now() - startedAt, again);
    },
  };
  testHook().duel = m.hook;
  return m;
}

/** The end: who won, the stars of each, and what next. */
async function endOfMatch(m: Match, winner: number, duration: number, again: () => void): Promise<void> {
  const now = Date.now();
  const today = dayOf(now);
  const stars: number[] = [];
  const lines: HTMLElement[] = [];
  let capped = false;
  for (let i = 0; i < 2; i++) {
    const p = m.players[i];
    const outcome: Outcome = winner < 0 ? 'draw' : winner === i ? 'win' : 'lose';
    let earned = 0;
    if (p.id) {
      const played = (await listRounds(p.id).catch(() => [])).filter((r) => (DUEL_GAMES as readonly string[]).includes(r.game) && dayOf(r.at) === today).length;
      earned = duelStars(outcome, played);
      if (earned === 0) capped = true;
      const saved = await saveRound({
        profileId: p.id,
        game: m.game,
        item: 'match',
        stars: earned,
        island: 'together',
        record: { age: p.age, challenge: p.challenge, lang: p.lang, tier: 1, total: 0, firstTry: 0, duration },
      }).catch(() => null);
      if (saved && state.profile?.id === p.id) {
        if (saved.profile) Object.assign(state.profile, saved.profile);
        else state.profile.stars = saved.totalStars;
      }
      const pid = p.id;
      if (earned > 0) await import('../../farm/store').then((x) => x.farmRound(pid, p.age, m.game, earned)).catch(() => 0);
      if (earned > 0) await import('../../zoo/state').then((x) => x.zooRound(pid, earned, p.challenge)).catch(() => 0);
    }
    stars.push(earned);
    const won = winner === i || winner < 0;
    lines.push(h('div', { class: won ? 'duel-result won' : 'duel-result', 'data-side': i, 'data-stars': earned },
      won ? pic('trophy', 'duel-cup') : h('span', { class: 'duel-cup' }),
      avatar(p, 'big'),
      h('strong', {}, p.name),
      p.id ? (earned > 0 ? h('span', { class: 'duel-earned' }, `+${earned} `, h('span', { class: 'star on' }, '★')) : h('span', { class: 'duel-earned fun' }, ui('duelJustFun'))) : h('span', { class: 'duel-earned fun' }, '')));
  }
  await reloadProfiles().catch(() => undefined);
  if (m.disposed) return;
  const againBtn = button('round big', again, icon('again'));
  againBtn.setAttribute('aria-label', t('again'));
  againBtn.dataset.action = 'again';
  const home = button('round big', back, icon('home'));
  home.setAttribute('aria-label', t('back'));
  home.dataset.action = 'back';
  const headline = winner < 0 ? t('duelDraw') : ui('duelWins', { name: m.players[winner].name });
  const panel = h('div', { class: 'duel-end', 'data-winner': winner },
    h('h2', {}, headline),
    h('div', { class: 'duel-results' }, ...lines),
    capped ? h('p', { class: 'note duel-capped' }, t('duelNoStars')) : null,
    h('div', { class: 'results-actions' }, home, againBtn, nextGameButton(m.game)));
  m.el.append(h('div', { class: 'duel-end-wrap' }, panel));
  m.hook.over = { winner, stars };
  sfx('win');
  void say([winner < 0 ? t('duelDraw') : t('duelWon'), t('duelWell'), ...(capped ? [t('duelNoStars')] : [])]);
}

// ----- the tug of war -----

function tugGame(m: Match): void {
  let pos = 0; // below 0: towards the first child (left); above: towards the second
  const flag = h('span', { class: 'rope-flag' }, pic('triangular-flag'));
  const time = h('span', { class: 'rope-time-fill' });
  const marks = h('span', { class: 'rope-marks' });
  for (let i = -TUG_WIN; i <= TUG_WIN; i++) marks.append(h('span', { class: i === 0 ? 'rope-mark mid' : Math.abs(i) === TUG_WIN ? 'rope-mark end' : 'rope-mark' }));
  m.band.append(h('div', { class: 'rope' }, h('span', { class: 'rope-line' }), marks, flag), h('div', { class: 'rope-time' }, time));
  const place = () => {
    flag.style.left = `${50 + (pos / TUG_WIN) * 50}%`;
    m.band.dataset.pos = String(pos);
    m.setScore(0, Math.max(0, -pos));
    m.setScore(1, Math.max(0, pos));
  };

  const areas = m.sides.map((side) => {
    const stage = h('div', { class: 'tug-stage' });
    const options = h('div', { class: 'tug-options' });
    side.append(stage, options);
    return { stage, options };
  });

  function ask(i: number) {
    if (m.over) return;
    const p = m.players[i];
    const task: TugTask = tugTask({ age: p.age, challenge: p.challenge }, rnd);
    const { stage, options } = areas[i];
    m.hook.answers[i] = String(task.answer);
    stage.replaceChildren(task.count
      ? h('div', { class: `tug-count n${task.count.n}`, 'data-n': task.count.n }, ...Array.from({ length: task.count.n }, () => pic(wordPic(task.count!.pic))))
      : h('div', { class: 'tug-sum' }, task.text));
    options.replaceChildren();
    for (const n of task.options) {
      const b = h('button', { class: 'btn option tug-option', type: 'button', 'data-value': n }, String(n));
      press(b, () => {
        if (m.over || options.classList.contains('frozen')) return;
        if (n === task.answer) {
          sfx('right');
          b.classList.add('right');
          pos += i === 0 ? -1 : 1;
          place();
          options.classList.add('frozen');
          if (Math.abs(pos) >= TUG_WIN) {
            m.finish(pos < 0 ? 0 : 1);
            return;
          }
          m.later(350, () => {
            options.classList.remove('frozen');
            ask(i);
          });
        } else {
          // a wrong answer costs a moment, and brings a new sum (no guessing through the three)
          sfx('oops');
          b.classList.add('wrong');
          options.classList.add('frozen', 'wait');
          m.later(1500, () => {
            options.classList.remove('frozen', 'wait');
            ask(i);
          });
        }
      });
      options.append(b);
    }
  }

  place();
  ask(0);
  ask(1);
  // the match has an end: when the time is up, the rope is where it is
  const startedAt = Date.now();
  const tick = () => {
    if (m.over || m.disposed) return;
    const left = Math.max(0, 1 - (Date.now() - startedAt) / (TUG_SECONDS * 1000));
    time.style.transform = `scaleX(${left})`;
    if (left <= 0) {
      m.finish(pos === 0 ? -1 : pos < 0 ? 0 : 1);
      return;
    }
    m.later(250, tick);
  };
  tick();
}

// ----- find it first -----

/** The step of the picture for a child of a grade band: the race is played at the younger child's. */
const SEEK_TIER: Record<GradeBand, number> = { '1': 2, '2-3': 3, '4-5': 5, '6-7': 5 };

function seekGame(m: Match): void {
  const tier = SEEK_TIER[youngest(m.players[0].age, m.players[1].age)];
  const recentScenes: string[] = [];
  const recentThings: string[] = [];
  const areas = m.sides.map((side) => {
    const ask = h('div', { class: 'seek-duel-ask' });
    const stage = h('div', { class: 'seek-stage seek-duel-stage' });
    side.append(ask, stage);
    return { ask, stage };
  });
  m.band.append(h('div', { class: 'seek-duel-goal' }, ui('duelFirstTo', { n: SEEK_WIN })));
  let round = 0;
  let live = false;

  function next() {
    if (m.over) return;
    round++;
    const task = seekTask(tier, rnd, recentScenes, recentThings);
    recentScenes.push(task.scene);
    recentThings.push(task.target);
    if (recentScenes.length > 2) recentScenes.shift();
    if (recentThings.length > 8) recentThings.shift();
    const found = thing(task.target);
    const name = found[lang()];
    m.hook.answers = [task.target, task.target];
    live = true;
    areas.forEach((area, i) => {
      const card = h('button', { class: 'seek-ask', type: 'button' }, tier <= SEEK_PICTURE_UP_TO && found.pic ? pic(found.pic, 'seek-pic') : icon('speaker'), h('strong', {}, name));
      press(card, () => void say([t('seekAsk'), name]));
      area.ask.replaceChildren(card);
      const scene = sceneSvg(task.scene, task.items);
      area.stage.classList.remove('frozen');
      area.stage.replaceChildren(scene);
      scene.addEventListener('pointerdown', (e) => {
        if (m.over || !live || area.stage.classList.contains('frozen')) return;
        const g = (e.target as Element).closest<SVGGElement>('[data-id]');
        if (!g) return;
        e.preventDefault();
        if (g.dataset.target === '1') {
          live = false;
          sfx('right');
          g.classList.add('found');
          areas.forEach((a) => a.stage.classList.add('frozen'));
          m.setScore(i, m.scores[i] + 1);
          if (m.scores[i] >= SEEK_WIN) {
            m.later(700, () => m.finish(i));
            return;
          }
          m.later(1100, next);
        } else {
          // a wrong touch costs a moment (no touching everything to find it)
          sfx('oops');
          g.classList.add('nope');
          area.stage.classList.add('frozen', 'wait');
          m.later(1300, () => area.stage.classList.remove('frozen', 'wait'));
        }
      });
    });
    void say([t('seekAsk'), name]);
  }
  void round;
  next();
}

// ----- quick eyes -----

function eyesGame(m: Match): void {
  const lanes = m.players.map((p, i) => {
    const runner = h('span', { class: 'lane-runner' }, avatar(p, 'small'));
    const lane = h('div', { class: `lane l${i}` }, runner, pic('chequered-flag', 'lane-flag'));
    m.band.append(lane);
    return runner;
  });
  const move = (i: number) => {
    lanes[i].style.setProperty('--at', String(m.scores[i] / EYES_WIN));
  };
  const areas = m.sides.map((side) => {
    const target = h('div', { class: 'eyes-target' });
    const grid = h('div', { class: 'eyes-grid' });
    const room = h('div', { class: 'duel-room' }, grid);
    side.append(target, room);
    return { target, grid, room };
  });
  const last: Array<string | undefined> = [undefined, undefined];
  let fitted = 0;

  function ask(i: number) {
    if (m.over) return;
    const p = m.players[i];
    const board: EyesBoard = eyesBoard({ age: p.age, challenge: p.challenge }, rnd, last[i]);
    last[i] = board.target;
    m.hook.answers[i] = board.target;
    const { target, grid } = areas[i];
    const w = WORD_BY_ID.get(board.target)!;
    const other: Lang = p.lang === 'af' ? 'en' : 'af';
    target.replaceChildren(board.show === 'pic'
      ? h('span', { class: 'eyes-pic' }, pic(w.pic))
      : h('span', { class: 'eyes-word', lang: board.show === 'other' ? other : p.lang }, w[board.show === 'other' ? other : p.lang]));
    target.dataset.show = board.show;
    grid.className = `eyes-grid n${board.cells.length}`;
    if (!(fitted & (1 << i))) {
      fitted |= 1 << i;
      fitSquares(m, areas[i].room, grid, board.cells.length, { max: 7.2, gap: 0.45 });
    }
    grid.replaceChildren();
    for (const id of board.cells) {
      const b = h('button', { class: 'btn eyes-cell', type: 'button', 'data-word': id }, pic(wordPic(id)));
      press(b, () => {
        if (m.over || grid.classList.contains('frozen')) return;
        grid.classList.add('frozen');
        if (id === board.target) {
          sfx('right');
          b.classList.add('right');
          m.setScore(i, m.scores[i] + 1);
          move(i);
          if (m.scores[i] >= EYES_WIN) {
            m.finish(i);
            return;
          }
          m.later(350, () => ask(i));
        } else {
          sfx('oops');
          b.classList.add('wrong');
          grid.classList.add('wait');
          m.later(1300, () => ask(i));
        }
      });
      grid.append(b);
    }
  }
  ask(0);
  ask(1);
}

// ----- memory for two -----

function pairsGame(m: Match): void {
  const [a, b] = m.players;
  const deck = pairsDeck(youngest(a.age, b.age), rnd);
  const tries = [triesATurn(a.age, b.age), triesATurn(b.age, a.age)];
  m.hook.answers = deck.slice();
  let turn = rnd() < 0.5 ? 0 : 1;
  let left = tries[turn];
  let open: number[] = [];
  let busy = false;
  let found = 0;
  const grid = h('div', { class: `pairs-grid n${deck.length}`, 'data-cards': deck.length });
  const cards = deck.map((id, i) => {
    const card = h('button', { class: 'btn pairs-card', type: 'button', 'data-i': i, 'aria-label': ui('duelCard') }, pic(wordPic(id)));
    press(card, () => {
      if (m.over || busy || card.classList.contains('up')) return;
      sfx('tap');
      card.classList.add('up');
      open.push(i);
      if (open.length < 2) return;
      const [x, y] = open;
      open = [];
      if (deck[x] === deck[y]) {
        // a pair: a point, and the same child goes on
        sfx('right');
        cards[x].classList.add('matched', `by${turn}`);
        cards[y].classList.add('matched', `by${turn}`);
        m.setScore(turn, m.scores[turn] + 1);
        found++;
        left = tries[turn];
        if (found === deck.length / 2) {
          m.later(700, () => m.finish(m.scores[0] === m.scores[1] ? -1 : m.scores[0] > m.scores[1] ? 0 : 1));
        }
        return;
      }
      busy = true;
      m.later(1100, () => {
        cards[x].classList.remove('up');
        cards[y].classList.remove('up');
        busy = false;
        left--;
        if (left > 0) {
          m.setTurn(turn, ui('duelOneMore'));
          return;
        }
        turn = 1 - turn;
        left = tries[turn];
        sfx('stroke');
        m.setTurn(turn);
      });
    });
    grid.append(card);
    return card;
  });
  m.board.append(grid);
  fitSquares(m, m.board, grid, deck.length, { max: 8.4, gap: 0.5 });
  m.setTurn(turn);
}

// ----- four in a row -----

function fourGame(m: Match): void {
  const [a, b] = m.players;
  const rules = fourRules(a.age, b.age);
  const board = newBoard(rules);
  let turn = rnd() < 0.5 ? 0 : 1;
  let busy = false;
  const grid = h('div', { class: 'four-grid', 'data-cols': rules.cols, 'data-rows': rules.rows });
  const cols = Array.from({ length: rules.cols }, (_, c) => {
    const col = h('button', { class: 'four-col', type: 'button', 'data-col': c, 'aria-label': ui('duelColumn', { n: c + 1 }) });
    for (let r = rules.rows - 1; r >= 0; r--) col.append(h('span', { class: 'four-cell', 'data-row': r }));
    press(col, () => {
      if (m.over || busy) return;
      const row = drop(board, rules, c, turn);
      if (row < 0) return;
      sfx('tap');
      const cell = col.querySelector<HTMLElement>(`[data-row="${row}"]`)!;
      cell.append(h('span', { class: `four-disc d${turn}` }, pic(wordPic(m.players[turn].animal))));
      cell.dataset.by = String(turn);
      m.hook.answers = [JSON.stringify(board), ''];
      const line = winningLine(board, rules, turn);
      if (line) {
        for (const [lc, lr] of line) cols[lc].querySelector(`[data-row="${lr}"]`)!.classList.add('win');
        const winner = turn;
        busy = true;
        m.later(900, () => m.finish(winner));
        return;
      }
      if (boardFull(board, rules)) {
        busy = true;
        m.later(600, () => m.finish(-1));
        return;
      }
      turn = 1 - turn;
      m.setTurn(turn);
    });
    grid.append(col);
    return col;
  });
  m.board.append(grid);
  fitSquares(m, m.board, grid, rules.cols * rules.rows, { cols: rules.cols, rows: rules.rows, max: 6.2, gap: 0, pad: 0.4 });
  // what each of the two needs
  m.heads.forEach((head, i) => head.append(h('span', { class: 'duel-need', 'data-need': rules.need[i] }, ui('duelNeed', { n: rules.need[i] }))));
  m.hook.answers = [JSON.stringify(board), ''];
  m.setTurn(turn);
}

function matchScreen(game: DuelGame, players: [Player, Player], again: string): Screen {
  // (the first player sits on the left, or at the bottom when facing each other)
  const turns = game === 'pairs2' || game === 'four';
  const m = makeMatch(game, players, turns, () => replace(again));
  if (game === 'tug') tugGame(m);
  else if (game === 'eyes') eyesGame(m);
  else if (game === 'pairs2') pairsGame(m);
  else if (game === 'seek2') seekGame(m);
  else fourGame(m);
  void say(ruleClips(game, players));
  return {
    el: m.el,
    dispose() {
      m.disposed = true;
      m.timers.forEach((id) => window.clearTimeout(id));
      m.cleanup.forEach((fn) => fn());
      stopVoice();
      testHook().duel = null;
    },
  };
}

/** /game/<game> asks who plays along (or, when two were chosen on the first screen, starts at once); /game/<game>/<profile or guest-age> is the match. */
export function openDuel(game: DuelGame, args: string[]): Screen {
  const me = state.profile!;
  if (args[0] === 'together' || (!args[0] && state.together)) {
    const players = playersOfSeats(state.together?.seats);
    if (!players) {
      replace('/together');
      return { el: h('main', {}) };
    }
    if (!args[0]) {
      replace(`/game/${game}/together`);
      return { el: h('main', {}) };
    }
    return matchScreen(game, players, `/game/${game}/together`);
  }
  if (!args[0]) return pickerScreen(game);
  const guestAge = /^guest-(1|2-3|4-5|6-7)$/.exec(args[0])?.[1] as GradeBand | undefined;
  const other = state.profiles.find((p) => p.id === args[0] && p.id !== me.id);
  if (!guestAge && !other) {
    replace(`/game/${game}`);
    return { el: h('main', {}) };
  }
  const partner = other ? playerOf(other) : guest(guestAge!, me);
  return matchScreen(game, [playerOf(me), partner], `/game/${game}/${partner.id ?? `guest-${partner.age}`}`);
}
