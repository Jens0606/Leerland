// "Program the robot": the robot only does what it is told. The child lays
// out a row of arrows and then presses the green button; the robot walks
// the program step by step. First arrows that point where to go, later a
// robot that walks forward and turns, then arrows that are done several
// times, and a key to fetch first. Eight steps.
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { button, h, icon, pic, svg, wait } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { fitStage } from './draw';
import { sameSpot, type Spot } from './maze';

export const ROBOT_BANDS: TierBands = { '3-5': [1, 2], '6-8': [2, 5], '9-11': [4, 8] };

/** up, right, down, left: arrows that point; F, TL, TR: forward, turn left, turn right */
export type Op = 'U' | 'R' | 'D' | 'L' | 'F' | 'TL' | 'TR';

export interface Cmd {
  op: Op;
  /** how many times */
  n: number;
}

export interface RobotPuzzle {
  w: number;
  h: number;
  rocks: Spot[];
  start: Spot;
  /** which way the robot looks at the start: 0 up, 1 right, 2 down, 3 left */
  dir: number;
  goal: Spot;
  key: Spot | null;
  turns: boolean;
  repeats: boolean;
  /** how many arrows fit in the program */
  slots: number;
  solution: Cmd[];
}

interface State extends Spot {
  dir: number;
  hasKey: boolean;
}

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const POINT: Record<string, number> = { U: 0, R: 1, D: 2, L: 3 };

type Board = Pick<RobotPuzzle, 'w' | 'h' | 'rocks' | 'goal' | 'key'>;

const blocked = (p: Board, x: number, y: number) => x < 0 || y < 0 || x >= p.w || y >= p.h || p.rocks.some((r) => r.x === x && r.y === y);

/** What one arrow does; null when the robot walks into a rock or off the board. */
export function act(p: Board, s: State, op: Op): State | null {
  if (op === 'TL') return { ...s, dir: (s.dir + 3) % 4 };
  if (op === 'TR') return { ...s, dir: (s.dir + 1) % 4 };
  const d = op === 'F' ? s.dir : POINT[op];
  const x = s.x + DX[d], y = s.y + DY[d];
  if (blocked(p, x, y)) return null;
  return { x, y, dir: s.dir, hasKey: s.hasKey || (p.key !== null && p.key.x === x && p.key.y === y) };
}

const atStar = (p: Board, s: State) => s.hasKey && sameSpot(s, p.goal);

export interface Run {
  /** where the robot is after each step, the start included */
  states: State[];
  result: 'star' | 'stuck' | 'short';
}

/** Walks a program. It ends at the star, at a rock, or when the arrows run out. */
export function run(p: RobotPuzzle, program: Cmd[]): Run {
  let s: State = { ...p.start, dir: p.dir, hasKey: p.key === null };
  const states = [s];
  for (const cmd of program) {
    for (let i = 0; i < cmd.n; i++) {
      const next = act(p, s, cmd.op);
      if (!next) return { states, result: 'stuck' };
      s = next;
      states.push(s);
      if (atStar(p, s)) return { states, result: 'star' };
    }
  }
  return { states, result: 'short' };
}

/** The shortest row of arrows from the start to the star (past the key, if there is one). */
export function shortest(p: Board & Pick<RobotPuzzle, 'start' | 'dir' | 'turns'>): Op[] | null {
  const ops: Op[] = p.turns ? ['F', 'TL', 'TR'] : ['U', 'R', 'D', 'L'];
  const id = (s: State) => `${s.x},${s.y},${s.dir},${s.hasKey}`;
  const first: State = { ...p.start, dir: p.dir, hasKey: p.key === null };
  const from = new Map<string, { prev: string; op: Op } | null>([[id(first), null]]);
  const queue = [first];
  for (let i = 0; i < queue.length; i++) {
    const s = queue[i];
    if (atStar(p, s)) {
      const out: Op[] = [];
      for (let k = id(s); from.get(k); k = from.get(k)!.prev) out.unshift(from.get(k)!.op);
      return out;
    }
    for (const op of ops) {
      const n = act(p, s, op);
      if (n && !from.has(id(n))) {
        from.set(id(n), { prev: id(s), op });
        queue.push(n);
      }
    }
  }
  return null;
}

/** The same arrows in a row become one arrow that is done several times (four at most). */
export function squeeze(ops: Op[]): Cmd[] {
  const out: Cmd[] = [];
  for (const op of ops) {
    const last = out[out.length - 1];
    if (last && last.op === op && last.n < 4) last.n++;
    else out.push({ op, n: 1 });
  }
  return out;
}

interface Plan {
  w: number;
  h: number;
  rocks: number;
  min: number;
  max: number;
  turns: boolean;
  repeats: boolean;
  key: boolean;
}

const PLANS: Plan[] = [
  { w: 3, h: 3, rocks: 0, min: 2, max: 3, turns: false, repeats: false, key: false },
  { w: 4, h: 3, rocks: 2, min: 3, max: 5, turns: false, repeats: false, key: false },
  { w: 5, h: 4, rocks: 4, min: 5, max: 7, turns: false, repeats: false, key: false },
  { w: 6, h: 4, rocks: 6, min: 7, max: 10, turns: false, repeats: false, key: false },
  { w: 4, h: 3, rocks: 2, min: 3, max: 6, turns: true, repeats: false, key: false },
  { w: 5, h: 4, rocks: 4, min: 6, max: 9, turns: true, repeats: false, key: false },
  { w: 6, h: 5, rocks: 5, min: 8, max: 13, turns: true, repeats: true, key: false },
  { w: 7, h: 5, rocks: 6, min: 10, max: 18, turns: true, repeats: true, key: true },
];

export function robotPuzzle(tier: number, rnd: Rnd): RobotPuzzle {
  const plan = PLANS[Math.max(1, Math.min(8, tier)) - 1];
  const spot = (): Spot => ({ x: Math.floor(rnd() * plan.w), y: Math.floor(rnd() * plan.h) });
  let fallback: RobotPuzzle | null = null;
  for (let attempt = 0; attempt < 400; attempt++) {
    const taken: Spot[] = [];
    const fresh = (): Spot => {
      for (;;) {
        const s = spot();
        if (!taken.some((o) => sameSpot(o, s))) {
          taken.push(s);
          return s;
        }
      }
    };
    const start = fresh();
    const goal = fresh();
    const key = plan.key ? fresh() : null;
    const rocks = Array.from({ length: plan.rocks }, fresh);
    const base = { w: plan.w, h: plan.h, rocks, start, goal, key, dir: plan.turns ? Math.floor(rnd() * 4) : 0, turns: plan.turns };
    const ops = shortest(base);
    if (!ops || ops.length < 2) continue;
    const solution = plan.repeats ? squeeze(ops) : ops.map((op): Cmd => ({ op, n: 1 }));
    const puzzle: RobotPuzzle = { ...base, repeats: plan.repeats, solution, slots: plan.repeats ? solution.length + 1 : Math.min(14, solution.length + 2) };
    // with arrows that can be done several times, there has to be something to gain by it
    const fine = ops.length >= plan.min && ops.length <= plan.max && (!plan.repeats || solution.length <= ops.length - 2);
    if (fine) return puzzle;
    if (!fallback || Math.abs(ops.length - plan.min) < Math.abs(fallback.solution.reduce((a, c) => a + c.n, 0) - plan.min)) fallback = puzzle;
  }
  return fallback!;
}

// ----- the screen -----

const ARROWS: Record<Op, { d: string; turn: number; flip?: boolean }> = {
  U: { d: 'M12 20 V5 M6 11 L12 5 L18 11', turn: 0 },
  R: { d: 'M12 20 V5 M6 11 L12 5 L18 11', turn: 90 },
  D: { d: 'M12 20 V5 M6 11 L12 5 L18 11', turn: 180 },
  L: { d: 'M12 20 V5 M6 11 L12 5 L18 11', turn: 270 },
  F: { d: 'M12 20 V5 M6 11 L12 5 L18 11', turn: 0 },
  TL: { d: 'M17 20 V12 Q17 8 13 8 H6 M10 4 L6 8 L10 12', turn: 0 },
  TR: { d: 'M17 20 V12 Q17 8 13 8 H6 M10 4 L6 8 L10 12', turn: 0, flip: true },
};

function arrow(op: Op): SVGSVGElement {
  const a = ARROWS[op];
  const el = svg('svg', { viewBox: '0 0 24 24', class: 'icon rb-arrow', 'aria-hidden': 'true' });
  const path = svg('path', { d: a.d, fill: 'none', stroke: 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  if (a.turn) path.setAttribute('transform', `rotate(${a.turn} 12 12)`);
  if (a.flip) path.setAttribute('transform', 'translate(24 0) scale(-1 1)');
  el.append(path);
  return el;
}

const written = (program: Cmd[]) => program.map((c) => (c.n > 1 ? `${c.op}${c.n}` : c.op)).join(',');

function robotQuestion(tier: number, rnd: Rnd): Question {
  const p = robotPuzzle(tier, rnd);
  // the stage the board is drawn on, known once the question is shown
  let stage: HTMLElement;

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const board = h('div', { class: 'rb-board', 'data-w': p.w, 'data-h': p.h, style: `--w:${p.w};--h:${p.h}` });
    const cells: HTMLElement[] = [];
    for (let y = 0; y < p.h; y++) {
      for (let x = 0; x < p.w; x++) {
        const c = h('span', { class: 'rb-cell' });
        if (p.rocks.some((r) => r.x === x && r.y === y)) c.append(pic('rock'));
        cells.push(c);
        board.append(c);
      }
    }
    const at = (s: Spot) => cells[s.y * p.w + s.x];
    at(p.goal).append(pic('glowing-star', 'rb-star'));
    const keyPic = p.key ? pic('key', 'rb-key') : null;
    if (p.key && keyPic) at(p.key).append(keyPic);
    const pointer = h('span', { class: 'rb-dir', hidden: !p.turns });
    const robot = h('span', { class: 'rb-robot' }, pointer, pic('robot'));
    board.append(robot);
    const place = (s: State) => {
      robot.style.left = `${(s.x / p.w) * 100}%`;
      robot.style.top = `${(s.y / p.h) * 100}%`;
      pointer.style.transform = `rotate(${s.dir * 90}deg)`;
      robot.classList.toggle('with-key', p.key !== null && s.hasKey);
      keyPic?.classList.toggle('taken', s.hasKey);
    };
    const home: State = { ...p.start, dir: p.dir, hasKey: p.key === null };
    place(home);
    stage.append(board);
    fitStage(stage, (w, hgt) => {
      const cell = Math.max(30, Math.min(140, Math.floor(Math.min(w / p.w, (hgt - 4) / p.h))));
      board.style.setProperty('--cell', `${cell}px`);
    });
    let program: Cmd[] = [];
    let busy = false;
    const slots = h('div', { class: 'rb-program', 'data-slots': p.slots });
    const draw = (running = -1) => {
      slots.replaceChildren();
      for (let i = 0; i < p.slots; i++) {
        const cmd = program[i];
        const slot = h('button', { class: `btn rb-slot ${cmd ? 'full' : ''} ${i === running ? 'now' : ''}`.trim(), type: 'button', 'data-slot': i, disabled: !cmd || !p.repeats },
          cmd ? arrow(cmd.op) : null,
          cmd && cmd.n > 1 ? h('span', { class: 'rb-times' }, `×${cmd.n}`) : null);
        if (cmd && p.repeats) {
          slot.addEventListener('click', () => {
            if (busy || ctl.locked) return;
            sfx('tap');
            cmd.n = (cmd.n % 4) + 1;
            draw();
          });
        }
        slots.append(slot);
      }
      slots.dataset.program = written(program);
      go.disabled = program.length === 0;
      erase.disabled = program.length === 0;
    };
    const ops: Op[] = p.turns ? ['TL', 'F', 'TR'] : ['L', 'U', 'D', 'R'];
    const keys = ops.map((op) => {
      const b = button('rb-op', () => {
        if (busy || ctl.locked || program.length >= p.slots) return;
        program.push({ op, n: 1 });
        draw();
      }, arrow(op));
      b.dataset.op = op;
      return b;
    });
    const erase = button('round rb-erase', () => {
      if (busy || ctl.locked) return;
      program.pop();
      draw();
    }, icon('erase'));
    erase.dataset.action = 'erase';
    const go = button('round big rb-go', () => {
      if (busy || ctl.locked || !program.length) return;
      void walk();
    }, icon('next'));
    go.dataset.action = 'go';

    async function walk() {
      busy = true;
      host.classList.add('running');
      const result = run(p, program);
      const pace = ctl.timed ? 220 : 380;
      // which arrow each step belongs to
      const owner: number[] = [];
      program.forEach((cmd, i) => {
        for (let k = 0; k < cmd.n; k++) owner.push(i);
      });
      for (let i = 1; i < result.states.length; i++) {
        if (ctl.locked) break;
        draw(owner[i - 1]);
        place(result.states[i]);
        sfx('stroke');
        await wait(pace);
      }
      host.classList.remove('running');
      if (ctl.locked) return;
      if (result.result === 'star') {
        board.classList.add('done');
        ctl.right();
        return;
      }
      if (result.result === 'stuck') {
        draw(owner[result.states.length - 1]);
        robot.classList.add('nope');
      }
      ctl.wrong(ctl.timed ? [] : [t(result.result === 'stuck' ? 'robotStuck' : 'robotMissed')]);
      await wait(900);
      robot.classList.remove('nope');
      busy = false;
      // back to the start; the arrows stay, to be mended
      if (!ctl.locked) {
        place(home);
        draw();
      }
    }

    host.classList.add('beside', 'rb-panel');
    host.append(slots, h('div', { class: 'rb-keys' }, ...keys), h('div', { class: 'rb-run' }, erase, go));
    draw();
    return {
      reveal() {
        busy = true;
        program = p.solution.map((c) => ({ ...c }));
        draw();
        go.disabled = true;
        erase.disabled = true;
        const shown = run(p, program);
        shown.states.forEach((s) => at(s).classList.add('way'));
        place(shown.states[shown.states.length - 1]);
      },
    };
  };

  const say = [t('robotAsk')];
  if (p.key) say.push(t('robotKey'));
  else if (p.repeats) say.push(t('robotCount'));
  else if (p.turns) say.push(t('robotTurn'));
  return {
    show(host) {
      stage = host;
    },
    say,
    answer: { kind: 'custom', key: `robot:${written(p.solution)}`, mount },
    seconds: 30 + 5 * p.solution.reduce((a, c) => a + c.n, 0),
  };
}

export const robotQuiz: QuizSpec = { game: 'robot', bands: ROBOT_BANDS, length: (lv) => (lv.age === '3-5' ? 4 : 5), make: robotQuestion };
