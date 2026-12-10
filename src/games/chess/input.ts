// Turns touches on the board into moves for a position: choose a piece, see
// where it may go, then tap a square or drag the piece there. A move that
// promotes a pawn asks for the piece first.
import { button, h } from '../../ui/dom';
import { dialog } from '../../ui/common';
import { ui } from '../../i18n';
import { sfx } from '../../sfx';
import { ChessBoard, type Marks } from './board';
import { Position, moveFrom, moveTo, movePromo, QUEEN, ROOK, BISHOP, KNIGHT, PAWN, type Colour, type Move } from './engine';
import { pieceSvg } from './pieces';

export interface InputOptions {
  position: () => Position;
  /** the colour that may move now (0: nobody) */
  side: () => Colour | 0;
  /** a move was chosen */
  onMove: (m: Move) => void;
  /** only moves of this kind are offered (for the tutorial, where the board has pieces but no rules of check) */
  moves?: (pos: Position) => Move[];
  /** called when a wrong square is dropped on: for a gentle sign */
  onNothing?: () => void;
}

export class MoveInput {
  selected: number | undefined;
  targets: Array<{ sq: number; capture: boolean }> = [];
  readonly board: ChessBoard;

  constructor(private o: InputOptions, private extra: () => Marks = () => ({})) {
    this.board = new ChessBoard({
      canPick: (sq) => this.canPick(sq),
      tap: (sq) => this.tap(sq),
      dragStart: (sq) => this.select(sq),
      drop: (from, to) => {
        if (to >= 0 && to !== from && this.targets.some((x) => x.sq === to)) this.attempt(from, to);
        else this.refresh();
      },
    });
  }

  private moves(): Move[] {
    const pos = this.o.position();
    return this.o.moves ? this.o.moves(pos) : pos.legalMoves();
  }

  private canPick(sq: number): boolean {
    const side = this.o.side();
    const pos = this.o.position();
    return side !== 0 && pos.board[sq] * side > 0 && this.moves().some((m) => moveFrom(m) === sq);
  }

  select(sq: number): void {
    const pos = this.o.position();
    const list = this.moves().filter((m) => moveFrom(m) === sq);
    this.selected = sq;
    const seen = new Set<number>();
    this.targets = [];
    for (const m of list) {
      const to = moveTo(m);
      if (seen.has(to)) continue;
      seen.add(to);
      this.targets.push({ sq: to, capture: pos.board[to] !== 0 || (Math.abs(pos.board[sq]) === PAWN && (sq & 7) !== (to & 7)) });
    }
    this.refresh();
  }

  clear(): void {
    this.selected = undefined;
    this.targets = [];
    this.refresh();
  }

  marks(): Marks {
    const m: Marks = { ...this.extra() };
    if (this.selected !== undefined) {
      m.selected = this.selected;
      m.targets = this.targets;
    }
    return m;
  }

  refresh(): void {
    this.board.setMarks(this.marks());
  }

  private tap(sq: number): void {
    if (this.o.side() === 0) return;
    if (this.selected !== undefined && this.targets.some((x) => x.sq === sq)) {
      this.attempt(this.selected, sq);
      return;
    }
    if (this.canPick(sq)) {
      if (this.selected === sq) this.clear();
      else this.select(sq);
      sfx('tap');
    } else {
      this.clear();
      this.o.onNothing?.();
    }
  }

  private attempt(from: number, to: number): void {
    const options = this.moves().filter((m) => moveFrom(m) === from && moveTo(m) === to);
    if (options.length === 0) return;
    if (options.length === 1) {
      this.o.onMove(options[0]);
      return;
    }
    const side = this.o.side() || 1;
    const order = [QUEEN, ROOK, BISHOP, KNIGHT];
    const d = dialog('chess-promote', h('h2', {}, ui('chessPromote')), h('div', { class: 'chess-promote-row' }, ...order.map((p) => {
      const m = options.find((x) => movePromo(x) === p)!;
      const b = button('chess-promote-btn', () => {
        d.close();
        this.o.onMove(m);
      }, pieceSvg(side * p));
      b.dataset.promo = String(p);
      return b;
    })));
  }
}
