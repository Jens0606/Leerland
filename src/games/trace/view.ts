// The writing games: choose a letter (or a number), then write it with the
// pen or a finger. The capital comes first, then the small letter. In
// "Write the word" the whole word stands on the page at once and is written
// from the first letter to the last, in one go.
//
// Four steps of help:
//   guided – the letter is shown thick and pale with a dotted line inside it,
//            the app first shows how it is written, and a bead runs ahead
//   dotted – only the dotted line and the green start dot
//   free   – a very faint letter and the start dot: "write it yourself"
//   memory – (words only) nothing but the start dot: the child has to know
//            which letter comes next. After three misses the way is shown.
import { back, go, replace, state, type Screen } from '../../app';
import { getProgress, listProgress } from '../../db';
import { lang, t, type Lang } from '../../i18n';
import { LETTERS, LETTER_INFO, letterSoundClip } from '../../content/letters';
import { isSoundedOut, soundedOutWords, spellWords } from '../../content/spelling';
import { word, type Word } from '../../content/words';
import { hook } from '../../hook';
import { levelRank, nextTier, tierRange, type AgeBand, type TierBands, type TierRange } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { button, h, icon, pic, pick, stars, svg, wait } from '../../ui/dom';
import { playerChip, topBar } from '../../ui/common';
import { level, showResults, storeRound, type Finished } from '../common';
import { COUNTABLE } from '../count';
import { Recent } from '../recent';
import { composeWord, glyph, type Glyph } from './glyphs';
import { flatten, resample, type Point } from './path';
import { Tracer, traceStars } from './tracer';

export type WriteKind = 'letters' | 'digits';
export type Mode = 'guided' | 'dotted' | 'free' | 'memory';

export const DIGITS = '0123456789'.split('');
export const WRITE_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 3], '9-11': [2, 3] };
const MODES: Mode[] = ['guided', 'dotted', 'free'];
/** "Write the word": the same three steps, and then from memory. */
export const WORD_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 4] };
const WORD_MODES: Mode[] = ['guided', 'dotted', 'free', 'memory'];

/**
 * The drawing area in the units of the letter shapes: from above the top line
 * to below the tails, and as wide as the letter needs (so that on an upright
 * phone a letter is not smaller than it has to be).
 */
const VB_MIN_W = 150;
const VB_MARGIN = 32;
const VB_TOP = -32;
const VB_H = 214;
/** Distance between the points a stroke is followed by. */
const SPACING = 3;
/** A finger covers what it points at: never ask for more precision than this many screen pixels. */
const MIN_PX = 20;

export function itemsOf(kind: WriteKind): string[] {
  return kind === 'letters' ? LETTERS : DIGITS;
}

/** What is written in one round: the capital and the small letter, or the number twice. */
export function charsOf(kind: WriteKind, item: string): string[] {
  return kind === 'letters' ? [item.toUpperCase(), item] : [item, item];
}

export function strokePoints(ch: string): Point[][] {
  return glyph(ch).strokes.map((d) => resample(flatten(d), SPACING));
}

/** How far from the line still counts, in letter units, before the screen size is taken into account. */
export function baseTolerance(age: string, challenge: string, mode: Mode): number {
  const byChallenge = ({ gentle: 15, normal: 12, hard: 9.5, veryhard: 8.5, extreme: 7.5 } as Record<string, number>)[challenge] ?? 12;
  return (byChallenge + (age === '3-5' ? 2 : 0)) * (mode === 'free' || mode === 'memory' ? 1.4 : 1);
}

const toPoints = (pts: Point[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

// ----- choosing a letter or number -----

export async function pickerScreen(kind: WriteKind): Promise<Screen> {
  const p = state.profile!;
  const progress = await listProgress(p.id, kind);
  const best = new Map(progress.map((x) => [x.item, x.stars]));
  const grid = h('div', { class: `tile-grid ${kind}` });
  for (const item of itemsOf(kind)) {
    const b = button('tile', () => go(`/game/${kind}/${item}`),
      h('span', { class: 'tile-text' }, kind === 'letters' ? `${item.toUpperCase()}${item}` : item),
      stars(best.get(item) ?? 0, 'small'));
    b.dataset.item = item;
    grid.append(b);
  }
  const title = t(kind === 'letters' ? 'chooseLetter' : 'chooseDigit');
  const el = h('main', { class: `screen picker picker-${kind}` }, topBar({ title, say: title, right: [playerChip()] }), grid);
  return { el };
}

// ----- writing it -----

/** Everything the writing screen needs to know about what is written. */
interface Writing {
  /** names the screen for its colours and for the tests: letters, digits or write */
  kind: string;
  /** what the stars and the step are stored under */
  game: string;
  storeItem: string;
  /** what is being written: a letter, a number, or the id of a word */
  item: string;
  /** the characters written, one after the other */
  chars: string[];
  mode: Mode;
  tier: number;
  range: TierRange;
  /** shown large beside the page (the letter pair or the number) */
  title: string | null;
  /** the picture card; `done` is true once everything is written */
  card: (cls: string, done: boolean) => HTMLElement;
  /** said when the picture or the speaker is tapped */
  name: string[];
  /** said at the start */
  intro: string[];
  /** said when a line is there to follow */
  traceSay: string[];
  /** said when there is none */
  freeSay: string[];
  /** said after a character that is not the last */
  afterPass: (index: number) => string[];
  /** said when everything is written */
  ending: string[];
  /** the characters still to come are not shown */
  hideAhead: boolean;
  again: () => void;
  next?: () => void;
}

export async function traceScreen(kind: WriteKind, item: string): Promise<Screen> {
  const items = itemsOf(kind);
  if (!items.includes(item)) {
    replace(`/game/${kind}`);
    return { el: h('main', {}) };
  }
  const p = state.profile!;
  const lv = level();
  const range = tierRange(WRITE_BANDS, lv);
  const progress = await getProgress(p.id, kind, item);
  const tier = Math.min(range.max, Math.max(range.min, progress?.tier ?? range.start));
  const example = kind === 'letters' ? word(LETTER_INFO[lang()][item].word) : null;
  /** what the voice says for this letter or number */
  const sound = kind === 'letters' ? letterSoundClip(lang(), item) : item;
  const card = (cls: string): HTMLElement => {
    if (example) return h('div', { class: `word-card ${cls}` }, pic(example.pic), h('span', { class: 'word-text' }, example[lang()]));
    const things = h('div', { class: 'digit-things' });
    const n = Number(item);
    for (let i = 0; i < n; i++) things.append(pic(word(COUNTABLE[n % COUNTABLE.length]).pic));
    return h('div', { class: `word-card digit ${cls}` }, h('span', { class: 'digit-big' }, item), things);
  };
  const next = items[items.indexOf(item) + 1];
  return writingScreen({
    kind,
    game: kind,
    storeItem: item,
    item,
    chars: charsOf(kind, item),
    mode: MODES[Math.round(tier) - 1],
    tier,
    range,
    title: kind === 'letters' ? `${item.toUpperCase()}${item}` : item,
    card,
    name: example ? [sound, example[lang()]] : [item],
    intro: [sound],
    traceSay: [t(kind === 'letters' ? 'traceLetter' : 'traceDigit'), t('startAtDot')],
    freeSay: [t(kind === 'letters' ? 'writeLetter' : 'writeDigit')],
    afterPass: () => [sound],
    ending: example ? [sound, sound, example[lang()]] : [item],
    hideAhead: false,
    again: () => go(`/game/${kind}/${item}`),
    next: next ? () => replace(`/game/${kind}/${next}`) : undefined,
  });
}

// ----- writing a whole word -----

/** The words for "Write the word" at an age level and step: short ones that can be sounded out first. */
export function writeWordPool(l: Lang, age: AgeBand, tier: number): Word[] {
  const between = (list: Word[], min: number, max: number) => list.filter((w) => w[l].length >= min && w[l].length <= max);
  if (age === '9-11') return tier >= 4 ? between(spellWords(l), 6, 10) : between(spellWords(l), 5, 7);
  if (tier <= 1) return between(soundedOutWords(l), 2, 3);
  if (tier === 2) return between(soundedOutWords(l), 3, 4);
  return between(spellWords(l), 3, 5);
}

const recentWords = new Recent(8);

export async function wordScreen(wanted?: string): Promise<Screen> {
  const p = state.profile!;
  const lv = level();
  const l = lang();
  const range = tierRange(WORD_BANDS, lv);
  const progress = await getProgress(p.id, 'write', lv.age);
  const tier = Math.min(range.max, Math.max(range.min, progress?.tier ?? range.start));
  const chosen = spellWords(l).find((w) => w.id === wanted);
  if (!chosen) {
    // No word yet (or one that cannot be written in this language): choose one, and give it its own address.
    const pool = writeWordPool(l, lv.age, Math.round(tier));
    const fresh = pool.filter((w) => !recentWords.items.includes(w.id));
    replace(`/game/write/${pick(fresh.length ? fresh : pool).id}`);
    return { el: h('main', {}) };
  }
  recentWords.add(chosen.id);
  const mode = WORD_MODES[Math.round(tier) - 1];
  const text = chosen[l].toLowerCase();
  const chars = text.split('');
  // Short regular words are sounded out for the younger children: "k", "a", "t" ... "kat".
  const sounded = isSoundedOut(l, chosen.id) && lv.age !== '9-11';
  const card = (cls: string, done: boolean): HTMLElement =>
    h('div', { class: `word-card ${cls}` }, pic(chosen.pic), mode !== 'memory' || done ? h('span', { class: 'word-text' }, text) : null);
  return writingScreen({
    kind: 'write',
    game: 'write',
    storeItem: lv.age,
    item: chosen.id,
    chars,
    mode,
    tier,
    range,
    title: null,
    card,
    name: [chosen[l]],
    intro: [t('gameWrite'), chosen[l]],
    traceSay: [t('startAtDot')],
    freeSay: [],
    afterPass: (i) => (sounded ? [letterSoundClip(l, chars[i])] : []),
    ending: sounded ? [...chars.map((c) => letterSoundClip(l, c)), chosen[l]] : [chosen[l]],
    hideAhead: mode === 'memory',
    again: () => go(`/game/write/${chosen.id}`),
    next: () => replace('/game/write'),
  });
}

async function writingScreen(w: Writing): Promise<Screen> {
  const { kind, item, chars, mode, tier, range } = w;
  const lv = level();
  const startedAt = Date.now();

  /** a letter or number at a time; a word is one piece of writing */
  const together = kind === 'write';
  const passes = together ? [chars.join('')] : chars;
  const letterStrokes = chars.map((c) => glyph(c).strokes.length);
  const lettersDoneAt = (stroke: number): number => {
    let n = 0;
    let left = stroke;
    for (const c of letterStrokes) {
      if (left < c) break;
      left -= c;
      n++;
    }
    return n;
  };
  let sayLetters = 0;
  let passIndex = 0;
  let tracer!: Tracer;
  let pts: Point[][] = [];
  /** true while the app is showing something and the child cannot write */
  let busy = true;
  let disposed = false;
  let finished = false;
  let hint = false;
  let misses = 0;
  let lastActivity = performance.now();
  const accuracies: number[] = [];
  /** letters for which the way had to be shown */
  let helped = 0;

  // --- the page with its writing lines ---
  const lines = svg('g', { class: 'lines' });
  const ghost = svg('g', { class: 'ghost' });
  const guide = svg('g', { class: 'guide' });
  const neat = svg('g', { class: 'neat' });
  const ink = svg('g', { class: 'ink' });
  const demoLayer = svg('g', { class: 'demo-layer' });
  const bead = svg('circle', { class: 'bead', r: 4.5 });
  const marks = svg('g', { class: 'marks' });
  const start = svg('g', { class: 'start' }, svg('circle', { class: 'start-ring', r: 9 }), svg('circle', { class: 'start-dot', r: 6.5 }));
  const board = svg('svg', { class: 'board', preserveAspectRatio: 'xMidYMid meet' }, lines, ghost, guide, marks, neat, ink, demoLayer, bead, start);
  board.dataset.mode = mode;

  const chips = h('div', { class: 'pass-chips' });
  const drawChips = () => {
    const at = together ? (finished ? chars.length : lettersDoneAt(tracer ? tracer.stroke : 0)) : passIndex;
    chips.replaceChildren(...chars.map((c, i) => h('span', { class: i < at ? 'pass-chip done' : i === at ? 'pass-chip now' : 'pass-chip' }, w.hideAhead && i >= at ? '' : c)));
  };

  const sayIt = () => void say(w.name);
  const side = button('side-card', sayIt, w.card('', false));
  side.setAttribute('aria-label', w.title ?? w.name.join(' '));

  const showBtn = button('round', () => {
    if (busy || finished) return;
    void (async () => {
      busy = true;
      await demo();
      busy = false;
    })();
  }, icon('eye'));
  showBtn.dataset.action = 'demo';
  const redoBtn = button('round', () => {
    if (busy || finished) return;
    setupPass();
  }, icon('again'));
  redoBtn.dataset.action = 'redo';
  const speakBtn = button('round speaker', sayIt, icon('speaker'));

  const stage = h('div', { class: 'trace-stage' }, board);
  // From memory there is nothing to show: the "show me" button would give the letter away.
  showBtn.hidden = mode === 'memory';
  chips.classList.toggle('word', chars.length > 2);
  const el = h('main', { class: `screen trace trace-${kind}` },
    topBar({ right: [showBtn, redoBtn] }),
    h('div', { class: 'trace-body' },
      h('aside', { class: 'trace-side' }, h('div', { class: 'trace-title' }, w.title ? h('span', { class: 'trace-letters' }, w.title) : null, speakBtn), side, chips),
      stage));

  const setHook = () => {
    hook().trace = finished && disposed ? null : {
      kind,
      item,
      ch: chars[Math.min(together ? lettersDoneAt(tracer.stroke) : passIndex, chars.length - 1)],
      pass: together ? lettersDoneAt(tracer.stroke) : passIndex,
      passes: chars.length,
      mode,
      /** the word being written, in "Write the word" */
      text: kind === 'write' ? chars.join('') : undefined,
      hint,
      tier: Math.round(tier),
      stroke: tracer.stroke,
      strokes: pts.length,
      done: tracer.done,
      busy,
      finished,
      /** where the strokes still to be written are on the screen */
      path: () => pts.slice(tracer.stroke).map((s) => s.map((q) => {
        const m = board.getScreenCTM();
        const d = m ? new DOMPoint(q.x, q.y).matrixTransform(m) : new DOMPoint(0, 0);
        return { x: Math.round(d.x * 10) / 10, y: Math.round(d.y * 10) / 10 };
      })),
    };
  };

  /** The number of each stroke and a little arrow along it, so that the way of writing is clear. */
  function drawMarks() {
    const items: SVGElement[] = [];
    pts.forEach((stroke, i) => {
      if (stroke.length < 3) return;
      const a = stroke[0];
      const k = Math.min(stroke.length - 2, 6);
      const dx = stroke[k + 1].x - stroke[k].x;
      const dy = stroke[k + 1].y - stroke[k].y;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      const m = stroke[k];
      const arrow = svg('polygon', { points: '-5,-5 6,0 -5,5', class: 'mark-arrow', transform: `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) rotate(${angle.toFixed(0)})` });
      arrow.dataset.s = String(i);
      items.push(arrow);
      if (pts.length > 1 || together) {
        const badge = svg('g', { class: 'mark-num', transform: `translate(${(a.x - 11).toFixed(1)} ${(a.y - 11).toFixed(1)})` }, svg('circle', { r: 8 }), svg('text', { y: 0.5 }));
        (badge.lastChild as SVGElement).textContent = String(i + 1);
        badge.dataset.s = String(i);
        items.push(badge);
      }
    });
    marks.replaceChildren(...items);
  }

  function setupPass() {
    const ch = passes[passIndex];
    const g: Glyph = together ? composeWord(ch) : glyph(ch);
    pts = g.strokes.map((d) => resample(flatten(d), SPACING));
    const width = Math.max(VB_MIN_W, g.width + 2 * VB_MARGIN);
    const x0 = g.width / 2 - width / 2;
    board.setAttribute('viewBox', `${x0} ${VB_TOP} ${width} ${VB_H}`);
    // The writing lines run right across the page, however wide it is.
    lines.replaceChildren(...[0, 50, 100, 150].map((y) => svg('line', { x1: x0 - 800, x2: x0 + width + 800, y1: y, y2: y, class: `line line-${y}` })));
    ghost.replaceChildren(...g.strokes.map((d) => svg('path', { d })));
    guide.replaceChildren(...g.strokes.map((d) => svg('path', { d })));
    neat.replaceChildren(...g.strokes.map(() => svg('polyline', { points: '' })));
    drawMarks();
    ink.replaceChildren();
    demoLayer.replaceChildren();
    board.classList.remove('done', 'hint', 'writing');
    tracer = new Tracer(pts, {
      tolerance: baseTolerance(lv.age, lv.challenge, mode),
      // At the challenge level a stroke of a letter written "by yourself" has to be made in one go.
      strict: levelRank(lv.challenge) >= 2 && mode === 'free',
    });
    hint = false;
    misses = 0;
    activeId = null;
    lastActivity = performance.now();
    drawProgress();
    drawChips();
    setHook();
  }

  /** On a small screen the line is thin under a finger: allow more room there. */
  function fitTolerance() {
    const scale = board.getScreenCTM()?.a ?? 3;
    const base = baseTolerance(lv.age, lv.challenge, mode);
    tracer.options.tolerance = Math.min(24, Math.max(base, MIN_PX / scale));
  }

  function drawProgress() {
    for (let s = 0; s < pts.length; s++) {
      const upto = s < tracer.stroke ? pts[s].length : s === tracer.stroke ? tracer.reached : 0;
      const line = neat.children[s] as SVGPolylineElement;
      if (line.dataset.n !== String(upto)) {
        line.dataset.n = String(upto);
        // A dot (or the very start of a line) is drawn as a tiny line so that it can be seen.
        const part = pts[s].slice(0, upto);
        line.setAttribute('points', part.length === 1 ? toPoints([part[0], { x: part[0].x + 0.1, y: part[0].y }]) : toPoints(part));
      }
      (guide.children[s] as SVGElement).classList.toggle('written', s < tracer.stroke);
      (guide.children[s] as SVGElement).classList.toggle('now', s === tracer.stroke);
    }
    for (const m of Array.from(marks.children) as SVGElement[]) m.classList.toggle('past', Number(m.dataset.s) < tracer.stroke);
    if (together) drawChips();
    const target = tracer.target;
    if (target) start.setAttribute('transform', `translate(${target.x.toFixed(1)} ${target.y.toFixed(1)})`);
    start.style.display = target ? '' : 'none';
  }

  // --- the bead that runs ahead to show the way ---
  let raf = 0;
  const animate = (now: number) => {
    if (disposed) return;
    raf = requestAnimationFrame(animate);
    const wanted = !busy && !finished && !tracer.done && activeId === null &&
      (mode === 'guided' || hint || (mode === 'dotted' && now - lastActivity > 3500));
    const s = wanted ? pts[tracer.stroke] : null;
    const from = s ? Math.min(tracer.reached, s.length - 1) : 0;
    const span = s ? Math.min(16, s.length - 1 - from) : 0;
    if (!s || span < 2) {
      bead.style.display = 'none';
      return;
    }
    const f = (now % 1500) / 1500;
    const pos = from + Math.min(1, f / 0.75) * span;
    const i = Math.min(s.length - 2, Math.floor(pos));
    const k = pos - i;
    bead.style.display = '';
    bead.setAttribute('cx', (s[i].x + (s[i + 1].x - s[i].x) * k).toFixed(1));
    bead.setAttribute('cy', (s[i].y + (s[i + 1].y - s[i].y) * k).toFixed(1));
    bead.style.opacity = f > 0.75 ? String(1 - (f - 0.75) / 0.25) : '1';
  };
  raf = requestAnimationFrame(animate);

  // --- showing how it is written ---
  let skipDemo: (() => void) | null = null;
  async function demo() {
    let skipped = false;
    skipDemo = () => { skipped = true; };
    board.classList.add('demo');
    setHook();
    const pen = svg('circle', { class: 'demo-pen', r: 6 });
    demoLayer.replaceChildren();
    for (const s of pts) {
      const line = svg('polyline', { points: '' });
      demoLayer.append(line, pen);
      const duration = Math.max(450, (s.length - 1) * SPACING * 9);
      const t0 = performance.now();
      await new Promise<void>((resolve) => {
        const frame = () => {
          if (disposed || skipped) return resolve();
          const f = Math.min(1, (performance.now() - t0) / duration);
          const n = Math.max(1, Math.round(f * (s.length - 1)) + 1);
          const part = s.slice(0, n);
          line.setAttribute('points', part.length === 1 ? toPoints([part[0], { x: part[0].x + 0.1, y: part[0].y }]) : toPoints(part));
          pen.setAttribute('cx', s[n - 1].x.toFixed(1));
          pen.setAttribute('cy', s[n - 1].y.toFixed(1));
          if (f >= 1) resolve();
          else setTimeout(frame, 16);
        };
        frame();
      });
      if (disposed || skipped) break;
      await wait(260);
    }
    if (!skipped && !disposed) await wait(550);
    demoLayer.replaceChildren();
    board.classList.remove('demo');
    skipDemo = null;
    lastActivity = performance.now();
  }

  // --- the pen (or a finger) ---
  let activeId: number | null = null;
  let activeType = '';
  let trail: SVGPolylineElement | null = null;
  let trailText = '';
  let downAt = { stroke: 0, reached: 0 };

  const toUnits = (e: { clientX: number; clientY: number }): Point => {
    const m = board.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: q.x, y: q.y };
  };

  const addToTrail = (q: Point) => {
    if (!trail) return;
    trailText += `${q.x.toFixed(1)},${q.y.toFixed(1)} `;
    trail.setAttribute('points', trailText);
  };

  /** After the pen has moved: sounds, the picture, and what comes next. */
  function afterMove(strokeBefore: number) {
    if (tracer.stroke !== strokeBefore && !tracer.done) sfx('stroke');
    board.classList.toggle('writing', tracer.following);
    drawProgress();
    if (together && !tracer.done) {
      const n = lettersDoneAt(tracer.stroke);
      if (n > sayLetters) {
        sayLetters = n;
        void say(w.afterPass(n - 1));
      }
    }
    if (tracer.done) void passDone();
  }

  function missed() {
    misses++;
    start.classList.remove('nudge');
    void start.getBoundingClientRect();
    start.classList.add('nudge');
    // Started in the wrong place: the dot pulses and the voice says where to begin.
    if (misses === 1 || misses === 3) void say(t('startAtDot'));
    // Still lost: show the dotted line and the bead, whatever the step.
    if (misses >= 3 && !hint) {
      hint = true;
      helped++;
      board.classList.add('hint');
    }
  }

  function onDown(e: PointerEvent) {
    e.preventDefault();
    if (busy) {
      skipDemo?.();
      return;
    }
    if (finished || tracer.done) return;
    if (activeId !== null) {
      // The pen wins from a hand resting on the glass.
      if (!(e.pointerType === 'pen' && activeType !== 'pen')) return;
      tracer.penUp();
    }
    activeId = e.pointerId;
    activeType = e.pointerType;
    try { board.setPointerCapture(e.pointerId); } catch { /* not all pointers can be captured */ }
    fitTolerance();
    lastActivity = performance.now();
    const q = toUnits(e);
    downAt = { stroke: tracer.stroke, reached: tracer.reached };
    const strokeBefore = tracer.stroke;
    trail = svg('polyline', { points: '' });
    trailText = '';
    ink.append(trail);
    addToTrail(q);
    addToTrail({ x: q.x + 0.1, y: q.y });
    tracer.penDown(q);
    afterMove(strokeBefore);
  }

  function onMove(e: PointerEvent) {
    if (e.pointerId !== activeId || busy) return;
    e.preventDefault();
    const strokeBefore = tracer.stroke;
    const many = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [];
    for (const ev of many.length ? many : [e]) {
      const q = toUnits(ev);
      tracer.penMove(q);
      addToTrail(q);
      if (tracer.done) break;
    }
    lastActivity = performance.now();
    afterMove(strokeBefore);
  }

  function onUp(e: PointerEvent) {
    if (e.pointerId !== activeId) return;
    activeId = null;
    trail = null;
    if (busy || finished) return;
    const noProgress = tracer.stroke === downAt.stroke && tracer.reached === downAt.reached;
    tracer.penUp();
    board.classList.remove('writing');
    drawProgress();
    if (noProgress && !tracer.done) missed();
    lastActivity = performance.now();
    setHook();
  }

  board.addEventListener('pointerdown', onDown);
  board.addEventListener('pointermove', onMove);
  board.addEventListener('pointerup', onUp);
  board.addEventListener('pointercancel', onUp);
  board.addEventListener('contextmenu', (e) => e.preventDefault());

  async function passDone() {
    if (busy) return;
    busy = true;
    activeId = null;
    trail = null;
    // A letter that had to be shown does not count as written from memory. (When most
    // letters have to be shown, the next word is one step easier: the letters are back, faintly.)
    accuracies.push(mode === 'memory' && hint && !together ? Math.min(tracer.accuracy, 0.3) : tracer.accuracy);
    board.classList.remove('writing', 'hint');
    board.classList.add('done');
    sfx('right');
    const last = passIndex === passes.length - 1;
    if (!together) chips.children[passIndex]?.classList.replace('now', 'done');
    if (!last) void say(w.afterPass(passIndex));
    setHook();
    await wait(last ? 800 : 1300);
    if (disposed) return;
    passIndex++;
    if (!last) {
      setupPass();
      if (mode === 'guided') await demo();
      busy = false;
      setHook();
      return;
    }
    await finish();
  }

  async function finish() {
    finished = true;
    drawChips();
    const accuracy = accuracies.reduce((a, b) => a + b, 0) / accuracies.length;
    // At the gentle level a wobbly line is judged kindly.
    let earned = traceStars(Math.min(1, accuracy + (lv.challenge === 'gentle' ? 0.12 : 0)));
    // From memory, three stars are for a word written without being shown a letter.
    if (mode === 'memory' && helped > 0) earned = helped * 3 > chars.length ? 1 : earned === 3 ? 2 : earned;
    const result = { firstTry: Math.round(accuracy * 10), total: 10 };
    const f: Finished = {
      game: w.game,
      item: w.storeItem,
      stars: earned,
      tier: Math.round(tier),
      nextTier: nextTier(tier, result, range, lv.challenge),
      total: chars.length,
      firstTry: accuracies.filter((a) => a >= 0.85).length,
      startedAt,
    };
    const saved = await storeRound(f);
    if (disposed) return;
    setHook();
    // First the letter (or the word) with its picture, then the stars.
    stage.replaceChildren(w.card('big', true));
    side.replaceChildren(w.card('', true));
    await Promise.race([say(w.ending), wait(2500 + 1000 * w.ending.length)]);
    await wait(350);
    if (disposed) return;
    stage.replaceChildren();
    showResults(stage, f, saved, { again: w.again, back, next: w.next }, w.card('big', true));
  }

  setupPass();
  void (async () => {
    if (mode === 'guided') {
      void say([...w.intro, t('watchFirst')], { after: true });
      await wait(500);
      await demo();
      if (disposed) return;
      busy = false;
      void say(w.traceSay, { after: true });
    } else {
      busy = false;
      void say(mode === 'dotted' ? [...w.intro, ...w.traceSay] : [...w.intro, ...w.freeSay], { after: true });
    }
    setHook();
  })();

  return {
    el,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      skipDemo?.();
      hook().trace = null;
    },
  };
}
