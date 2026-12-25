// A game against a bot: the board, the bot's turns, undo, hints, giving up, and
// the end of the game with its stars.
import { state } from '../../app';
import { hook as testHook } from '../../hook';
import { t, ui } from '../../i18n';
import { sfx } from '../../sfx';
import { button, h, icon, pic, wait } from '../../ui/dom';
import { avatar, closeDialogs, dialog } from '../../ui/common';
import { nextGameButton, showResults, storeRound } from '../common';
import type { Marks } from './board';
import { MoveInput } from './input';
import { createBot } from './botClient';
import { botOf } from './botinfo';
import { BLACK, Game, START_FEN, VALUE, WHITE, moveFrom, moveTo, uci, type Colour, type GameState, type Move } from './engine';
import { pieceSvg } from './pieces';
import { gameStars, recordGame, settingOfBot, type Result } from './progress';
import type { Shell, View } from './shell';

export interface PlayOptions {
  level: number;
  colour: 'white' | 'black' | 'random';
}

const DRAW_TEXT = {
  stalemate: 'chessDrawStalemate',
  insufficient: 'chessDrawInsufficient',
  repetition: 'chessDrawRepetition',
  fifty: 'chessDrawFifty',
} as const;

export function playView(shell: Shell, o: PlayOptions): View {
  const info = botOf(o.level);
  const botName = t(info.name);
  const mine: Colour = o.colour === 'random' ? (Math.random() < 0.5 ? WHITE : BLACK) : o.colour === 'white' ? WHITE : BLACK;
  const startFen = (testHook().chessStart as string | undefined) || START_FEN;
  const game = new Game(startFen);
  const botEngine = createBot();
  const startedAt = Date.now();
  let hint: [number, number] | null = null;
  let busy = false;
  let over = false;
  let disposed = false;
  let hints = 0;
  let last: [number, number] | undefined;
  let flipped = false;

  const input = new MoveInput({ position: () => game.pos, side: () => (busy || over ? 0 : game.turn === mine ? mine : 0), onMove: (m) => void play(m) }, () => extraMarks());
  const board = input.board;
  board.setWhiteBottom(mine === WHITE);

  const status = h('p', { class: 'chess-status', role: 'status', 'aria-live': 'polite' });
  const note = h('p', { class: 'chess-note' });
  const topRow = h('div', { class: 'chess-side top' });
  const bottomRow = h('div', { class: 'chess-side bottom' });
  const undoBtn = tool('undo', ui('chessUndo'), () => undo());
  const hintBtn = tool('hint', ui('chessHint'), () => void showHint(), 'light-bulb');
  const flipBtn = tool('rotate', ui('chessFlip'), () => {
    flipped = !flipped;
    board.setWhiteBottom(flipped ? mine !== WHITE : mine === WHITE);
    sync();
  });
  const newBtn = tool('again', ui('chessNew'), () => confirmAsk(ui('chessNewAsk'), () => shell.openPlay()));
  const resignBtn = tool('', ui('chessResign'), () => confirmAsk(ui('chessResignAsk'), () => void finish({ state: 'checkmate', winner: (mine === WHITE ? BLACK : WHITE) as Colour }, true)), 'white-flag');
  const tools = h('div', { class: 'chess-tools' }, undoBtn, hintBtn, flipBtn, newBtn, resignBtn);
  const el = h('div', { class: 'chess-play' }, topRow, h('div', { class: 'chess-board-wrap' }, board.el), bottomRow, h('div', { class: 'chess-info' }, status, note), tools);

  function tool(iconName: string, label: string, fn: () => void, picName?: string): HTMLButtonElement {
    const b = button('chess-tool', fn, picName ? pic(picName) : iconName ? icon(iconName) : icon('close'), h('span', {}, label));
    b.setAttribute('aria-label', label);
    return b;
  }

  function confirmAsk(text: string, yes: () => void): void {
    if (over) return yes();
    const d = dialog('confirm-dialog', h('p', {}, text), h('div', { class: 'dialog-actions' },
      button('plain', () => d.close(), ui('chessKeepPlaying')),
      button('primary', () => {
        d.close();
        yes();
      }, ui('chessYes'))));
  }

  // ----- showing -----

  const kingSquare = (colour: Colour): number => game.pos.kings[colour === WHITE ? 0 : 1];

  function extraMarks(): Marks {
    const m: Marks = {};
    if (last) m.last = last;
    if (game.pos.inCheck()) m.check = kingSquare(game.turn);
    if (hint) m.hint = hint;
    return m;
  }

  function capturedRow(host: HTMLElement, by: Colour, label: string, name: string, avatarPic: HTMLElement): void {
    const taken = game.played.filter((p) => p.captured !== 0 && Math.sign(p.piece) === by).map((p) => p.captured);
    taken.sort((a, b) => VALUE[Math.abs(b)] - VALUE[Math.abs(a)]);
    const own = taken.reduce((n, p) => n + VALUE[Math.abs(p)], 0);
    const other = game.played.filter((p) => p.captured !== 0 && Math.sign(p.piece) === -by).reduce((n, p) => n + VALUE[Math.abs(p.captured)], 0);
    const lead = Math.round((own - other) / 100);
    const pieces = h('span', { class: 'chess-taken', 'aria-label': ui('chessCaptured') }, ...taken.map((p) => pieceSvg(p, 'small')), lead > 0 ? h('b', { class: 'lead' }, `+${lead}`) : null);
    host.replaceChildren(avatarPic, h('span', { class: 'chess-name' }, name, h('small', {}, label)), pieces);
  }

  function sync(slide?: { from: number; to: number } | null): void {
    board.show(game.pos.board, slide);
    input.refresh();
    const st = game.status();
    const myTurn = game.turn === mine && !over;
    if (over) {
      // (the text of the end is set by finish)
    } else if (busy && game.turn !== mine) status.textContent = ui('chessThinking', { name: botName });
    else if (st.state === 'playing' && st.check && myTurn) status.textContent = ui('chessCheckYou');
    else if (myTurn) status.textContent = ui('chessYourTurn');
    status.classList.toggle('check', !over && st.state === 'playing' && st.check);
    if (!over && st.state === 'playing' && st.check && game.turn !== mine && !busy) status.textContent = ui('chessCheckBot');
    const botAvatar = h('span', { class: 'chess-avatar' }, pic(info.pic));
    const meAvatar = h('span', { class: 'chess-avatar me' }, state.profile ? avatar(state.profile, 'small') : null);
    const botColour = (mine === WHITE ? BLACK : WHITE) as Colour;
    const topIsBot = board.whiteAtBottom === (mine === WHITE);
    const rows: Array<[HTMLElement, Colour, string, string, HTMLElement]> = topIsBot
      ? [[topRow, botColour, ui('chessLevelN', { n: o.level }), botName, botAvatar], [bottomRow, mine, ui('chessYouAre', { colour: mine === WHITE ? ui('chessWhite') : ui('chessBlack') }), state.profile?.name ?? '', meAvatar]]
      : [[topRow, mine, ui('chessYouAre', { colour: mine === WHITE ? ui('chessWhite') : ui('chessBlack') }), state.profile?.name ?? '', meAvatar], [bottomRow, botColour, ui('chessLevelN', { n: o.level }), botName, botAvatar]];
    for (const [host, by, label, name, av] of rows) capturedRow(host, by, label, name, av);
    const idle = !busy && !over;
    (undoBtn as HTMLButtonElement).disabled = !idle || game.played.length < (mine === BLACK ? 2 : 1);
    (hintBtn as HTMLButtonElement).disabled = !idle || game.turn !== mine;
    (resignBtn as HTMLButtonElement).disabled = over;
    hintBtn.dataset.cost = hints >= 1 ? '1' : '0';
    board.setInteractive(idle && game.turn === mine);
    const lastSan = game.played[game.played.length - 1]?.san;
    note.textContent = lastSan ? ui('chessLastMove', { m: lastSan }) : '';
    testHook().chess = {
      view: 'play',
      level: o.level,
      mine: mine === WHITE ? 'w' : 'b',
      fen: game.pos.fen(),
      turn: game.turn === WHITE ? 'w' : 'b',
      busy,
      over,
      hints,
      moves: game.played.length,
      status: st.state,
      mode: botEngine.mode,
      bottom: board.whiteAtBottom ? 'w' : 'b',
    };
  }

  async function play(m: Move): Promise<void> {
    const from = moveFrom(m);
    const to = moveTo(m);
    game.play(m);
    last = [from, to];
    input.selected = undefined;
    input.targets = [];
    hint = null;
    sfx('tap');
    busy = false;
    sync({ from, to });
    await after();
  }

  async function after(): Promise<void> {
    const st = game.status();
    if (st.state !== 'playing') {
      over = true;
      sync();
      await wait(1000);
      if (!disposed) await finish(st, false);
      return;
    }
    if (game.turn !== mine) await botTurn();
  }

  async function botTurn(): Promise<void> {
    busy = true;
    sync();
    const begun = Date.now();
    const moves = game.played.map((p) => uci(p.move));
    const text = await botEngine.move(game.startFen, moves, o.level);
    // a bot that answers at once still takes a moment, like a person
    await wait(Math.max(0, 650 - (Date.now() - begun)));
    if (disposed) return;
    busy = false;
    const m = game.pos.parseUci(text) ?? game.pos.legalMoves()[0];
    const from = moveFrom(m);
    const to = moveTo(m);
    game.play(m);
    last = [from, to];
    sfx('tap');
    sync({ from, to });
    const st = game.status();
    if (st.state !== 'playing') {
      over = true;
      sync();
      await wait(1000);
      if (!disposed) await finish(st, false);
    }
  }

  // ----- helpers: undo and hints -----

  function undo(): void {
    if (busy || over) return;
    const floor = mine === BLACK ? 1 : 0;
    if (game.played.length <= floor) return;
    // take back the bot's move and ours, so that it is our turn again
    if (game.turn === mine && game.played.length > floor) game.undo();
    if (game.played.length > floor) game.undo();
    const lastMove = game.played[game.played.length - 1];
    last = lastMove ? [moveFrom(lastMove.move), moveTo(lastMove.move)] : undefined;
    input.selected = undefined;
    input.targets = [];
    hint = null;
    sync();
  }

  async function showHint(): Promise<void> {
    if (busy || over || game.turn !== mine) return;
    busy = true;
    status.textContent = ui('chessNoHint');
    sync();
    const text = await botEngine.move(game.startFen, game.played.map((p) => uci(p.move)), 7);
    if (disposed) return;
    busy = false;
    const m = game.pos.parseUci(text);
    hints++;
    if (m !== undefined) hint = [moveFrom(m), moveTo(m)];
    input.selected = undefined;
    input.targets = [];
    sync();
    status.textContent = ui('chessHintShown');
    if (hints === 1) note.textContent = ui('chessHintCost');
  }

  // ----- the end -----

  async function finish(st: GameState, resigned: boolean): Promise<void> {
    if (disposed) return;
    over = true;
    busy = false;
    const result: Result = st.state === 'checkmate' ? (st.winner === mine ? 'won' : 'lost') : 'drawn';
    const stars = gameStars({ result, moves: Math.ceil(game.played.length / 2), hints, resigned });
    let line: string;
    if (st.state === 'checkmate') line = resigned ? ui('chessResignedLine') : st.winner === mine ? ui('chessWonLine') : ui('chessLostLine', { name: botName });
    else line = ui('chessDrawLine');
    sync();
    status.textContent = st.state === 'checkmate' && !resigned ? ui('chessMate') : line;
    const reason = st.state === 'draw' ? ui(DRAW_TEXT[st.reason]) : '';
    const again = () => {
      closeDialogs();
      shell.openPlay();
    };
    const actions = { again: () => { closeDialogs(); shell.show(playView(shell, o)); }, back: again };
    const d = dialog('chess-end');
    const head = h('div', { class: 'chess-end-head', 'data-result': result }, h('h2', {}, line), reason ? h('p', {}, reason) : null);
    d.el.firstElementChild!.append(head);
    if (stars > 0) {
      const saved = await storeRound({ game: 'chess', item: 'bot', stars: stars as 1 | 2 | 3, tier: o.level, total: 1, firstTry: result === 'won' ? 1 : 0, setting: settingOfBot(o.level), startedAt });
      recordGame(shell.progress, o.level, result, stars);
      await shell.save();
      if (disposed) return;
      showResults(d.el.firstElementChild as HTMLElement, { game: 'chess', item: 'bot', stars: stars as 1 | 2 | 3, tier: o.level, total: 1, firstTry: result === 'won' ? 1 : 0, startedAt }, saved, actions);
    } else {
      recordGame(shell.progress, o.level, result, 0);
      await shell.save();
      d.el.firstElementChild!.append(h('div', { class: 'results-actions' }, button('round big', actions.back, icon('home')), button('round big primary', actions.again, icon('again')), nextGameButton('chess')));
    }
    testHook().chess = { ...(testHook().chess as object), over: true, result, stars };
  }

  sync();
  // when the bot has the first move
  if (game.turn !== mine) void after();

  return {
    title: botName,
    el,
    back: () => shell.openPlay(),
    dispose() {
      disposed = true;
      botEngine.dispose();
    },
  };
}
