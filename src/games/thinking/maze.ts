// "Maze": the child's own animal has to get to the star. Draw the way with a
// finger or the pen, or tap along it. Every maze is made new and has exactly
// one way through. Nine steps, from six squares to more than a hundred; in
// the hardest ones a key has to be fetched first.
import { state } from '../../app';
import { word } from '../../content/words';
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { h, pic, svg } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { fitStage } from './draw';

export const MAZE_BANDS: TierBands = { '3-5': [1, 3], '6-8': [3, 6], '9-11': [5, 9] };

export interface Spot {
  x: number;
  y: number;
}

export interface Maze {
  w: number;
  h: number;
  /** east[y][x]: the way from (x, y) to (x + 1, y) is open */
  east: boolean[][];
  /** south[y][x]: the way from (x, y) to (x, y + 1) is open */
  south: boolean[][];
  start: Spot;
  goal: Spot;
  key: Spot | null;
  /** the shortest way: from the start, past the key if there is one, to the goal */
  solution: Spot[];
}

const SIZES: Array<[number, number, boolean]> = [
  [3, 2, false], [4, 3, false], [5, 3, false], [6, 4, false], [7, 5, false], [9, 6, false], [10, 6, true], [12, 7, false], [13, 8, true],
];

export const sameSpot = (a: Spot, b: Spot) => a.x === b.x && a.y === b.y;

/** True when one step from `a` to its neighbour `b` is not blocked by a wall. */
export function open(m: Pick<Maze, 'w' | 'h' | 'east' | 'south'>, a: Spot, b: Spot): boolean {
  if (b.x < 0 || b.y < 0 || b.x >= m.w || b.y >= m.h) return false;
  if (a.y === b.y && b.x === a.x + 1) return m.east[a.y][a.x];
  if (a.y === b.y && b.x === a.x - 1) return m.east[b.y][b.x];
  if (a.x === b.x && b.y === a.y + 1) return m.south[a.y][a.x];
  if (a.x === b.x && b.y === a.y - 1) return m.south[b.y][b.x];
  return false;
}

const AROUND = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;

/** How far every square is from `from`, walking. */
export function distances(m: Pick<Maze, 'w' | 'h' | 'east' | 'south'>, from: Spot[]): number[][] {
  const d = Array.from({ length: m.h }, () => Array<number>(m.w).fill(-1));
  const queue = [...from];
  for (const f of from) d[f.y][f.x] = 0;
  for (let i = 0; i < queue.length; i++) {
    const c = queue[i];
    for (const [dx, dy] of AROUND) {
      const n = { x: c.x + dx, y: c.y + dy };
      if (open(m, c, n) && d[n.y][n.x] < 0) {
        d[n.y][n.x] = d[c.y][c.x] + 1;
        queue.push(n);
      }
    }
  }
  return d;
}

/** The way from `a` to `b` (there is only one that does not turn back). */
export function way(m: Pick<Maze, 'w' | 'h' | 'east' | 'south'>, a: Spot, b: Spot): Spot[] {
  const d = distances(m, [b]);
  const path = [a];
  let c = a;
  while (!sameSpot(c, b)) {
    const next = AROUND.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy })).find((n) => open(m, c, n) && d[n.y][n.x] === d[c.y][c.x] - 1);
    if (!next) throw new Error('The maze has no way through');
    path.push(next);
    c = next;
  }
  return path;
}

function farthest(d: number[][]): Spot {
  let best = { x: 0, y: 0 };
  d.forEach((row, y) => row.forEach((v, x) => {
    if (v > d[best.y][best.x]) best = { x, y };
  }));
  return best;
}

/** A maze of `w` by `h` squares in which every square can be reached in exactly one way. */
export function buildMaze(w: number, h: number, rnd: Rnd, withKey: boolean): Maze {
  const east = Array.from({ length: h }, () => Array<boolean>(w).fill(false));
  const south = Array.from({ length: h }, () => Array<boolean>(w).fill(false));
  const seen = Array.from({ length: h }, () => Array<boolean>(w).fill(false));
  const stack: Spot[] = [{ x: Math.floor(rnd() * w), y: Math.floor(rnd() * h) }];
  seen[stack[0].y][stack[0].x] = true;
  while (stack.length) {
    const c = stack[stack.length - 1];
    const free = AROUND.map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy })).filter((n) => n.x >= 0 && n.y >= 0 && n.x < w && n.y < h && !seen[n.y][n.x]);
    if (!free.length) {
      stack.pop();
      continue;
    }
    const n = free[Math.floor(rnd() * free.length)];
    if (n.x === c.x + 1) east[c.y][c.x] = true;
    else if (n.x === c.x - 1) east[n.y][n.x] = true;
    else if (n.y === c.y + 1) south[c.y][c.x] = true;
    else south[n.y][n.x] = true;
    seen[n.y][n.x] = true;
    stack.push(n);
  }
  const walls = { w, h, east, south };
  const corners = [{ x: 0, y: 0 }, { x: w - 1, y: 0 }, { x: 0, y: h - 1 }, { x: w - 1, y: h - 1 }];
  const start = corners[Math.floor(rnd() * 4)];
  const goal = farthest(distances(walls, [start]));
  const direct = way(walls, start, goal);
  let key: Spot | null = null;
  let solution = direct;
  if (withKey) {
    // the key lies at the end of the side passage that is farthest off the way
    const off = farthest(distances(walls, direct));
    if (!direct.some((c) => sameSpot(c, off))) {
      key = off;
      solution = [...way(walls, start, key), ...way(walls, key, goal).slice(1)];
    }
  }
  return { ...walls, start, goal, key, solution };
}

/** The maze of a step; `tall` for a screen that is higher than it is wide. */
export function mazeFor(tier: number, rnd: Rnd, tall: boolean): Maze {
  const [a, b, withKey] = SIZES[Math.max(1, Math.min(9, tier)) - 1];
  return tall ? buildMaze(b, a, rnd, withKey) : buildMaze(a, b, rnd, withKey);
}

/** More steps than this, and the maze no longer counts as "right the first time". */
export const stepsAllowed = (shortest: number) => Math.ceil(shortest * 2.5) + 4;

const U = 10;

function wallPath(m: Maze): string {
  let d = `M0 0 H${m.w * U} V${m.h * U} H0 Z`;
  for (let y = 0; y < m.h; y++) {
    for (let x = 0; x < m.w; x++) {
      if (x < m.w - 1 && !m.east[y][x]) d += ` M${(x + 1) * U} ${y * U} V${(y + 1) * U}`;
      if (y < m.h - 1 && !m.south[y][x]) d += ` M${x * U} ${(y + 1) * U} H${(x + 1) * U}`;
    }
  }
  return d;
}

const line = (cells: Spot[]) => cells.map((c) => `${c.x * U + U / 2},${c.y * U + U / 2}`).join(' ');

function mazeQuestion(tier: number, rnd: Rnd): Question {
  const tall = typeof window !== 'undefined' && window.innerHeight > window.innerWidth;
  const m = mazeFor(tier, rnd, tall);
  const shortest = m.solution.length - 1;
  const trail: Spot[] = [m.start];
  let hasKey = m.key === null;
  let moves = 0;
  let toldKey = false;

  // the stage the maze is drawn on, known once the question is shown
  let stage: HTMLElement;

  const mount = (_host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const walls = svg('path', { d: wallPath(m), class: 'maze-walls', fill: 'none' });
    const drawn = svg('polyline', { points: line(trail), class: 'maze-trail', fill: 'none' });
    const shown = svg('polyline', { points: '', class: 'maze-answer', fill: 'none' });
    const picture = svg('svg', { viewBox: `-1 -1 ${m.w * U + 2} ${m.h * U + 2}`, class: 'maze-svg', 'aria-hidden': 'true' }, shown, drawn, walls);
    const place = (el: HTMLElement, c: Spot) => {
      el.style.left = `${(c.x / m.w) * 100}%`;
      el.style.top = `${(c.y / m.h) * 100}%`;
      el.style.width = `${100 / m.w}%`;
      el.style.height = `${100 / m.h}%`;
    };
    const star = h('span', { class: 'maze-thing goal' }, pic('glowing-star'));
    const keyEl = m.key ? h('span', { class: 'maze-thing key' }, pic('key')) : null;
    const mover = h('span', { class: 'maze-thing mover' }, pic(word(state.profile?.animal ?? 'mouse').pic));
    place(star, m.goal);
    if (keyEl && m.key) place(keyEl, m.key);
    place(mover, m.start);
    const board = h('div', { class: 'maze', 'data-w': m.w, 'data-h': m.h }, picture, star, keyEl, mover);
    stage.append(board);
    fitStage(stage, (w, hgt) => {
      const cell = Math.max(18, Math.min(170, Math.floor(Math.min(w / m.w, (hgt - 4) / m.h))));
      board.style.width = `${cell * m.w}px`;
      board.style.height = `${cell * m.h}px`;
    });
    const head = () => trail[trail.length - 1];
    const update = () => {
      drawn.setAttribute('points', line(trail));
      place(mover, head());
      board.dataset.head = `${head().x}.${head().y}`;
      board.dataset.moves = String(moves);
    };
    const step = (n: Spot): boolean => {
      if (!open(m, head(), n)) return false;
      // back along the line rubs it out again
      if (trail.length > 1 && sameSpot(trail[trail.length - 2], n)) trail.pop();
      else trail.push(n);
      moves++;
      if (moves > stepsAllowed(shortest)) ctl.struggled();
      if (m.key && !hasKey && sameSpot(n, m.key)) {
        hasKey = true;
        keyEl?.classList.add('taken');
        mover.classList.add('with-key');
        sfx('star');
      }
      if (sameSpot(n, m.goal)) {
        if (hasKey) {
          update();
          board.classList.add('done');
          ctl.right();
          return false;
        }
        if (!toldKey) {
          toldKey = true;
          if (!ctl.timed) void say(t('mazeKey'));
        }
      }
      return true;
    };
    /** Walks towards the square under the finger, as far as the way is open. */
    const walkTo = (target: Spot) => {
      for (let guard = 0; guard < 30 && !ctl.locked; guard++) {
        const c = head();
        if (sameSpot(c, target)) break;
        if (c.x !== target.x && c.y !== target.y) break;
        const n = { x: c.x + Math.sign(target.x - c.x), y: c.y + Math.sign(target.y - c.y) };
        if (!step(n)) break;
      }
      update();
    };
    /** The first few touches, kept on the board so that a test (or a bug report) can see where the finger really was. */
    const noted = (e: PointerEvent): void => {
      const so = board.dataset.trace ? board.dataset.trace.split(' ') : [];
      if (so.length < 8) board.dataset.trace = [...so, `${e.type[7] ?? e.type[0]}${Math.round(e.clientX)},${Math.round(e.clientY)}`].join(' ');
    };
    const spotAt = (e: PointerEvent): Spot => {
      noted(e);
      const r = board.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(m.w - 1, Math.floor(((e.clientX - r.left) / r.width) * m.w))),
        y: Math.max(0, Math.min(m.h - 1, Math.floor(((e.clientY - r.top) / r.height) * m.h))),
      };
    };
    let down = false;
    board.addEventListener('pointerdown', (e) => {
      if (ctl.locked) return;
      down = true;
      try {
        board.setPointerCapture(e.pointerId);
      } catch {
        // a pointer that cannot be held still draws
      }
      const before = moves;
      walkTo(spotAt(e));
      if (moves > before) sfx('tap');
      e.preventDefault();
    });
    board.addEventListener('pointermove', (e) => {
      if (!down || ctl.locked) return;
      walkTo(spotAt(e));
    });
    const up = () => {
      down = false;
    };
    board.addEventListener('pointerup', up);
    board.addEventListener('pointercancel', up);
    update();
    return {
      reveal() {
        shown.setAttribute('points', line(m.solution));
        board.classList.add('shown');
      },
    };
  };

  return {
    show(host) {
      stage = host;
    },
    say: m.key ? [t('mazeAsk'), t('mazeKey')] : [t('mazeAsk')],
    answer: { kind: 'custom', key: `maze:${m.solution.map((c) => `${c.x}.${c.y}`).join(' ')}`, mount },
    seconds: 20 + 2 * shortest,
  };
}

export const mazeQuiz: QuizSpec = { game: 'maze', bands: MAZE_BANDS, length: () => 3, make: mazeQuestion };
