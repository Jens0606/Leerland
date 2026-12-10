// The chess pieces, drawn here in code as simple friendly shapes: two colours,
// round corners, no tiny details. Each piece is drawn in a square of 100 by 100.
import { BISHOP, KING, KNIGHT, PAWN, QUEEN, ROOK } from './engine';

export interface PieceColours {
  fill: string;
  stroke: string;
  /** the little lines and eyes drawn on a piece */
  detail: string;
}

export const WHITE_PIECE: PieceColours = { fill: '#fffaf0', stroke: '#3d2f5b', detail: '#3d2f5b' };
export const BLACK_PIECE: PieceColours = { fill: '#5b4a8a', stroke: '#251c3d', detail: '#f1ecff' };

const BASE = 'M22 90 Q22 84 28 84 H72 Q78 84 78 90 Z';

/** The parts of each kind of piece: [shape, 'body' | 'detail'] pairs of a path and what colour it takes. */
const SHAPES: Record<number, Array<[string, 'body' | 'detail' | 'line']>> = {
  [PAWN]: [
    ['M50 40 C38 50 36 66 30 84 H70 C64 66 62 50 50 40 Z', 'body'],
    [BASE, 'body'],
    ['M50 18 A13 13 0 1 1 49.99 18 Z', 'body'],
  ],
  [ROOK]: [
    ['M27 16 H39 V27 H44 V16 H56 V27 H61 V16 H73 V36 L67 43 V72 L75 80 V84 H25 V80 L33 72 V43 L27 36 Z', 'body'],
    [BASE, 'body'],
    ['M36 55 H64', 'line'],
  ],
  [KNIGHT]: [
    ['M30 84 C28 66 36 56 44 49 C37 50 30 52 25 47 C21 43 22 39 26 34 L38 18 L38 10 L46 16 C50 14 56 14 62 17 C76 26 78 50 74 66 C73 72 72 78 74 84 Z', 'body'],
    [BASE, 'body'],
    ['M44 29 A3.4 3.4 0 1 1 43.99 29 Z', 'detail'],
    ['M26 41 L31 42', 'line'],
  ],
  [BISHOP]: [
    ['M50 15 C66 27 70 45 58 60 C62 64 66 70 68 84 H32 C34 70 38 64 42 60 C30 45 34 27 50 15 Z', 'body'],
    [BASE, 'body'],
    ['M50 6 A6 6 0 1 1 49.99 6 Z', 'body'],
    ['M50 30 V46 M43 38 H57', 'line'],
  ],
  [QUEEN]: [
    ['M24 82 L16 34 L33 54 L40 24 L50 52 L60 24 L67 54 L84 34 L76 82 Z', 'body'],
    [BASE, 'body'],
    ['M16 30 A5 5 0 1 1 15.99 30 Z', 'body'],
    ['M40 20 A5 5 0 1 1 39.99 20 Z', 'body'],
    ['M60 20 A5 5 0 1 1 59.99 20 Z', 'body'],
    ['M84 30 A5 5 0 1 1 83.99 30 Z', 'body'],
    ['M34 70 H66', 'line'],
  ],
  [KING]: [
    ['M30 84 C24 66 28 52 40 46 H60 C72 52 76 66 70 84 Z', 'body'],
    [BASE, 'body'],
    ['M44 22 H56 V30 H64 V40 H56 V46 H44 V40 H36 V30 H44 Z', 'body'],
    ['M44 10 H56 V22 H44 Z', 'body'],
    ['M36 66 H64', 'line'],
  ],
};

/** The markup of a piece (the inside of an SVG drawn in a 100 by 100 square). Positive is white, negative black. */
export function pieceMarkup(piece: number): string {
  const type = Math.abs(piece);
  const c = piece > 0 ? WHITE_PIECE : BLACK_PIECE;
  const parts = SHAPES[type].map(([d, kind]) => {
    if (kind === 'line') return `<path d="${d}" fill="none" stroke="${c.detail}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
    if (kind === 'detail') return `<path d="${d}" fill="${c.detail}"/>`;
    return `<path d="${d}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="3.6" stroke-linejoin="round"/>`;
  });
  return parts.join('');
}

const NS = 'http://www.w3.org/2000/svg';

/** A piece on its own, as an SVG element of a given size (for the captured row, the picker and the cards). */
export function pieceSvg(piece: number, cls = ''): SVGSVGElement {
  const el = document.createElementNS(NS, 'svg');
  el.setAttribute('viewBox', '0 0 100 100');
  el.setAttribute('class', `chess-piece ${cls}`.trim());
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = pieceMarkup(piece);
  return el;
}

export const PIECE_NAME_KEY = {
  [PAWN]: 'chessPawn',
  [KNIGHT]: 'chessKnight',
  [BISHOP]: 'chessBishop',
  [ROOK]: 'chessRook',
  [QUEEN]: 'chessQueen',
  [KING]: 'chessKing',
} as const;
