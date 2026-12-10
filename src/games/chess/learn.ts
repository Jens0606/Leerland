// "How do the pieces move?": one card for each piece, with a little board where the
// child can try the piece, and a last card about the goal of the game.
import { t, ui, type SayKey } from '../../i18n';
import { speaker } from '../../ui/common';
import { button, h, icon } from '../../ui/dom';
import { hook as testHook } from '../../hook';
import { BISHOP, KING, KNIGHT, PAWN, Position, QUEEN, ROOK, moveFrom, moveTo, type Move } from './engine';
import { MoveInput } from './input';
import { pieceSvg } from './pieces';
import type { Shell, View } from './shell';

interface Card {
  type: number;
  name: SayKey;
  how: SayKey;
  /** the board with the piece (white moves) */
  fen: string;
  extra?: 'pawn';
}

const CARDS: Card[] = [
  { type: PAWN, name: 'chessPawn', how: 'chessHowPawn', fen: '8/8/8/8/8/3p1p2/4P3/8 w - - 0 1', extra: 'pawn' },
  { type: ROOK, name: 'chessRook', how: 'chessHowRook', fen: '8/3p4/8/8/3R2P1/8/8/8 w - - 0 1' },
  { type: BISHOP, name: 'chessBishop', how: 'chessHowBishop', fen: '8/8/5p2/8/3B4/8/1P6/8 w - - 0 1' },
  { type: KNIGHT, name: 'chessKnight', how: 'chessHowKnight', fen: '8/8/4p3/8/3N4/8/8/8 w - - 0 1' },
  { type: QUEEN, name: 'chessQueen', how: 'chessHowQueen', fen: '8/8/5p2/8/3Q4/8/8/8 w - - 0 1' },
  { type: KING, name: 'chessKing', how: 'chessHowKing', fen: '8/8/8/8/4K3/8/8/8 w - - 0 1' },
];

/** The goal card shows a position that is checkmate. */
const MATE_FEN = 'R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1';

export function learnView(shell: Shell): View {
  let index = 0;
  const host = h('div', { class: 'chess-learn' });
  const dots = h('div', { class: 'progress-dots' });
  const total = CARDS.length + 1;

  function go(i: number): void {
    index = Math.max(0, Math.min(total - 1, i));
    draw();
  }

  function draw(): void {
    host.replaceChildren();
    dots.replaceChildren(...Array.from({ length: total }, (_, i) => h('span', { class: i === index ? 'dot now' : i < index ? 'dot done' : 'dot' })));
    const prev = button('round big', () => go(index - 1), icon('back'));
    prev.setAttribute('aria-label', ui('chessCardOf', { n: index, total }));
    prev.disabled = index === 0;
    const next = button('round big primary', () => (index === total - 1 ? shell.menu() : go(index + 1)), icon(index === total - 1 ? 'check' : 'next'));
    next.dataset.action = 'next';
    next.setAttribute('aria-label', ui('chessCardOf', { n: index + 2, total }));
    const nav = h('div', { class: 'chess-learn-nav' }, prev, h('span', { class: 'chess-card-of' }, ui('chessCardOf', { n: index + 1, total })), next);
    if (index < CARDS.length) {
      const card = CARDS[index];
      let pos = Position.fromFen(card.fen);
      const input: MoveInput = new MoveInput({
        position: () => pos,
        side: () => 1,
        // (the tutorial board has no kings, so every move of the piece is allowed)
        onMove: (m: Move) => {
          pos = movedPosition(pos, m);
          input.clear();
          input.board.show(pos.board, { from: moveFrom(m), to: moveTo(m) });
        },
      });
      input.board.show(pos.board);
      const again = button('chess-tool', () => {
        pos = Position.fromFen(card.fen);
        input.clear();
        input.board.show(pos.board);
      }, icon('again'), h('span', {}, ui('chessLearnAgain')));
      host.append(
        h('div', { class: 'chess-learn-head' }, h('span', { class: 'chess-learn-piece' }, pieceSvg(card.type)), h('div', { class: 'chess-learn-text' }, h('h2', {}, t(card.name)), h('p', {}, t(card.how)), card.extra ? h('p', { class: 'chess-extra' }, ui('chessPawnExtra')) : null), speaker(() => [t(card.name), t(card.how)])),
        h('div', { class: 'chess-board-wrap learn' }, input.board.el),
        h('p', { class: 'chess-note' }, ui('chessLearnTap')),
        again,
        nav,
      );
      testHook().chess = { view: 'learn', card: index, piece: card.type };
    } else {
      const pos = Position.fromFen(MATE_FEN);
      const input = new MoveInput({ position: () => pos, side: () => 0, onMove: () => undefined }, () => ({ check: pos.kings[1] }));
      input.board.show(pos.board);
      input.refresh();
      host.append(
        h('div', { class: 'chess-learn-head' }, h('span', { class: 'chess-learn-piece' }, pieceSvg(KING)), h('div', { class: 'chess-learn-text' }, h('h2', {}, ui('chessGoalCard')), h('p', {}, ui('chessGoalCardText')))),
        h('div', { class: 'chess-board-wrap learn' }, input.board.el),
        h('p', { class: 'chess-note' }, ui('chessMate')),
        nav,
      );
      testHook().chess = { view: 'learn', card: index, piece: 0 };
    }
  }

  draw();
  return { title: t('chessModeLearn'), el: h('div', { class: 'chess-scroll' }, dots, host), back: () => shell.menu(), dispose: () => {
      testHook().chess = null;
    } };
}

/** The position after a move of the demonstration piece, with white to move again (there is only one side to play). */
function movedPosition(pos: Position, m: Move): Position {
  const next = pos.clone();
  next.make(m);
  const fen = next.fen().split(' ');
  fen[1] = 'w';
  fen[3] = '-';
  fen[4] = '0';
  return Position.fromFen(fen.join(' '));
}
