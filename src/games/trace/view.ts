// The writing games: choose a letter (or a number), then write it with the
// pen or a finger. The capital comes first, then the small letter.
//
// Three steps of help:
//   guided – the letter is shown thick and pale with a dotted line inside it,
//            the app first shows how it is written, and a bead runs ahead
//   dotted – only the dotted line and the green start dot
//   free   – a very faint letter and the start dot: "write it yourself"
import { back, go, replace, state, type Screen } from '../../app';
import { getProgress, listProgress } from '../../db';
import { lang, t } from '../../i18n';
import { LETTERS, LETTER_INFO, letterSoundClip } from '../../content/letters';
import { word } from '../../content/words';
import { hook } from '../../hook';
import { nextTier, tierRange, type TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { button, h, icon, pic, stars, svg, wait } from '../../ui/dom';
import { playerChip, topBar } from '../../ui/common';
import { level, showResults, storeRound, type Finished } from '../common';
import { COUNTABLE } from '../count';
import { glyph } from './glyphs';
import { flatten, resample, type Point } from './path';
import { Tracer, traceStars } from './tracer';

export type WriteKind = 'letters' | 'digits';
export type Mode = 'guided' | 'dotted' | 'free';

export const DIGITS = '0123456789'.split('');
export const WRITE_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 3], '9-11': [2, 3] };
const MODES: Mode[] = ['guided', 'dotted', 'free'];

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
  const byChallenge = challenge === 'gentle' ? 15 : challenge === 'normal' ? 12 : 9.5;
  return (byChallenge + (age === '3-5' ? 2 : 0)) * (mode === 'free' ? 1.4 : 1);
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
  const mode = MODES[Math.round(tier) - 1];
  const chars = charsOf(kind, item);
  const startedAt = Date.now();
  const example = kind === 'letters' ? word(LETTER_INFO[lang()][item].word) : null;
  /** what the voice says for this letter or number */
  const sound = kind === 'letters' ? letterSoundClip(lang(), item) : item;
  const title = kind === 'letters' ? `${item.toUpperCase()}${item}` : item;
  const traceKey = kind === 'letters' ? 'traceLetter' : 'traceDigit';
  const writeKey = kind === 'letters' ? 'writeLetter' : 'writeDigit';

  let passIndex = 0;
  let tracer!: Tracer;
  let pts: Point[][] = [];
  /** true while the app is showing something and the child cannot write */
  let busy = true;
  let disposed = false;
  let finished = false;
  let hint = false;
  let misses = 0;
  let saidStart = false;
  let lastActivity = performance.now();
  const accuracies: number[] = [];

  // --- the page with its writing lines ---
  const lines = svg('g', { class: 'lines' });
  const ghost = svg('g', { class: 'ghost' });
  const guide = svg('g', { class: 'guide' });
  const neat = svg('g', { class: 'neat' });
  const ink = svg('g', { class: 'ink' });
  const demoLayer = svg('g', { class: 'demo-layer' });
  const bead = svg('circle', { class: 'bead', r: 4.5 });
  const start = svg('g', { class: 'start' }, svg('circle', { class: 'start-ring', r: 9 }), svg('circle', { class: 'start-dot', r: 6.5 }));
  const board = svg('svg', { class: 'board', preserveAspectRatio: 'xMidYMid meet' }, lines, ghost, guide, neat, ink, demoLayer, bead, start);
  board.dataset.mode = mode;

  const chips = h('div', { class: 'pass-chips' });
  const drawChips = () => {
    chips.replaceChildren(...chars.map((c, i) => h('span', { class: i < passIndex ? 'pass-chip done' : i === passIndex ? 'pass-chip now' : 'pass-chip' }, c)));
  };

  const sayIt = () => void say(example ? [sound, example[lang()]] : [item]);
  const exampleCard = (cls: string): HTMLElement => {
    if (example) return h('div', { class: `word-card ${cls}` }, pic(example.pic), h('span', { class: 'word-text' }, example[lang()]));
    const things = h('div', { class: 'digit-things' });
    const n = Number(item);
    for (let i = 0; i < n; i++) things.append(pic(word(COUNTABLE[n % COUNTABLE.length]).pic));
    return h('div', { class: `word-card digit ${cls}` }, h('span', { class: 'digit-big' }, item), things);
  };
  const side = button('side-card', sayIt, exampleCard(''));
  side.setAttribute('aria-label', title);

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
  const el = h('main', { class: `screen trace trace-${kind}` },
    topBar({ right: [showBtn, redoBtn] }),
    h('div', { class: 'trace-body' },
      h('aside', { class: 'trace-side' }, h('div', { class: 'trace-title' }, h('span', { class: 'trace-letters' }, title), speakBtn), side, chips),
      stage));

  const setHook = () => {
    hook().trace = finished && disposed ? null : {
      kind,
      item,
      ch: chars[Math.min(passIndex, chars.length - 1)],
      pass: passIndex,
      passes: chars.length,
      mode,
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

  function setupPass() {
    const ch = chars[passIndex];
    const g = glyph(ch);
    pts = strokePoints(ch);
    const width = Math.max(VB_MIN_W, g.width + 2 * VB_MARGIN);
    const x0 = g.width / 2 - width / 2;
    board.setAttribute('viewBox', `${x0} ${VB_TOP} ${width} ${VB_H}`);
    // The writing lines run right across the page, however wide it is.
    lines.replaceChildren(...[0, 50, 100, 150].map((y) => svg('line', { x1: x0 - 800, x2: x0 + width + 800, y1: y, y2: y, class: `line line-${y}` })));
    ghost.replaceChildren(...g.strokes.map((d) => svg('path', { d })));
    guide.replaceChildren(...g.strokes.map((d) => svg('path', { d })));
    neat.replaceChildren(...g.strokes.map(() => svg('polyline', { points: '' })));
    ink.replaceChildren();
    demoLayer.replaceChildren();
    board.classList.remove('done', 'hint', 'writing');
    tracer = new Tracer(pts, {
      tolerance: baseTolerance(lv.age, lv.challenge, mode),
      // At the challenge level a stroke of a letter written "by yourself" has to be made in one go.
      strict: lv.challenge === 'hard' && mode === 'free',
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
    if (tracer.done) void passDone();
  }

  function missed() {
    misses++;
    start.classList.remove('nudge');
    void start.getBoundingClientRect();
    start.classList.add('nudge');
    if (misses === 2 && !saidStart) {
      saidStart = true;
      void say(t('startAtDot'));
    }
    // Still lost: show the dotted line and the bead, whatever the step.
    if (misses >= 3 && !hint) {
      hint = true;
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
    accuracies.push(tracer.accuracy);
    board.classList.remove('writing', 'hint');
    board.classList.add('done');
    sfx('right');
    const last = passIndex === chars.length - 1;
    chips.children[passIndex]?.classList.replace('now', 'done');
    if (!last) void say(sound);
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
    const earned = traceStars(Math.min(1, accuracy + (lv.challenge === 'gentle' ? 0.12 : 0)));
    const result = { firstTry: Math.round(accuracy * 10), total: 10 };
    const f: Finished = {
      game: kind,
      item,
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
    // First the letter with its word and picture, then the stars.
    const card = exampleCard('big');
    stage.replaceChildren(card);
    await Promise.race([say(example ? [sound, sound, example[lang()]] : [item]), wait(5000)]);
    await wait(350);
    if (disposed) return;
    const next = items[items.indexOf(item) + 1];
    stage.replaceChildren();
    showResults(stage, f, saved, {
      again: () => go(`/game/${kind}/${item}`),
      back,
      next: next ? () => replace(`/game/${kind}/${next}`) : undefined,
    }, exampleCard('big'));
  }

  setupPass();
  void (async () => {
    if (mode === 'guided') {
      void say([sound, t('watchFirst')], { after: true });
      await wait(500);
      await demo();
      if (disposed) return;
      busy = false;
      void say([t(traceKey), t('startAtDot')], { after: true });
    } else {
      busy = false;
      void say(mode === 'dotted' ? [sound, t(traceKey), t('startAtDot')] : [sound, t(writeKey)], { after: true });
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
