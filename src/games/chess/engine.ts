// A small chess engine of our own: the board, every legal move (castling, en
// passant, promotion), check, checkmate, stalemate and the draws, FEN, and the
// short move text (SAN) shown to the child. No dependencies, no network.
//
// The board is a 0x88 array: square = rank * 16 + file, a1 = 0, h1 = 7, a8 = 112.
// A piece is a small number: +1..+6 for white pawn, knight, bishop, rook, queen,
// king and -1..-6 for black.

export const WHITE = 1;
export const BLACK = -1;
export type Colour = 1 | -1;
export const PAWN = 1;
export const KNIGHT = 2;
export const BISHOP = 3;
export const ROOK = 4;
export const QUEEN = 5;
export const KING = 6;
export type PieceType = 1 | 2 | 3 | 4 | 5 | 6;

/** A move packed in a number: from | to << 7 | promotion << 14 | flags << 17. */
export type Move = number;
export const F_CAPTURE = 1;
export const F_EP = 2;
export const F_CASTLE = 4;
export const F_DOUBLE = 8;

export const moveFrom = (m: Move): number => m & 127;
export const moveTo = (m: Move): number => (m >> 7) & 127;
export const movePromo = (m: Move): number => (m >> 14) & 7;
export const moveFlags = (m: Move): number => (m >> 17) & 15;
const mk = (from: number, to: number, promo = 0, flags = 0): Move => from | (to << 7) | (promo << 14) | (flags << 17);

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const CASTLE_WK = 1;
const CASTLE_WQ = 2;
const CASTLE_BK = 4;
const CASTLE_BQ = 8;

const KNIGHT_STEPS = [33, 31, 18, 14, -33, -31, -18, -14];
const BISHOP_STEPS = [17, 15, -17, -15];
const ROOK_STEPS = [16, -16, 1, -1];
const KING_STEPS = [17, 15, -17, -15, 16, -16, 1, -1];

const onBoard = (sq: number): boolean => (sq & 0x88) === 0;
export const fileOf = (sq: number): number => sq & 7;
export const rankOf = (sq: number): number => sq >> 4;
export const sq0x88 = (file: number, rank: number): number => rank * 16 + file;
/** 0..63 (a1 = 0, b1 = 1, ... h8 = 63) from a 0x88 square, and back. */
export const to64 = (sq: number): number => (sq >> 4) * 8 + (sq & 7);
export const from64 = (i: number): number => (i >> 3) * 16 + (i & 7);

export function squareName(sq: number): string {
  return String.fromCharCode(97 + fileOf(sq)) + String(rankOf(sq) + 1);
}
export function parseSquare(s: string): number {
  if (!/^[a-h][1-8]$/.test(s)) return -1;
  return sq0x88(s.charCodeAt(0) - 97, s.charCodeAt(1) - 49);
}

const PIECE_CHAR = ' pnbrqk';

// ----- hashing (to spot a position that comes again) -----

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s;
  };
}
const rand = lcg(0x1c0ffee);
const Z1 = new Int32Array(13 * 128);
const Z2 = new Int32Array(13 * 128);
for (let i = 0; i < Z1.length; i++) {
  Z1[i] = rand();
  Z2[i] = rand();
}
const ZC1 = new Int32Array(16).map(() => rand());
const ZC2 = new Int32Array(16).map(() => rand());
const ZE1 = new Int32Array(9).map(() => rand());
const ZE2 = new Int32Array(9).map(() => rand());
const ZS1 = rand() | 0;
const ZS2 = rand() | 0;

export class Position {
  board = new Int8Array(128);
  turn: Colour = WHITE;
  castling = 0;
  /** the square a pawn just passed over with a double step, or -1 */
  ep = -1;
  halfmove = 0;
  fullmove = 1;
  /** where the kings are (index 0 white, 1 black); -1 when a board has no king (the tutorial) */
  kings = [-1, -1];
  h1 = 0;
  h2 = 0;
  // the stack of moves made, for unmake
  private sMove: number[] = [];
  private sCap: number[] = [];
  private sCastle: number[] = [];
  private sEp: number[] = [];
  private sHalf: number[] = [];
  private sH1: number[] = [];
  private sH2: number[] = [];

  static start(): Position {
    return Position.fromFen(START_FEN);
  }

  /** Reads a FEN. Throws on text that is not a position. */
  static fromFen(fen: string): Position {
    const p = new Position();
    const parts = fen.trim().split(/\s+/);
    if (parts.length < 1) throw new Error('empty FEN');
    const rows = parts[0].split('/');
    if (rows.length !== 8) throw new Error('FEN needs 8 ranks');
    for (let r = 0; r < 8; r++) {
      const rank = 7 - r;
      let file = 0;
      for (const ch of rows[r]) {
        if (/[1-8]/.test(ch)) file += Number(ch);
        else {
          const lower = ch.toLowerCase();
          const type = PIECE_CHAR.indexOf(lower);
          if (type < 1 || file > 7) throw new Error(`bad FEN piece ${ch}`);
          p.board[sq0x88(file, rank)] = ch === lower ? -type : type;
          file++;
        }
      }
      if (file !== 8) throw new Error('FEN rank is not 8 wide');
    }
    p.turn = (parts[1] ?? 'w') === 'b' ? BLACK : WHITE;
    const c = parts[2] ?? '-';
    if (c.includes('K')) p.castling |= CASTLE_WK;
    if (c.includes('Q')) p.castling |= CASTLE_WQ;
    if (c.includes('k')) p.castling |= CASTLE_BK;
    if (c.includes('q')) p.castling |= CASTLE_BQ;
    p.ep = parts[3] && parts[3] !== '-' ? parseSquare(parts[3]) : -1;
    p.halfmove = Number(parts[4] ?? 0) || 0;
    p.fullmove = Number(parts[5] ?? 1) || 1;
    p.findKings();
    p.fixCastling();
    p.rehash();
    return p;
  }

  private findKings(): void {
    this.kings = [-1, -1];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) continue;
      const pc = this.board[sq];
      if (pc === KING) this.kings[0] = sq;
      else if (pc === -KING) this.kings[1] = sq;
    }
  }

  /** Castling rights that cannot be (the king or rook is not at home) are dropped. */
  private fixCastling(): void {
    const b = this.board;
    if (b[4] !== KING) this.castling &= ~(CASTLE_WK | CASTLE_WQ);
    if (b[7] !== ROOK) this.castling &= ~CASTLE_WK;
    if (b[0] !== ROOK) this.castling &= ~CASTLE_WQ;
    if (b[116] !== -KING) this.castling &= ~(CASTLE_BK | CASTLE_BQ);
    if (b[119] !== -ROOK) this.castling &= ~CASTLE_BK;
    if (b[112] !== -ROOK) this.castling &= ~CASTLE_BQ;
  }

  rehash(): void {
    let a = 0;
    let b = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) continue;
      const pc = this.board[sq];
      if (pc) {
        a ^= Z1[(pc + 6) * 128 + sq];
        b ^= Z2[(pc + 6) * 128 + sq];
      }
    }
    a ^= ZC1[this.castling];
    b ^= ZC2[this.castling];
    const e = this.ep >= 0 ? fileOf(this.ep) : 8;
    a ^= ZE1[e];
    b ^= ZE2[e];
    if (this.turn === BLACK) {
      a ^= ZS1;
      b ^= ZS2;
    }
    this.h1 = a;
    this.h2 = b;
  }

  fen(): string {
    const rows: string[] = [];
    for (let rank = 7; rank >= 0; rank--) {
      let row = '';
      let empty = 0;
      for (let file = 0; file < 8; file++) {
        const pc = this.board[sq0x88(file, rank)];
        if (!pc) {
          empty++;
          continue;
        }
        if (empty) row += empty;
        empty = 0;
        const ch = PIECE_CHAR[Math.abs(pc)];
        row += pc > 0 ? ch.toUpperCase() : ch;
      }
      if (empty) row += empty;
      rows.push(row);
    }
    const c = (this.castling & CASTLE_WK ? 'K' : '') + (this.castling & CASTLE_WQ ? 'Q' : '') + (this.castling & CASTLE_BK ? 'k' : '') + (this.castling & CASTLE_BQ ? 'q' : '');
    return `${rows.join('/')} ${this.turn === WHITE ? 'w' : 'b'} ${c || '-'} ${this.ep >= 0 ? squareName(this.ep) : '-'} ${this.halfmove} ${this.fullmove}`;
  }

  clone(): Position {
    const p = new Position();
    p.board.set(this.board);
    p.turn = this.turn;
    p.castling = this.castling;
    p.ep = this.ep;
    p.halfmove = this.halfmove;
    p.fullmove = this.fullmove;
    p.kings = this.kings.slice();
    p.h1 = this.h1;
    p.h2 = this.h2;
    return p;
  }

  pieceAt(sq: number): number {
    return this.board[sq];
  }

  /** Is the square attacked by a piece of this colour? */
  attacked(sq: number, by: Colour): boolean {
    const b = this.board;
    // pawns: a white pawn attacks up, so it stands one rank below the square
    const pawn = by === WHITE ? PAWN : -PAWN;
    const back = by === WHITE ? -16 : 16;
    for (const d of [back - 1, back + 1]) {
      const s = sq + d;
      if (onBoard(s) && b[s] === pawn) return true;
    }
    const knight = by * KNIGHT;
    for (const d of KNIGHT_STEPS) {
      const s = sq + d;
      if (onBoard(s) && b[s] === knight) return true;
    }
    const king = by * KING;
    for (const d of KING_STEPS) {
      const s = sq + d;
      if (onBoard(s) && b[s] === king) return true;
    }
    const bishop = by * BISHOP;
    const rook = by * ROOK;
    const queen = by * QUEEN;
    for (const d of BISHOP_STEPS) {
      let s = sq + d;
      while (onBoard(s)) {
        const pc = b[s];
        if (pc) {
          if (pc === bishop || pc === queen) return true;
          break;
        }
        s += d;
      }
    }
    for (const d of ROOK_STEPS) {
      let s = sq + d;
      while (onBoard(s)) {
        const pc = b[s];
        if (pc) {
          if (pc === rook || pc === queen) return true;
          break;
        }
        s += d;
      }
    }
    return false;
  }

  inCheck(colour: Colour = this.turn): boolean {
    const k = this.kings[colour === WHITE ? 0 : 1];
    return k >= 0 && this.attacked(k, (colour === WHITE ? BLACK : WHITE) as Colour);
  }

  /** All pseudo-legal moves (the king may be left in check); `captures` only captures and promotions. */
  generate(captures = false): Move[] {
    const out: Move[] = [];
    const b = this.board;
    const us = this.turn;
    for (let from = 0; from < 128; from++) {
      if (from & 0x88) {
        from += 7;
        continue;
      }
      const pc = b[from];
      if (!pc || pc * us < 0) continue;
      const type = Math.abs(pc);
      if (type === PAWN) this.pawnMoves(from, us, out, captures);
      else if (type === KNIGHT) this.stepMoves(from, KNIGHT_STEPS, us, out, captures);
      else if (type === KING) {
        this.stepMoves(from, KING_STEPS, us, out, captures);
        if (!captures) this.castleMoves(from, us, out);
      } else {
        const steps = type === BISHOP ? BISHOP_STEPS : type === ROOK ? ROOK_STEPS : KING_STEPS;
        for (const d of steps) {
          let to = from + d;
          while (onBoard(to)) {
            const t = b[to];
            if (!t) {
              if (!captures) out.push(mk(from, to));
            } else {
              if (t * us < 0) out.push(mk(from, to, 0, F_CAPTURE));
              break;
            }
            to += d;
          }
        }
      }
    }
    return out;
  }

  private stepMoves(from: number, steps: number[], us: Colour, out: Move[], captures: boolean): void {
    const b = this.board;
    for (const d of steps) {
      const to = from + d;
      if (!onBoard(to)) continue;
      const t = b[to];
      if (!t) {
        if (!captures) out.push(mk(from, to));
      } else if (t * us < 0) out.push(mk(from, to, 0, F_CAPTURE));
    }
  }

  private pawnMoves(from: number, us: Colour, out: Move[], captures: boolean): void {
    const b = this.board;
    const fwd = us === WHITE ? 16 : -16;
    const startRank = us === WHITE ? 1 : 6;
    const lastRank = us === WHITE ? 7 : 0;
    const add = (to: number, flags: number) => {
      if (rankOf(to) === lastRank) for (const p of [QUEEN, ROOK, BISHOP, KNIGHT]) out.push(mk(from, to, p, flags));
      else out.push(mk(from, to, 0, flags));
    };
    const one = from + fwd;
    if (onBoard(one) && !b[one]) {
      if (!captures || rankOf(one) === lastRank) {
        add(one, 0);
      }
      if (!captures && rankOf(from) === startRank && !b[one + fwd]) out.push(mk(from, one + fwd, 0, F_DOUBLE));
    }
    for (const d of [fwd - 1, fwd + 1]) {
      const to = from + d;
      if (!onBoard(to)) continue;
      const t = b[to];
      if (t && t * us < 0) add(to, F_CAPTURE);
      else if (!t && to === this.ep) out.push(mk(from, to, 0, F_CAPTURE | F_EP));
    }
  }

  private castleMoves(from: number, us: Colour, out: Move[]): void {
    const b = this.board;
    const them = (us === WHITE ? BLACK : WHITE) as Colour;
    if (us === WHITE && from === 4) {
      if (this.castling & CASTLE_WK && !b[5] && !b[6] && !this.attacked(4, them) && !this.attacked(5, them) && !this.attacked(6, them)) out.push(mk(4, 6, 0, F_CASTLE));
      if (this.castling & CASTLE_WQ && !b[3] && !b[2] && !b[1] && !this.attacked(4, them) && !this.attacked(3, them) && !this.attacked(2, them)) out.push(mk(4, 2, 0, F_CASTLE));
    } else if (us === BLACK && from === 116) {
      if (this.castling & CASTLE_BK && !b[117] && !b[118] && !this.attacked(116, them) && !this.attacked(117, them) && !this.attacked(118, them)) out.push(mk(116, 118, 0, F_CASTLE));
      if (this.castling & CASTLE_BQ && !b[115] && !b[114] && !b[113] && !this.attacked(116, them) && !this.attacked(115, them) && !this.attacked(114, them)) out.push(mk(116, 114, 0, F_CASTLE));
    }
  }

  /** Plays a move (it must be pseudo-legal). */
  make(m: Move): void {
    const b = this.board;
    const from = moveFrom(m);
    const to = moveTo(m);
    const promo = movePromo(m);
    const flags = moveFlags(m);
    const us = this.turn;
    const pc = b[from];
    this.sMove.push(m);
    let captured = b[to];
    if (flags & F_EP) captured = b[to - (us === WHITE ? 16 : -16)];
    this.sCap.push(captured);
    this.sCastle.push(this.castling);
    this.sEp.push(this.ep);
    this.sHalf.push(this.halfmove);
    this.sH1.push(this.h1);
    this.sH2.push(this.h2);

    let a = this.h1 ^ ZC1[this.castling] ^ ZE1[this.ep >= 0 ? fileOf(this.ep) : 8] ^ ZS1;
    let c = this.h2 ^ ZC2[this.castling] ^ ZE2[this.ep >= 0 ? fileOf(this.ep) : 8] ^ ZS2;
    const lift = (sq: number, p: number) => {
      a ^= Z1[(p + 6) * 128 + sq];
      c ^= Z2[(p + 6) * 128 + sq];
    };
    lift(from, pc);
    b[from] = 0;
    if (flags & F_EP) {
      const cs = to - (us === WHITE ? 16 : -16);
      lift(cs, captured);
      b[cs] = 0;
    } else if (captured) lift(to, captured);
    const placed = promo ? us * promo : pc;
    b[to] = placed;
    lift(to, placed);
    if (flags & F_CASTLE) {
      const [rf, rt] = to > from ? [to + 1, to - 1] : [to - 2, to + 1];
      const rook = b[rf];
      lift(rf, rook);
      b[rf] = 0;
      b[rt] = rook;
      lift(rt, rook);
    }
    if (Math.abs(pc) === KING) this.kings[us === WHITE ? 0 : 1] = to;
    // castling rights
    if (pc === KING) this.castling &= ~(CASTLE_WK | CASTLE_WQ);
    else if (pc === -KING) this.castling &= ~(CASTLE_BK | CASTLE_BQ);
    for (const s of [from, to]) {
      if (s === 0) this.castling &= ~CASTLE_WQ;
      else if (s === 7) this.castling &= ~CASTLE_WK;
      else if (s === 112) this.castling &= ~CASTLE_BQ;
      else if (s === 119) this.castling &= ~CASTLE_BK;
    }
    this.ep = flags & F_DOUBLE ? (from + to) >> 1 : -1;
    this.halfmove = Math.abs(pc) === PAWN || captured ? 0 : this.halfmove + 1;
    if (us === BLACK) this.fullmove++;
    this.turn = (us === WHITE ? BLACK : WHITE) as Colour;
    a ^= ZC1[this.castling] ^ ZE1[this.ep >= 0 ? fileOf(this.ep) : 8];
    c ^= ZC2[this.castling] ^ ZE2[this.ep >= 0 ? fileOf(this.ep) : 8];
    this.h1 = a;
    this.h2 = c;
  }

  /** Takes the last move back. */
  unmake(): void {
    const m = this.sMove.pop()!;
    const captured = this.sCap.pop()!;
    this.castling = this.sCastle.pop()!;
    this.ep = this.sEp.pop()!;
    this.halfmove = this.sHalf.pop()!;
    this.h1 = this.sH1.pop()!;
    this.h2 = this.sH2.pop()!;
    const b = this.board;
    const from = moveFrom(m);
    const to = moveTo(m);
    const flags = moveFlags(m);
    const them = this.turn;
    const us = (them === WHITE ? BLACK : WHITE) as Colour;
    this.turn = us;
    if (us === BLACK) this.fullmove--;
    const pc = movePromo(m) ? us * PAWN : b[to];
    b[from] = pc;
    if (flags & F_EP) {
      b[to] = 0;
      b[to - (us === WHITE ? 16 : -16)] = captured;
    } else b[to] = captured;
    if (flags & F_CASTLE) {
      const [rf, rt] = to > from ? [to + 1, to - 1] : [to - 2, to + 1];
      b[rf] = b[rt];
      b[rt] = 0;
    }
    if (Math.abs(pc) === KING) this.kings[us === WHITE ? 0 : 1] = from;
  }

  /** Passes the turn without a move (used by the search). */
  makeNull(): void {
    this.sMove.push(-1);
    this.sCap.push(0);
    this.sCastle.push(this.castling);
    this.sEp.push(this.ep);
    this.sHalf.push(this.halfmove);
    this.sH1.push(this.h1);
    this.sH2.push(this.h2);
    if (this.ep >= 0) {
      this.h1 ^= ZE1[fileOf(this.ep)] ^ ZE1[8];
      this.h2 ^= ZE2[fileOf(this.ep)] ^ ZE2[8];
    }
    this.ep = -1;
    this.turn = (this.turn === WHITE ? BLACK : WHITE) as Colour;
    this.h1 ^= ZS1;
    this.h2 ^= ZS2;
    this.halfmove++;
  }

  unmakeNull(): void {
    this.sMove.pop();
    this.sCap.pop();
    this.castling = this.sCastle.pop()!;
    this.ep = this.sEp.pop()!;
    this.halfmove = this.sHalf.pop()!;
    this.h1 = this.sH1.pop()!;
    this.h2 = this.sH2.pop()!;
    this.turn = (this.turn === WHITE ? BLACK : WHITE) as Colour;
  }

  /** The hashes of the positions before this one (for repetitions inside a search). */
  get depth(): number {
    return this.sMove.length;
  }

  /** True when the position (by hash) was seen again within the moves made since the last capture or pawn move. */
  repeated(times = 2): boolean {
    let n = 1;
    const stop = Math.max(0, this.sH1.length - this.halfmove);
    for (let i = this.sH1.length - 2; i >= stop; i -= 2) {
      if (this.sH1[i] === this.h1 && this.sH2[i] === this.h2) {
        n++;
        if (n >= times) return true;
      }
    }
    return false;
  }

  /** The legal moves: those that do not leave the own king in check. */
  legalMoves(): Move[] {
    const out: Move[] = [];
    const us = this.turn;
    for (const m of this.generate()) {
      this.make(m);
      const k = this.kings[us === WHITE ? 0 : 1];
      const bad = k >= 0 && this.attacked(k, this.turn);
      this.unmake();
      if (!bad) out.push(m);
    }
    return out;
  }

  /** Legal moves of one piece. */
  legalMovesFrom(sq: number): Move[] {
    return this.legalMoves().filter((m) => moveFrom(m) === sq);
  }

  hasLegalMove(): boolean {
    const us = this.turn;
    for (const m of this.generate()) {
      this.make(m);
      const k = this.kings[us === WHITE ? 0 : 1];
      const bad = k >= 0 && this.attacked(k, this.turn);
      this.unmake();
      if (!bad) return true;
    }
    return false;
  }

  isCheckmate(): boolean {
    return this.inCheck() && !this.hasLegalMove();
  }

  isStalemate(): boolean {
    return !this.inCheck() && !this.hasLegalMove();
  }

  /** Neither side can mate: K v K, K+minor v K, or K+B v K+B with bishops on one colour. */
  insufficientMaterial(): boolean {
    const minors: Array<{ type: number; colour: number; sq: number }> = [];
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) continue;
      const pc = this.board[sq];
      const type = Math.abs(pc);
      if (!pc || type === KING) continue;
      if (type === PAWN || type === ROOK || type === QUEEN) return false;
      minors.push({ type, colour: Math.sign(pc), sq });
    }
    if (minors.length <= 1) return true;
    if (minors.every((x) => x.type === BISHOP)) {
      const shade = (sq: number) => (fileOf(sq) + rankOf(sq)) & 1;
      return minors.every((x) => shade(x.sq) === shade(minors[0].sq));
    }
    return false;
  }

  /** A string that is the same for the same position (for the threefold rule): board, turn, castling, and a capturable en passant square. */
  repetitionKey(): string {
    const parts = this.fen().split(' ');
    let ep = '-';
    if (this.ep >= 0) {
      const dir = this.turn === WHITE ? -16 : 16;
      const own = this.turn * PAWN;
      const canTake = [dir - 1, dir + 1].some((d) => {
        const s = this.ep + d;
        return onBoard(s) && this.board[s] === own && this.legalMoves().some((m) => moveFrom(m) === s && moveTo(m) === this.ep && moveFlags(m) & F_EP);
      });
      if (canTake) ep = squareName(this.ep);
    }
    return `${parts[0]} ${parts[1]} ${parts[2]} ${ep}`;
  }

  /** Finds the legal move that goes from one square to another (and promotes to the given piece; a queen if none is named). */
  findMove(from: number, to: number, promo = 0): Move | undefined {
    const list = this.legalMoves().filter((m) => moveFrom(m) === from && moveTo(m) === to);
    if (list.length === 0) return undefined;
    if (list.length === 1) return list[0];
    return list.find((m) => movePromo(m) === (promo || QUEEN));
  }

  /** The move of a text like "e2e4" or "e7e8q", if it is legal here. */
  parseUci(text: string): Move | undefined {
    const m = /^([a-h][1-8])([a-h][1-8])([nbrq]?)$/.exec(text.trim());
    if (!m) return undefined;
    const promo = m[3] ? PIECE_CHAR.indexOf(m[3]) : 0;
    return this.legalMoves().find((x) => moveFrom(x) === parseSquare(m[1]) && moveTo(x) === parseSquare(m[2]) && movePromo(x) === promo);
  }

  /** Material of one colour in centipawns (without the king). */
  material(colour: Colour): number {
    let n = 0;
    for (let sq = 0; sq < 128; sq++) {
      if (sq & 0x88) continue;
      const pc = this.board[sq];
      if (pc * colour > 0) n += VALUE[Math.abs(pc)];
    }
    return n;
  }
}

export const VALUE = [0, 100, 320, 330, 500, 900, 0];

export function uci(m: Move): string {
  return squareName(moveFrom(m)) + squareName(moveTo(m)) + (movePromo(m) ? PIECE_CHAR[movePromo(m)] : '');
}

/** The short text of a move ("Nf3", "exd5", "O-O", "e8=Q+"), as it is played from this position. */
export function san(pos: Position, m: Move): string {
  const from = moveFrom(m);
  const to = moveTo(m);
  const flags = moveFlags(m);
  const pc = Math.abs(pos.board[from]);
  let out: string;
  if (flags & F_CASTLE) out = to > from ? 'O-O' : 'O-O-O';
  else {
    const capture = (flags & F_CAPTURE) !== 0;
    if (pc === PAWN) {
      out = capture ? `${String.fromCharCode(97 + fileOf(from))}x${squareName(to)}` : squareName(to);
      if (movePromo(m)) out += `=${PIECE_CHAR[movePromo(m)].toUpperCase()}`;
    } else {
      out = PIECE_CHAR[pc].toUpperCase();
      const others = pos.legalMoves().filter((x) => x !== m && moveTo(x) === to && Math.abs(pos.board[moveFrom(x)]) === pc);
      if (others.length) {
        const sameFile = others.some((x) => fileOf(moveFrom(x)) === fileOf(from));
        const sameRank = others.some((x) => rankOf(moveFrom(x)) === rankOf(from));
        if (!sameFile) out += String.fromCharCode(97 + fileOf(from));
        else if (!sameRank) out += String(rankOf(from) + 1);
        else out += squareName(from);
      }
      out += (capture ? 'x' : '') + squareName(to);
    }
  }
  pos.make(m);
  if (pos.inCheck()) out += pos.hasLegalMove() ? '+' : '#';
  pos.unmake();
  return out;
}

/** Counts the positions that can be reached in `depth` moves (to test the move generator). */
export function perft(pos: Position, depth: number): number {
  if (depth === 0) return 1;
  let n = 0;
  const us = pos.turn;
  for (const m of pos.generate()) {
    pos.make(m);
    const k = pos.kings[us === WHITE ? 0 : 1];
    if (!(k >= 0 && pos.attacked(k, pos.turn))) n += depth === 1 ? 1 : perft(pos, depth - 1);
    pos.unmake();
  }
  return n;
}

// ----- a game: the moves played, and how it ends -----

export type GameState =
  | { state: 'playing'; check: boolean }
  | { state: 'checkmate'; winner: Colour }
  | { state: 'draw'; reason: 'stalemate' | 'insufficient' | 'repetition' | 'fifty' };

export interface PlayedMove {
  move: Move;
  san: string;
  /** the piece that moved and what it took (for the captured-pieces row) */
  piece: number;
  captured: number;
}

export class Game {
  pos: Position;
  played: PlayedMove[] = [];
  readonly startFen: string;
  private keys: string[] = [];

  constructor(fen: string = START_FEN) {
    this.startFen = fen;
    this.pos = Position.fromFen(fen);
    this.keys.push(this.pos.repetitionKey());
  }

  get turn(): Colour {
    return this.pos.turn;
  }

  /** Plays a legal move; false when it is not legal. */
  play(m: Move): boolean {
    if (!this.pos.legalMoves().includes(m)) return false;
    const text = san(this.pos, m);
    const flags = moveFlags(m);
    const captured = flags & F_EP ? -this.pos.turn * PAWN : this.pos.board[moveTo(m)];
    this.played.push({ move: m, san: text, piece: this.pos.board[moveFrom(m)], captured });
    this.pos.make(m);
    this.keys.push(this.pos.repetitionKey());
    return true;
  }

  /** Takes the last move back. */
  undo(): PlayedMove | undefined {
    const last = this.played.pop();
    if (!last) return undefined;
    this.pos.unmake();
    this.keys.pop();
    return last;
  }

  /** How many times the position on the board has occurred. */
  repetitions(): number {
    const key = this.keys[this.keys.length - 1];
    return this.keys.filter((k) => k === key).length;
  }

  status(): GameState {
    const pos = this.pos;
    const check = pos.inCheck();
    if (!pos.hasLegalMove()) {
      if (check) return { state: 'checkmate', winner: (pos.turn === WHITE ? BLACK : WHITE) as Colour };
      return { state: 'draw', reason: 'stalemate' };
    }
    if (pos.insufficientMaterial()) return { state: 'draw', reason: 'insufficient' };
    if (this.repetitions() >= 3) return { state: 'draw', reason: 'repetition' };
    if (pos.halfmove >= 100) return { state: 'draw', reason: 'fifty' };
    return { state: 'playing', check };
  }

  /** The moves as text with numbers: "1. e4 e5 2. Nf3". */
  moveText(): string {
    const start = Position.fromFen(this.startFen);
    let n = start.fullmove;
    let black = start.turn === BLACK;
    const out: string[] = [];
    this.played.forEach((p, i) => {
      if (!black) out.push(`${n}.`);
      else if (i === 0) out.push(`${n}...`);
      out.push(p.san);
      if (black) n++;
      black = !black;
    });
    return out.join(' ');
  }
}
