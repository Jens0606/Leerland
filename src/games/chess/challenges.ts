// The challenges: the list of packs, the puzzles of a pack, and one puzzle.
import { hook as testHook } from '../../hook';
import { t, ui } from '../../i18n';
import { sfx } from '../../sfx';
import { add, button, h, icon, pic, stars, wait } from '../../ui/dom';
import { storeRound } from '../common';
import { KIND_PIC } from '../../wallet';
import { MoveInput } from './input';
import { WHITE, moveFrom, moveTo, type Colour, type Move } from './engine';
import { PACKS, PuzzleRun, goalKey, packOf, puzzlesOf, solverColour, whyKey, type Pack, type Puzzle } from './puzzles';
import { puzzleStars, recordPuzzle } from './progress';
import type { Shell, View } from './shell';

const doneIn = (shell: Shell, pack: Pack): number => puzzlesOf(pack.id).filter((p) => shell.progress.puzzles[p.id] > 0).length;

export function packsView(shell: Shell): View {
  const list = h('div', { class: 'chess-packs' });
  PACKS.forEach((pack) => {
    const all = puzzlesOf(pack.id);
    const done = doneIn(shell, pack);
    const card = button('chess-pack', () => shell.show(packView(shell, pack)), h('span', { class: 'chess-pack-pic' }, pic(pack.pic)), h('span', { class: 'chess-pack-text' }, h('strong', {}, ui(pack.title)), h('small', {}, ui(pack.goal)), h('span', { class: 'chess-bar' }, h('span', { class: 'chess-bar-fill', style: `width:${Math.round((100 * done) / all.length)}%` }))), h('span', { class: 'chess-pack-count' }, ui('chessSolvedOf', { done, total: all.length })));
    card.dataset.pack = pack.id;
    card.dataset.done = String(done);
    if (done === all.length) card.classList.add('complete');
    list.append(card);
  });
  return { title: t('chessModePuzzles'), el: h('div', { class: 'chess-scroll' }, list), back: () => shell.menu() };
}

export function packView(shell: Shell, pack: Pack): View {
  const all = puzzlesOf(pack.id);
  const next = all.find((p) => !(shell.progress.puzzles[p.id] > 0));
  const grid = h('div', { class: 'chess-puzzles' });
  for (const p of all) {
    const got = shell.progress.puzzles[p.id] ?? 0;
    const b = button(`chess-puz${got ? ' done' : ''}${p === next ? ' next' : ''}`, () => shell.show(puzzleView(shell, p)), h('span', { class: 'chess-puz-n' }, String(p.n)), got ? stars(got, 'small') : h('span', { class: 'chess-puz-gap' }));
    b.dataset.puzzle = p.id;
    b.dataset.stars = String(got);
    grid.append(b);
  }
  const done = doneIn(shell, pack);
  return {
    title: ui(pack.title),
    el: h('div', { class: 'chess-scroll' }, h('p', { class: 'chess-goal' }, ui(pack.goal)), h('p', { class: 'chess-count' }, ui('chessSolvedOf', { done, total: all.length })), done === all.length ? h('p', { class: 'chess-all' }, ui('chessAllSolved')) : null, grid),
    back: () => shell.openPuzzles(),
  };
}

export function puzzleView(shell: Shell, puzzle: Puzzle): View {
  const pack = packOf(puzzle.pack);
  const run = new PuzzleRun(puzzle);
  const mine: Colour = solverColour(puzzle);
  let locked = false;
  let disposed = false;
  let hintFrom: number | null = null;
  let hint: [number, number] | null = null;
  let wrong: number | null = null;
  let last: [number, number] | undefined;
  let solved = false;
  const startedAt = Date.now();

  const input = new MoveInput({ position: () => run.pos, side: () => (locked || solved ? 0 : mine), onMove: (m) => void attempt(m) }, () => ({ last, hintFrom, hint, wrong }));
  const board = input.board;
  board.setWhiteBottom(mine === WHITE);
  const whoLine = h('p', { class: 'chess-status' });
  const goal = h('p', { class: 'chess-note goal' }, ui(goalKey(puzzle)));
  const feedback = h('p', { class: 'chess-feedback', role: 'status', 'aria-live': 'polite' });
  const hintBtn = button('chess-tool', () => showHint(), pic('light-bulb'), h('span', {}, ui('chessShowMove')));
  hintBtn.setAttribute('aria-label', ui('chessShowMove'));
  const again = button('chess-tool', () => shell.show(puzzleView(shell, puzzle)), icon('again'), h('span', {}, ui('chessLearnAgain')));
  const tools = h('div', { class: 'chess-tools' }, hintBtn, again);
  const result = h('div', { class: 'chess-solved', hidden: true });
  const el = h('div', { class: 'chess-play puzzle' }, h('div', { class: 'chess-side top' }, whoLine), h('div', { class: 'chess-board-wrap' }, board.el), h('div', { class: 'chess-info' }, goal, feedback), tools, result);

  function draw(slide?: { from: number; to: number } | null): void {
    board.show(run.pos.board, slide);
    input.refresh();
    whoLine.textContent = `${ui('chessPuzzleN', { n: puzzle.n })} · ${mine === WHITE ? ui('chessToMoveWhite') : ui('chessToMoveBlack')}`;
    testHook().chess = { view: 'puzzle', id: puzzle.id, line: puzzle.line, bottom: mine === WHITE ? 'w' : 'b', fen: run.pos.fen(), misses: run.misses, hints: run.hints, solved, left: run.left };
  }

  async function attempt(m: Move): Promise<void> {
    if (locked || solved) return;
    const from = moveFrom(m);
    const to = moveTo(m);
    const verdict = run.try(m);
    input.clear();
    if (verdict.kind === 'wrong') {
      sfx('oops');
      wrong = to;
      hint = null;
      feedback.textContent = ui('chessTryAgain');
      feedback.classList.add('soft');
      // after a few tries the piece to move is shown
      if (run.misses >= 3 && hintFrom === null) {
        hintFrom = run.pos.parseUci(puzzle.line[0]) !== undefined && puzzle.mate === 0 ? moveFrom(run.pos.parseUci(puzzle.line[0])!) : moveFrom(run.hintMove());
        run.hints = Math.max(run.hints, 0);
      }
      draw();
      locked = true;
      await wait(650);
      locked = false;
      wrong = null;
      if (!disposed) draw();
      return;
    }
    wrong = null;
    hintFrom = null;
    hint = null;
    feedback.textContent = '';
    last = [from, to];
    locked = true;
    sfx('tap');
    draw({ from, to });
    if (verdict.kind === 'step') {
      await wait(650);
      if (disposed) return;
      last = [moveFrom(verdict.reply), moveTo(verdict.reply)];
      sfx('tap');
      draw({ from: last[0], to: last[1] });
      feedback.textContent = ui('chessGoodStart');
      feedback.classList.remove('soft');
      locked = false;
      return;
    }
    await solve();
  }

  async function solve(): Promise<void> {
    solved = true;
    sfx('right');
    draw();
    feedback.classList.remove('soft');
    feedback.textContent = puzzle.mate > 0 ? ui('chessMate') : ui('chessSolvedLine');
    await wait(500);
    if (disposed) return;
    const got = puzzleStars({ misses: run.misses, hints: run.hints });
    const first = recordPuzzle(shell.progress, puzzle.id, got);
    let paid = 0;
    let kind: keyof typeof KIND_PIC = 'decor';
    if (first) {
      const saved = await storeRound({ game: 'chess', item: 'puzzle', stars: got as 1 | 2 | 3, tier: PACKS.indexOf(pack) + 1, total: 1, firstTry: run.misses === 0 ? 1 : 0, setting: pack.setting, startedAt });
      paid = saved.paid?.points ?? 0;
      kind = saved.paid?.kind ?? 'decor';
    }
    await shell.save();
    if (disposed) return;
    const all = puzzlesOf(pack.id);
    const idx = all.indexOf(puzzle);
    const upcoming = all.slice(idx + 1).find((p) => !(shell.progress.puzzles[p.id] > 0)) ?? all[idx + 1];
    const watch = puzzle.mate === 0 && puzzle.line.length > 1 ? button('chess-tool', () => void watchLine(watch), icon('eye'), h('span', {}, ui('chessWatch'))) : null;
    result.hidden = false;
    tools.hidden = true;
    result.dataset.stars = String(got);
    add(
      result,
      stars(got, 'huge'),
      h('p', { class: 'chess-why' }, ui(whyKey(puzzle))),
      paid > 0 ? h('p', { class: 'earned-line', 'data-points': paid }, `+${paid} `, pic(KIND_PIC[kind], 'wallet-pic')) : null,
      h('div', { class: 'chess-solved-actions' }, watch, button('round big', () => shell.show(packView(shell, pack)), icon('home')), upcoming ? button('round big primary', () => shell.show(puzzleView(shell, upcoming)), icon('next')) : null),
    );
    (result.querySelector('.round.big') as HTMLElement | null)?.setAttribute('aria-label', ui('chessPackMate1'));
    testHook().chess = { ...(testHook().chess as object), solved: true, stars: got, paid };
  }

  async function watchLine(btn: HTMLButtonElement | null): Promise<void> {
    if (btn) btn.disabled = true;
    for (const m of run.followUp()) {
      await wait(800);
      if (disposed) return;
      run.pos.make(m);
      last = [moveFrom(m), moveTo(m)];
      draw({ from: last[0], to: last[1] });
    }
  }

  function showHint(): void {
    if (locked || solved) return;
    const m = run.hintMove();
    hint = [moveFrom(m), moveTo(m)];
    hintFrom = null;
    feedback.textContent = ui('chessPuzzleHint');
    feedback.classList.add('soft');
    draw();
  }

  draw();
  return {
    title: ui(pack.title),
    el,
    back: () => shell.show(packView(shell, pack)),
    dispose() {
      disposed = true;
    },
  };
}
