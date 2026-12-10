// The writing page: ruled lines (or plain paper for the pen patterns), the
// model, the start dot with a moving arrow, and the child's own ink. Pen and
// finger both write; a hand resting on the glass while the pen is down is
// ignored. Each stroke the child writes is judged against its model stroke
// (see score.ts) as soon as it is finished.
import './cursive.css';
import { h, icon, button, svg } from '../../ui/dom';
import { hook as testHook } from '../../hook';
import { sfx } from '../../sfx';
import { evenly, length, type Pt } from './curve';
import { SLANT, type Written } from './glyphs';
import { PalmGuard } from './input';
import { scoreStroke, starsFor, type Hint, type StrokeScore } from './score';
import type { AnswerCtl, CustomView } from '../quiz';

/** The height of one four-line row of the page, and the room above its top line. */
export const ROW_H = 176;
export const ROW_TOP = 14;

export type BoardMode = 'trace' | 'copy' | 'memory';

export interface BoardLine {
  /** the strokes of this line of writing, in the units of one row (the top line at y = 0) */
  strokes: Written[];
}

export interface BoardOptions {
  lines: BoardLine[];
  /** page width in units */
  width: number;
  mode: BoardMode;
  /** four-line ruled rows (true) or plain paper at the given height */
  ruled: boolean;
  height?: number;
  /** how strong the pale guide under the pen is (0 = none) */
  guide: number;
  startDot: boolean;
  arrow: boolean;
  /** the number beside the start dot of each stroke (letters with more than one stroke) */
  numbers: boolean;
  tol: number;
  startTol?: number;
  /** a button that shows the model again (the memory tiers) */
  peek: boolean;
  /** a class for the page, for the styles */
  cls?: string;
  /** called as soon as every stroke is written, with the stars for it */
  onDone?: (stars: 1 | 2 | 3, scores: number[]) => void;
}

interface Target {
  /** the model stroke, in page units of the row it is written in */
  stroke: Written;
  line: number;
  /** the number among the strokes of its line */
  n: number;
  done: boolean;
  score: number;
}

const ARROW_MS = 2600;
const IDLE_MS = 2300;

export interface BoardView extends CustomView {
  /** for the tests: what the page looks like and where to write */
  info(): Record<string, unknown>;
}

export function mountBoard(host: HTMLElement, ctl: AnswerCtl, o: BoardOptions): BoardView {
  const copy = o.mode === 'copy';
  const rowsPerLine = copy ? 2 : 1;
  const rows = o.lines.length * rowsPerLine;
  const W = o.width;
  const H = o.ruled ? ROW_TOP + (rows - 1) * ROW_H + 164 : (o.height ?? 220);
  /** the top of the row the child writes a line in, and of the row where the model of a line stands */
  const writeY = (line: number) => (o.ruled ? ROW_TOP + (line * rowsPerLine + (copy ? 1 : 0)) * ROW_H : 0);
  const modelY = (line: number) => (o.ruled ? ROW_TOP + line * rowsPerLine * ROW_H : 0);

  // the strokes to write, line after line, the joined line first and its dots and bars after it
  const targets: Target[] = [];
  o.lines.forEach((l, li) => {
    l.strokes.forEach((s, n) => {
      const y = writeY(li);
      targets.push({ stroke: { kind: s.kind, pts: s.pts.map((p) => ({ x: p.x, y: p.y + y })) }, line: li, n, done: false, score: 0 });
    });
  });
  const modelOf = (t: Target): Pt[] => t.stroke.pts.map((p) => ({ x: p.x, y: p.y + modelY(t.line) - writeY(t.line) }));

  const board = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: `board wb-board ${o.cls ?? ''}`.trim(), preserveAspectRatio: 'xMidYMid meet' });
  board.dataset.mode = o.mode;
  const paper = svg('g', { class: 'wb-paper' });
  const model = svg('g', { class: 'wb-model' });
  const guide = svg('g', { class: 'wb-guide' });
  const ink = svg('g', { class: 'wb-ink' });
  const cue = svg('g', { class: 'wb-cue' });
  board.append(paper, model, guide, ink, cue);

  // ----- the paper -----
  if (o.ruled) {
    for (let r = 0; r < rows; r++) {
      const y0 = ROW_TOP + r * ROW_H;
      const isModel = copy && r % 2 === 0;
      const g = svg('g', { class: `wb-row ${isModel ? 'model-row' : 'write-row'}` });
      // the three zones: tall letters, the body of small letters, tails
      g.append(svg('rect', { class: 'zone zone-up', x: 0, y: y0, width: W, height: 50 }));
      g.append(svg('rect', { class: 'zone zone-mid', x: 0, y: y0 + 50, width: W, height: 50 }));
      g.append(svg('rect', { class: 'zone zone-down', x: 0, y: y0 + 100, width: W, height: 50 }));
      if (!isModel) {
        // slanted guide lines, as far apart as a small letter is wide
        for (let x = -150 * SLANT; x < W; x += 60) {
          g.append(svg('line', { class: 'slant', x1: x + 150 * SLANT, y1: y0, x2: x, y2: y0 + 150 }));
        }
      }
      for (const dy of [0, 50, 100, 150]) g.append(svg('line', { class: `rule rule-${dy}`, x1: 4, x2: W - 4, y1: y0 + dy, y2: y0 + dy }));
      paper.append(g);
    }
  } else {
    paper.append(svg('rect', { class: 'wb-plain', x: 0, y: 0, width: W, height: H }));
  }

  const line = (pts: Pt[], cls: string): SVGPolylineElement => svg('polyline', { class: cls, points: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') });

  // the model above the page (copy), and the faint guide to trace
  const guideEls: SVGPolylineElement[] = [];
  targets.forEach((t) => {
    if (copy) {
      const el = t.stroke.kind === 'dot' ? dotEl(modelOf(t)[0], 'wb-model-dot') : line(modelOf(t), 'wb-model-line');
      model.append(el);
    }
    if (o.mode === 'trace' && o.guide > 0) {
      const el = t.stroke.kind === 'dot' ? dotEl(t.stroke.pts[0], 'wb-guide-dot') : line(t.stroke.pts, 'wb-guide-line');
      el.style.opacity = String(o.guide);
      guide.append(el);
      guideEls.push(el as SVGPolylineElement);
    }
  });
  function dotEl(p: Pt, cls: string): SVGPolylineElement {
    return svg('circle', { class: cls, cx: p.x, cy: p.y, r: 6 }) as unknown as SVGPolylineElement;
  }

  // ----- the cue: the start dot and the arrow that shows the way -----
  const startMarks: SVGGElement[] = [];
  const marker = (t: Target, i: number): SVGGElement => {
    const g = svg('g', { class: 'wb-start' });
    g.append(svg('circle', { class: 'wb-start-ring', cx: 0, cy: 0, r: 11 }), svg('circle', { class: 'wb-start-dot', cx: 0, cy: 0, r: 6.5 }));
    if (o.numbers) {
      const txt = svg('text', { class: 'wb-start-num', x: 0, y: 3.6, 'text-anchor': 'middle' });
      txt.textContent = String(i + 1);
      g.append(txt);
    }
    g.setAttribute('transform', `translate(${t.stroke.pts[0].x.toFixed(1)} ${t.stroke.pts[0].y.toFixed(1)})`);
    return g;
  };
  const arrow = svg('polygon', { class: 'wb-arrow', points: '-9,-8 10,0 -9,8 -4,0' });
  cue.append(arrow);

  // ----- state -----
  const guard = new PalmGuard();
  let expected = 0;
  let pieces: Pt[][] = [];
  let current: { id: number; type: string; pts: Pt[]; el: SVGPolylineElement } | null = null;
  let attemptEls: SVGPolylineElement[] = [];
  let revealed = false;
  let finished = false;
  let previewing = false;
  let idle = 0;
  let disposed = false;
  let raf = 0;
  let spare = 0;
  const showCue = () => o.startDot || o.mode === 'trace';
  const scores: number[] = [];
  let lastResult: StrokeScore | null = null;
  let hintUntil = 0;

  /** the strokes that may be written now: the next joined line, or any of the dots and bars of the line that are left */
  const candidates = (): number[] => {
    if (expected >= targets.length) return [];
    const first = targets[expected];
    if (first.stroke.kind === 'main') return [expected];
    const out: number[] = [];
    for (let i = expected; i < targets.length && targets[i].line === first.line && targets[i].stroke.kind !== 'main'; i++) if (!targets[i].done) out.push(i);
    return out;
  };
  const nextOpen = () => {
    while (expected < targets.length && targets[expected].done) expected++;
  };

  function drawCue(): void {
    for (const m of startMarks) m.remove();
    startMarks.length = 0;
    nextOpen();
    if (finished || revealed || previewing) {
      arrow.setAttribute('display', 'none');
      return;
    }
    const open = candidates();
    if (showCue()) {
      for (const i of open) {
        const m = marker(targets[i], targets[i].n);
        cue.insertBefore(m, arrow);
        startMarks.push(m);
      }
    }
    arrow.setAttribute('display', o.arrow && open.length ? '' : 'none');
  }

  /** the moving arrow: along the stroke that is to be written, again and again, until the pen touches down */
  const paths = (): Array<{ pts: Pt[]; cum: number[]; total: number }> =>
    candidates().map((i) => {
      const pts = evenly(targets[i].stroke.pts, 4);
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y));
      return { pts, cum, total: cum[cum.length - 1] };
    });
  let pathCache: ReturnType<typeof paths> = [];
  let pathFor = -1;
  function frame(now: number): void {
    raf = requestAnimationFrame(frame);
    if (disposed || !host.isConnected) return;
    if (current || finished || revealed || previewing || !o.arrow) return;
    nextOpen();
    if (pathFor !== expected || !pathCache.length) {
      pathCache = paths();
      pathFor = expected;
    }
    const p = pathCache[Math.floor(now / ARROW_MS) % pathCache.length];
    if (!p || p.total < 4) return;
    const k = ((now % ARROW_MS) / ARROW_MS) * 1.12;
    // the arrow rests a moment at the end
    const dist = Math.min(1, k) * p.total;
    let i = 1;
    while (i < p.cum.length - 1 && p.cum[i] < dist) i++;
    const a = p.pts[i - 1];
    const b = p.pts[i];
    const t = (dist - p.cum[i - 1]) / ((p.cum[i] - p.cum[i - 1]) || 1);
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    arrow.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(0)})`);
    arrow.style.opacity = k > 1 ? String(Math.max(0, 1 - (k - 1) * 8)) : '1';
  }

  // ----- reading the pen and the finger -----
  const toBoard = (e: PointerEvent): Pt => {
    const r = board.getBoundingClientRect();
    const scale = Math.min(r.width / W, r.height / H);
    const ox = r.left + (r.width - W * scale) / 2;
    const oy = r.top + (r.height - H * scale) / 2;
    return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  };
  const locked = () => ctl.locked || revealed || finished || previewing || disposed;

  function dropAttempt(): void {
    clearTimeout(idle);
    for (const el of attemptEls) el.remove();
    attemptEls = [];
    pieces = [];
    if (current) {
      current.el.remove();
      current = null;
    }
  }

  board.addEventListener('pointerdown', (e) => {
    guard.note(e, 'down', e.timeStamp || performance.now());
    if (locked()) return;
    if (!guard.allows(e, e.timeStamp || performance.now())) return;
    if (current) {
      // the pen wins from a hand resting on the glass
      if (!(e.pointerType === 'pen' && current.type !== 'pen')) return;
      current.el.remove();
      current = null;
    }
    e.preventDefault();
    clearTimeout(idle);
    const p = toBoard(e);
    const el = svg('polyline', { class: 'wb-piece', points: `${p.x.toFixed(1)},${p.y.toFixed(1)}` });
    ink.append(el);
    current = { id: e.pointerId, type: e.pointerType, pts: [p], el };
    arrow.setAttribute('display', 'none');
    try { board.setPointerCapture(e.pointerId); } catch { /* not every pointer can be held on to */ }
  });
  board.addEventListener('pointermove', (e) => {
    guard.note(e, 'move', e.timeStamp || performance.now());
    if (!current || e.pointerId !== current.id) return;
    const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [];
    for (const ev of events.length ? events : [e]) {
      const p = toBoard(ev);
      const last = current.pts[current.pts.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) < 0.7) continue;
      current.pts.push(p);
    }
    current.el.setAttribute('points', current.pts.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '));
  });
  const lift = (e: PointerEvent, cancelled: boolean) => {
    guard.note(e, 'up', e.timeStamp || performance.now());
    if (!current || e.pointerId !== current.id) return;
    const piece = current;
    current = null;
    if (cancelled) {
      piece.el.remove();
      drawCue();
      return;
    }
    // a touch without a movement is a dot
    if (piece.pts.length === 1) piece.pts.push({ x: piece.pts[0].x + 0.3, y: piece.pts[0].y });
    pieces.push(piece.pts);
    attemptEls.push(piece.el);
    afterPiece();
  };
  board.addEventListener('pointerup', (e) => lift(e, false));
  board.addEventListener('pointercancel', (e) => lift(e, true));
  board.addEventListener('pointerleave', (e) => guard.note(e, 'move', e.timeStamp || performance.now()));
  board.addEventListener('contextmenu', (e) => e.preventDefault());

  const inkLength = () => pieces.reduce((n, p) => n + length(p), 0);

  /** after the pen was lifted: judge the stroke if it is finished, or wait for the rest of it */
  function afterPiece(): void {
    const open = candidates();
    if (!open.length) return;
    const lastPoint = pieces[pieces.length - 1][pieces[pieces.length - 1].length - 1];
    const total = inkLength();
    for (const i of open) {
      const t = targets[i];
      const len = length(t.stroke.pts);
      if (t.stroke.kind === 'dot') {
        judge();
        return;
      }
      const end = t.stroke.pts[t.stroke.pts.length - 1];
      if (Math.hypot(lastPoint.x - end.x, lastPoint.y - end.y) <= Math.max(o.tol * 2, 20) && total >= len * 0.6) {
        judge();
        return;
      }
    }
    // the child may have finished without reaching the very end: judge after a pause
    const need = Math.min(...open.map((i) => length(targets[i].stroke.pts)));
    if (total >= need * 0.5) idle = window.setTimeout(judge, IDLE_MS);
  }

  /** the dot or bar the ink was meant for: the one whose start is nearest */
  function pickTarget(): number {
    const open = candidates();
    if (open.length <= 1) return open[0] ?? -1;
    const first = pieces[0]?.[0];
    if (!first) return open[0];
    let best = open[0];
    let bd = Infinity;
    for (const i of open) {
      const s = targets[i].stroke.pts[0];
      const d = Math.hypot(first.x - s.x, first.y - s.y);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }

  function judge(): void {
    clearTimeout(idle);
    if (locked() || !pieces.length) return;
    const i = pickTarget();
    if (i < 0) return;
    const t = targets[i];
    const res = scoreStroke(t.stroke.pts, pieces, { tol: o.tol, startTol: o.startTol });
    lastResult = res;
    setHook();
    if (res.pass) {
      t.done = true;
      t.score = res.score;
      scores.push(res.score);
      for (const el of attemptEls) el.classList.add('done');
      attemptEls = [];
      pieces = [];
      // the stroke that is written stays, drawn clean over the guide
      guideEls[i]?.classList.add('done');
      sfx('tap');
      nextOpen();
      if (targets.every((x) => x.done)) {
        finished = true;
        board.classList.add('right');
        drawCue();
        const stars = starsFor(scores);
        showStars(stars);
        o.onDone?.(stars, scores.slice());
        setHook();
        return;
      }
      drawCue();
      return;
    }
    // not this time: the line fades, a hint shows the start or the way, and the page is ready for another go
    for (const el of attemptEls) el.classList.add('miss');
    const gone = attemptEls;
    attemptEls = [];
    pieces = [];
    window.setTimeout(() => gone.forEach((el) => el.remove()), 900);
    showHint(res.hint, i);
    sfx('tap');
    ctl.wrong();
  }

  function showHint(hint: Hint | null, i: number): void {
    hintUntil = performance.now() + 1500;
    const m = startMarks.find((_, k) => candidates()[k] === i) ?? startMarks[0];
    if (hint === 'start' && m) {
      m.classList.remove('pulse');
      void (m as unknown as HTMLElement).getBoundingClientRect?.();
      m.classList.add('pulse');
    }
    if (hint === 'direction' || hint === 'shape' || hint === 'short') {
      pathFor = -1;
      arrow.setAttribute('display', o.arrow ? '' : 'none');
    }
    // a gentle replay of the way, even where the arrow is not shown: the model is drawn once more
    replay(i, 1100);
  }

  /** draws a stroke of the model by itself, slowly, as a pen would */
  function replay(i: number, ms: number): void {
    const t = targets[i];
    if (!t || t.stroke.kind === 'dot') return;
    const pts = t.stroke.pts;
    const el = svg('polyline', { class: 'wb-replay', points: '' });
    cue.insertBefore(el, cue.firstChild);
    const began = performance.now();
    const step = (now: number) => {
      if (disposed || !el.isConnected) return;
      const k = Math.min(1, (now - began) / ms);
      const n = Math.max(2, Math.round(pts.length * k));
      el.setAttribute('points', pts.slice(0, n).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
      if (k < 1) requestAnimationFrame(step);
      else window.setTimeout(() => el.remove(), 500);
    };
    requestAnimationFrame(step);
  }

  /** memory tiers: the whole model is shown, then taken away */
  function preview(ms: number): Promise<void> {
    previewing = true;
    board.classList.add('previewing');
    setHook();
    drawCue();
    const els: SVGElement[] = [];
    const total = targets.reduce((n, t) => n + Math.max(1, length(t.stroke.pts)), 0);
    return new Promise((resolve) => {
      const began = performance.now();
      let shown = 0;
      const mine = targets.map((t) => {
        const el = t.stroke.kind === 'dot' ? dotEl(t.stroke.pts[0], 'wb-model-dot') : svg('polyline', { class: 'wb-model-line', points: '' });
        guide.append(el);
        els.push(el);
        return el;
      });
      const step = (now: number) => {
        if (disposed) return resolve();
        const k = Math.min(1, (now - began) / ms);
        let covered = k * total;
        targets.forEach((t, idx) => {
          const len = Math.max(1, length(t.stroke.pts));
          if (t.stroke.kind === 'dot') {
            mine[idx].style.opacity = covered > 0 ? '1' : '0';
            covered -= len;
            return;
          }
          const part = Math.max(0, Math.min(1, covered / len));
          const n = Math.max(2, Math.round(t.stroke.pts.length * part));
          if (part > 0) mine[idx].setAttribute('points', t.stroke.pts.slice(0, n).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
          covered -= len;
        });
        shown = k;
        if (shown < 1) requestAnimationFrame(step);
        else
          window.setTimeout(() => {
            els.forEach((el) => el.remove());
            previewing = false;
            board.classList.remove('previewing');
            drawCue();
            setHook();
            resolve();
          }, 900);
      };
      requestAnimationFrame(step);
    });
  }

  function showStars(n: number): void {
    const bar = h('div', { class: 'wb-stars', 'data-stars': n, 'aria-hidden': 'true' }, ...[1, 2, 3].map((k) => h('span', { class: k <= n ? 'star on' : 'star' }, '★')));
    stage.append(bar);
  }

  // ----- the page and its buttons -----
  const stage = h('div', { class: `wb-stage ${o.ruled ? 'ruled' : 'plain'}` }, board);
  stage.style.setProperty('--ar', String(W / H));
  stage.style.setProperty('--rows', String(rows));
  const erase = button('round', () => {
    if (locked()) return;
    dropAttempt();
    drawCue();
  }, icon('erase'));
  erase.setAttribute('aria-label', 'Erase');
  erase.dataset.action = 'wb-erase';
  const done = button('primary wb-done', () => judge(), icon('check'));
  done.setAttribute('aria-label', 'Done');
  done.dataset.action = 'wb-done';
  const buttons = h('div', { class: 'wb-buttons' }, erase, done);
  let eye: HTMLButtonElement | null = null;
  if (o.peek) {
    eye = button('round wb-eye', () => {
      if (locked()) return;
      // looking again is allowed, and costs a little of the pay
      ctl.discount(0.7);
      dropAttempt();
      void preview(1800);
      setHook();
    }, icon('eye'));
    eye.setAttribute('aria-label', 'Look again');
    eye.dataset.action = 'wb-eye';
    buttons.prepend(eye);
  }
  host.append(h('div', { class: `wb-wrap wb-${o.mode}` }, stage, buttons));

  // ----- for the automatic tests -----
  const info = (): Record<string, unknown> => ({
    width: W,
    height: H,
    mode: o.mode,
    rows,
    expected,
    total: targets.length,
    kinds: targets.map((t) => t.stroke.kind),
    done: targets.filter((t) => t.done).length,
    finished,
    revealed,
    previewing,
    last: lastResult && { score: lastResult.score, pass: lastResult.pass, start: lastResult.start, direction: lastResult.direction, hint: lastResult.hint },
    /** the strokes as they are to be written, in page units */
    strokes: targets.map((t) => t.stroke.pts.map((p) => ({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }))),
  });
  const setHook = () => {
    (testHook() as Record<string, unknown>).write = info();
  };
  setHook();

  drawCue();
  raf = requestAnimationFrame(frame);
  // (the page cleans up after itself when its screen goes away)
  const watch = new MutationObserver(() => {
    if (!board.isConnected) {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      watch.disconnect();
    }
  });
  queueMicrotask(() => {
    if (host.parentElement) watch.observe(document.body, { childList: true, subtree: true });
  });
  void spare;
  void hintUntil;

  if (o.mode === 'memory') void preview(Math.min(4200, 1100 + targets.reduce((n, t) => n + length(t.stroke.pts), 0) * 4));

  return {
    info,
    reveal() {
      // the model is shown, to be copied: written once more in green, with the way it goes
      revealed = true;
      dropAttempt();
      board.classList.add('revealed');
      targets.forEach((t, i) => {
        if (t.done) return;
        const el = t.stroke.kind === 'dot' ? dotEl(t.stroke.pts[0], 'wb-reveal-dot') : line(t.stroke.pts, 'wb-reveal-line');
        guide.append(el);
        void i;
      });
      for (const m of startMarks) m.remove();
      startMarks.length = 0;
      const first = targets.findIndex((t) => !t.done);
      if (first >= 0) {
        const m = marker(targets[first], targets[first].n);
        cue.insertBefore(m, arrow);
        startMarks.push(m);
        replay(first, 1600);
      }
      arrow.setAttribute('display', 'none');
      erase.disabled = true;
      done.disabled = true;
      if (eye) eye.disabled = true;
      setHook();
    },
  };
}
