// The chess game of Thinking Island: a menu with three ways in (play a bot,
// challenges, how to play), and the screens they lead to.
import { back, state, type Screen } from '../../app';
import { t, ui } from '../../i18n';
import { button, h, pic, stars } from '../../ui/dom';
import { topBar } from '../../ui/common';
import { packsView } from './challenges';
import { BOTS } from './botinfo';
import './chess.css';
import { learnView } from './learn';
import { PUZZLES } from './puzzles';
import { highestBeaten, loadChess, saveChess } from './progress';
import { playView } from './play';
import { BLACK, KING, WHITE } from './engine';
import { pieceSvg } from './pieces';
import type { Shell, View } from './shell';
import { hook as testHook } from '../../hook';

export async function chessScreen(): Promise<Screen> {
  const profile = state.profile!;
  const progress = await loadChess(profile.id);
  const el = h('main', { class: 'screen chess' });
  let current: View | null = null;
  const shell: Shell = {
    progress,
    save: () => saveChess(profile.id, progress),
    show(v) {
      current?.dispose?.();
      current = v;
      el.replaceChildren(topBar({ back: v.back, title: v.title, right: v.right }), v.el);
      el.dataset.view = v.el.className.split(' ')[0];
      el.scrollTop = 0;
    },
    menu: () => shell.show(menuView(shell)),
    openPlay: () => shell.show(setupView(shell)),
    openPuzzles: () => shell.show(packsView(shell)),
    openLearn: () => shell.show(learnView(shell)),
    leave: () => back(),
  };
  shell.menu();
  return {
    el,
    dispose() {
      current?.dispose?.();
      testHook().chess = null;
    },
  };
}

function menuView(shell: Shell): View {
  const p = shell.progress;
  const beaten = highestBeaten(p);
  const solved = Object.keys(p.puzzles).length;
  const card = (cls: string, picName: string, title: string, line: string, fn: () => void) => {
    const b = button(`chess-mode ${cls}`, fn, h('span', { class: 'chess-mode-pic' }, pic(picName)), h('span', { class: 'chess-mode-text' }, h('strong', {}, title), h('small', {}, line)));
    b.dataset.mode = cls;
    return b;
  };
  return {
    title: t('gameChess'),
    el: h('div', { class: 'chess-menu' },
      h('div', { class: 'chess-hero' }, pieceSvg(WHITE * KING), pieceSvg(BLACK * KING)),
      card('play', 'robot', t('chessModePlay'), beaten ? ui('chessBotRecord', { n: Object.values(p.bots).reduce((n, r) => n + r.won, 0) }) : ui('chessChooseBot'), () => shell.openPlay()),
      card('puzzles', 'puzzle-piece', t('chessModePuzzles'), ui('chessSolvedOf', { done: solved, total: PUZZLES.length }), () => shell.openPuzzles()),
      card('learn', 'graduation-cap', t('chessModeLearn'), ui('chessLearnTitle'), () => shell.openLearn())),
    back: () => shell.leave(),
  };
}

function setupView(shell: Shell): View {
  const last = shell.progress.last ?? { level: Math.min(8, highestBeaten(shell.progress) + 1), colour: 'white' as const };
  let level = last.level;
  let colour: 'white' | 'black' | 'random' = last.colour;
  const bots = h('div', { class: 'chess-bots' });
  const colours = h('div', { class: 'chess-colours' });
  const draw = () => {
    bots.replaceChildren(
      ...BOTS.map((b) => {
        const rec = shell.progress.bots[b.level];
        const card = button(`chess-bot${b.level === level ? ' on' : ''}${rec?.won ? ' beaten' : ''}`, () => {
          level = b.level;
          draw();
        }, h('span', { class: 'chess-bot-pic' }, pic(b.pic)), h('span', { class: 'chess-bot-text' }, h('strong', {}, t(b.name)), h('small', {}, ui('chessLevelN', { n: b.level })), h('small', { class: 'blurb' }, ui(b.blurb))), rec?.won ? h('span', { class: 'chess-beaten', title: ui('chessBotBeaten') }, stars(rec.stars, 'small')) : null);
        card.dataset.level = String(b.level);
        card.setAttribute('aria-pressed', b.level === level ? 'true' : 'false');
        return card;
      }),
    );
    colours.replaceChildren(
      ...(['white', 'black', 'random'] as const).map((c) => {
        const b = button(`chess-colour${c === colour ? ' on' : ''}`, () => {
          colour = c;
          draw();
        }, c === 'random' ? h('span', { class: 'chess-both' }, pieceSvg(WHITE * KING), pieceSvg(BLACK * KING)) : pieceSvg((c === 'white' ? WHITE : BLACK) * KING), h('span', {}, c === 'white' ? ui('chessWhite') : c === 'black' ? ui('chessBlack') : ui('chessRandom')));
        b.dataset.colour = c;
        b.setAttribute('aria-pressed', c === colour ? 'true' : 'false');
        return b;
      }),
    );
  };
  draw();
  const start = button('primary chess-start', () => {
    shell.progress.last = { level, colour };
    void shell.save();
    shell.show(playView(shell, { level, colour }));
  }, ui('chessStart'));
  start.dataset.action = 'start';
  return {
    title: t('chessModePlay'),
    el: h('div', { class: 'chess-setup' }, h('h2', {}, ui('chessChooseBot')), bots, h('h2', {}, ui('chessChooseColour')), colours, start),
    back: () => shell.menu(),
  };
}
