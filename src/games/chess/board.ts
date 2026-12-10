// The chessboard on the screen: squares, pieces, the marks (last move, check,
// where a piece may go), and the touching. A finger, a pen or a mouse can tap a
// piece and then a square, or drag a piece to a square. The board knows nothing
// about the rules: the screen that owns it tells it what to show and is told
// what was touched.
import { svg } from '../../ui/dom';
import { h } from '../../ui/dom';
import { fileOf, rankOf, sq0x88 } from './engine';
import { pieceMarkup } from './pieces';

export interface Marks {
  selected?: number;
  targets?: Array<{ sq: number; capture: boolean }>;
  last?: [number, number];
  /** the square of a king that is in check */
  check?: number;
  /** a move to show as a hint (an arrow from the first square to the second) */
  hint?: [number, number] | null;
  /** only the piece to move is shown, not where it goes */
  hintFrom?: number | null;
  /** a square marked as wrong (a gentle shake) */
  wrong?: number | null;
}

export interface BoardHandlers {
  /** may the piece on this square be picked up and dragged? */
  canPick(sq: number): boolean;
  /** a tap on a square */
  tap(sq: number): void;
  /** a piece has been picked up and dragged away (so it is chosen, and its moves are shown) */
  dragStart(sq: number): void;
  /** a dragged piece was let go over a square (-1: outside the board) */
  drop(from: number, to: number): void;
}

interface Drag {
  from: number;
  pid: number;
  x: number;
  y: number;
  moving: boolean;
  touch: boolean;
  piece: number;
}

const SQ = 10;
const LIGHT = '#f3ecd0';
const DARK = '#86b07a';

export class ChessBoard {
  readonly el: HTMLElement;
  private root: SVGSVGElement;
  private board = new Int8Array(128);
  private whiteBottom = true;
  private marks: Marks = {};
  private drag: Drag | null = null;
  private ghost: SVGGElement | null = null;
  private interactive = true;
  /** a move that is to slide on the next drawing */
  private slide: { from: number; to: number } | null = null;

  constructor(private handlers: BoardHandlers) {
    this.root = svg('svg', { viewBox: '0 0 80 80', class: 'chess-svg', role: 'img', 'aria-label': 'Chessboard' });
    this.el = h('div', { class: 'chess-board' }, this.root);
    this.root.addEventListener('pointerdown', (e) => this.down(e));
    this.root.addEventListener('pointermove', (e) => this.move(e));
    this.root.addEventListener('pointerup', (e) => this.up(e));
    this.root.addEventListener('pointercancel', () => this.cancel());
    this.root.addEventListener('contextmenu', (e) => e.preventDefault());
    this.render();
  }

  setInteractive(on: boolean): void {
    this.interactive = on;
    this.el.classList.toggle('locked', !on);
  }

  setPieces(board: Int8Array): void {
    this.board = board.slice();
    this.render();
  }

  /** Shows a position; a move that was just played can slide from where it started. */
  show(board: Int8Array, slide?: { from: number; to: number } | null): void {
    this.slide = slide ?? null;
    this.board = board.slice();
    this.render();
    this.slide = null;
  }

  setWhiteBottom(white: boolean): void {
    this.whiteBottom = white;
    this.render();
  }

  get whiteAtBottom(): boolean {
    return this.whiteBottom;
  }

  setMarks(m: Marks): void {
    this.marks = m;
    this.render();
  }

  // the position of a square on the drawing
  private xy(sq: number): [number, number] {
    const f = fileOf(sq);
    const r = rankOf(sq);
    return [(this.whiteBottom ? f : 7 - f) * SQ, (this.whiteBottom ? 7 - r : r) * SQ];
  }

  /** The square at a place on the screen, or -1. */
  private squareAt(clientX: number, clientY: number): number {
    const box = this.root.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * 8;
    const y = ((clientY - box.top) / box.height) * 8;
    if (x < 0 || y < 0 || x >= 8 || y >= 8) return -1;
    const col = Math.floor(x);
    const row = Math.floor(y);
    return sq0x88(this.whiteBottom ? col : 7 - col, this.whiteBottom ? 7 - row : row);
  }

  private point(clientX: number, clientY: number): [number, number] {
    const box = this.root.getBoundingClientRect();
    return [((clientX - box.left) / box.width) * 80, ((clientY - box.top) / box.height) * 80];
  }

  private down(e: PointerEvent): void {
    if (!this.interactive || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    const sq = this.squareAt(e.clientX, e.clientY);
    if (sq < 0) return;
    this.cancel();
    const piece = this.board[sq];
    if (piece && this.handlers.canPick(sq)) {
      this.drag = { from: sq, pid: e.pointerId, x: e.clientX, y: e.clientY, moving: false, touch: e.pointerType !== 'mouse', piece };
      try {
        this.root.setPointerCapture(e.pointerId);
      } catch {
        // (a pointer that is already gone)
      }
    } else {
      this.handlers.tap(sq);
    }
  }

  private move(e: PointerEvent): void {
    const d = this.drag;
    if (!d || e.pointerId !== d.pid) return;
    if (!d.moving) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
      d.moving = true;
      this.handlers.dragStart(d.from);
      // (drawing again made the piece; now it is lifted)
      this.lift(d);
    }
    this.place(e);
  }

  private lift(d: Drag): void {
    this.root.querySelector(`[data-sq="${d.from}"].cp`)?.classList.add('lifted');
    const g = svg('g', { class: 'cp ghost', 'pointer-events': 'none' });
    g.innerHTML = pieceMarkup(d.piece);
    this.root.append(g);
    this.ghost = g;
  }

  private place(e: PointerEvent): void {
    const d = this.drag;
    if (!d || !this.ghost) return;
    const [x, y] = this.point(e.clientX, e.clientY);
    // a finger covers the piece, so it is held a little above it
    const lift = d.touch ? 6 : 0;
    this.ghost.setAttribute('transform', `translate(${x - 6},${y - 6 - lift}) scale(.12)`);
  }

  private up(e: PointerEvent): void {
    const d = this.drag;
    if (!d || e.pointerId !== d.pid) return;
    const sq = this.squareAt(e.clientX, e.clientY);
    const moved = d.moving;
    this.drag = null;
    this.ghost?.remove();
    this.ghost = null;
    this.root.querySelector('.lifted')?.classList.remove('lifted');
    if (moved) this.handlers.drop(d.from, sq);
    else this.handlers.tap(d.from);
  }

  private cancel(): void {
    if (!this.drag) return;
    this.drag = null;
    this.ghost?.remove();
    this.ghost = null;
    this.root.querySelector('.lifted')?.classList.remove('lifted');
  }

  private render(): void {
    const root = this.root;
    root.replaceChildren();
    const m = this.marks;
    const coords: Node[] = [];
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const sq = sq0x88(file, rank);
        const [x, y] = this.xy(sq);
        const light = (file + rank) % 2 === 1;
        const rect = svg('rect', { x, y, width: SQ, height: SQ, fill: light ? LIGHT : DARK, 'data-sq': sq, class: 'sq' });
        root.append(rect);
        // the letters and numbers at the edge
        const bottomRow = this.whiteBottom ? rank === 0 : rank === 7;
        const leftCol = this.whiteBottom ? file === 0 : file === 7;
        if (bottomRow) coords.push(this.label(String.fromCharCode(97 + file), x + SQ - 1.2, y + SQ - 1, 'end', light));
        if (leftCol) coords.push(this.label(String(rank + 1), x + 1, y + 3.2, 'start', light));
      }
    }
    const mark = (sq: number, fill: string, cls: string) => {
      const [x, y] = this.xy(sq);
      root.append(svg('rect', { x, y, width: SQ, height: SQ, fill, class: cls, 'pointer-events': 'none' }));
    };
    if (m.last) {
      mark(m.last[0], 'rgba(255,214,64,.55)', 'mark last');
      mark(m.last[1], 'rgba(255,214,64,.7)', 'mark last');
    }
    if (m.selected !== undefined) mark(m.selected, 'rgba(255,238,90,.85)', 'mark selected');
    if (m.check !== undefined && m.check >= 0) {
      const [x, y] = this.xy(m.check);
      root.append(svg('circle', { cx: x + SQ / 2, cy: y + SQ / 2, r: 5.6, fill: 'rgba(255,92,92,.6)', class: 'mark check', 'pointer-events': 'none' }));
    }
    if (m.hintFrom !== undefined && m.hintFrom !== null) mark(m.hintFrom, 'rgba(120,170,255,.7)', 'mark hint');
    if (m.wrong !== undefined && m.wrong !== null) mark(m.wrong, 'rgba(255,140,120,.55)', 'mark wrong');
    root.append(...coords);
    // the pieces
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) continue;
      const pc = this.board[sq];
      if (!pc) continue;
      const [x, y] = this.xy(sq);
      const outer = svg('g', { transform: `translate(${x},${y}) scale(.1)`, 'data-sq': sq, 'data-piece': pc, class: 'cp', 'pointer-events': 'none' });
      outer.innerHTML = pieceMarkup(pc);
      if (this.slide && this.slide.to === sq && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const [fx, fy] = this.xy(this.slide.from);
        outer.setAttribute('transform', `translate(${fx},${fy}) scale(.1)`);
        requestAnimationFrame(() => requestAnimationFrame(() => outer.setAttribute('transform', `translate(${x},${y}) scale(.1)`)));
        outer.classList.add('sliding');
      }
      root.append(outer);
    }
    // where the selected piece may go
    for (const t of m.targets ?? []) {
      const [x, y] = this.xy(t.sq);
      if (t.capture) root.append(svg('circle', { cx: x + SQ / 2, cy: y + SQ / 2, r: 4.4, fill: 'none', stroke: 'rgba(40,30,70,.55)', 'stroke-width': 1.2, class: 'target capture', 'data-target': t.sq, 'pointer-events': 'none' }));
      else root.append(svg('circle', { cx: x + SQ / 2, cy: y + SQ / 2, r: 1.9, fill: 'rgba(40,30,70,.4)', class: 'target', 'data-target': t.sq, 'pointer-events': 'none' }));
    }
    if (m.hint) {
      const [x1, y1] = this.xy(m.hint[0]);
      const [x2, y2] = this.xy(m.hint[1]);
      mark(m.hint[0], 'rgba(120,170,255,.55)', 'mark hint');
      mark(m.hint[1], 'rgba(120,170,255,.75)', 'mark hint');
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const sx = x1 + SQ / 2 + ux * 2;
      const sy = y1 + SQ / 2 + uy * 2;
      const ex = x2 + SQ / 2 - ux * 3;
      const ey = y2 + SQ / 2 - uy * 3;
      root.append(
        svg('line', { x1: sx, y1: sy, x2: ex, y2: ey, stroke: 'rgba(40,90,220,.85)', 'stroke-width': 1.8, 'stroke-linecap': 'round', class: 'hint-arrow', 'pointer-events': 'none' }),
        svg('circle', { cx: ex, cy: ey, r: 2.2, fill: 'rgba(40,90,220,.85)', 'pointer-events': 'none' }),
      );
    }
  }

  private label(text: string, x: number, y: number, anchor: string, onLight: boolean): SVGTextElement {
    const t = svg('text', { x, y, 'font-size': 2.6, 'text-anchor': anchor, fill: onLight ? '#6d8f63' : '#eef3d4', 'font-weight': 700, 'pointer-events': 'none', class: 'coord' });
    t.textContent = text;
    return t;
  }
}
