// The map of one activity: a winding path of a hundred levels (three hundred on Hard), from the first at
// the bottom to the last at the top, with a sticker at every tenth.
import { go, state, type Screen } from '../app';
import { chooseSetting, getGameLevels, saveProfile } from '../db';
import { t, ui } from '../i18n';
import { CHALLENGES, CHALLENGE_PIC, CHALLENGE_SAY, LEVELS, STICKER_EVERY, levelsIn, reachedIn, settingsOpen, type Challenge, type GameLevels } from '../levels';
import { hook } from '../hook';
import { unlockAllFor } from '../testmode-core';
import { game } from '../games/registry';
import { setPlayContext, unlockAll } from '../games/levelplay';
import { button, h, pic } from './dom';
import { playerChip, topBar } from './common';
import { stickerArt, stickerDefs } from './sticker-art';

/** Levels in one row of the path (the rows turn back and forth, like a snake). */
export const PER_ROW = 5;

export async function levelMapScreen(id: string): Promise<Screen> {
  const g = game(id)!;
  await g.prepare?.();
  const p = state.profile!;
  const levels: GameLevels = await getGameLevels(p.id, id, p.age);
  let setting: Challenge = levels.setting;
  const open = unlockAll() ? CHALLENGES.length : settingsOpen(levels);
  if (CHALLENGES.indexOf(setting) >= open) setting = 'gentle';

  const L = hook();
  const settingRow = h('div', { class: 'level-row challenges map-settings' });
  const path = h('div', { class: 'level-path' });
  const info = h('p', { class: 'map-info' });
  const play = button('primary big map-play', () => void start(reachedIn(levels, setting)));
  play.dataset.action = 'play-level';
  const scroller = h('div', { class: 'level-scroll' }, path);

  async function start(level: number): Promise<void> {
    const n = Math.min(levelsIn(setting), level);
    p.challenge = setting;
    await Promise.all([saveProfile(p), chooseSetting(p.id, id, p.age, setting)]);
    setPlayContext({ game: id, setting, level: n });
    go(`/game/${id}/play/${setting}/${n}`);
  }

  function stickerAt(level: number) {
    return (p.stickers?.[id] ?? []).find((s) => s.at === `${setting}:${level}`);
  }

  function draw(): void {
    const count = levelsIn(setting);
    const reached = unlockAllFor(p) ? count : reachedIn(levels, setting);
    L.levelmap = { game: id, setting, reached, open };
    settingRow.replaceChildren(
      ...CHALLENGES.map((c, i) => {
        const locked = i >= open;
        const b = button(`level-pick${c === setting ? ' on' : ''}${locked ? ' locked' : ''}`, () => {
          if (locked) {
            info.textContent = ui('mapLocked');
            info.dataset.hint = '1';
            return;
          }
          setting = c;
          draw();
          focus();
        }, pic(locked ? 'locked' : CHALLENGE_PIC[c], 'level-pic'), h('span', {}, t(CHALLENGE_SAY[c])));
        b.dataset.challenge = c;
        b.dataset.locked = locked ? '1' : '0';
        if (locked) b.setAttribute('aria-label', `${t(CHALLENGE_SAY[c])}: ${ui('mapLocked')}`);
        return b;
      }),
    );
    const done = reached > count;
    info.textContent = done ? ui('levelDone') : ui('levelOf', { n: reached, m: count });
    // (a course of the learning island says which unit the level is in)
    const unitLine = done ? undefined : g.levelInfo?.(p.age, reached);
    if (unitLine) info.append(h('span', { class: 'map-unit', 'data-lesson': unitLine.lesson ? '1' : '0' }, unitLine.label));
    info.dataset.reached = String(reached);
    delete info.dataset.hint;
    play.replaceChildren(h('span', {}, done ? ui('levelPlay', { n: count }) : ui('levelPlay', { n: reached })));
    // the nodes: the top row is the last, so the rows are made from the top down
    const rows = Math.ceil(count / PER_ROW);
    const kids: HTMLElement[] = [];
    for (let r = rows - 1; r >= 0; r--) {
      const row = h('div', { class: `level-line-row${r % 2 ? ' back' : ''}` });
      for (let c = 0; c < PER_ROW; c++) {
        const n = r * PER_ROW + c + 1;
        const here = n === Math.min(reached, count) && !done;
        const passed = n < reached;
        const ahead = n > reached;
        const prize = n % STICKER_EVERY === 0;
        const s = prize ? stickerAt(n) : undefined;
        const node = button(`level-node${passed ? ' passed' : ''}${here ? ' here' : ''}${ahead ? ' ahead' : ''}${prize ? ' prize' : ''}`, () => {
          if (ahead) return;
          void start(n);
        });
        node.dataset.level = String(n);
        node.dataset.state = here ? 'here' : passed ? 'passed' : 'ahead';
        if (prize) node.dataset.prize = s ? 'won' : 'open';
        node.setAttribute('aria-label', `${ui('levelOf', { n, m: count })}${prize ? `. ${ui('levelSticker', { n })}` : ''}`);
        if (prize && s) node.append(stickerDefs(), stickerArt(s, 'node-sticker'));
        else if (prize) node.append(pic('wrapped-gift', 'node-gift'));
        node.append(h('span', { class: 'node-n' }, String(n)));
        if (g.levelInfo?.(p.age, n)?.lesson) {
          node.dataset.lesson = '1';
          node.append(pic('open-book', 'node-lesson'));
        }
        if (here) node.append(h('span', { class: 'node-here', title: ui('levelHere') }, pic(CHALLENGE_PIC[setting], 'node-you')));
        row.append(node);
      }
      kids.push(row);
      // (the climb ends at 100; above this line the levels stay as hard as that)
      if (count > LEVELS && r * PER_ROW === LEVELS) kids.push(h('p', { class: 'level-extra' }, ui('levelExtra')));
    }
    path.replaceChildren(...kids);
  }

  function focus(): void {
    // The map shows the whole climb; it opens at the level the child has got to.
    requestAnimationFrame(() => {
      const here = path.querySelector<HTMLElement>('.level-node.here') ?? path.querySelector<HTMLElement>('.level-node[data-level="1"]');
      here?.scrollIntoView({ block: 'center', behavior: 'auto' });
    });
  }

  draw();
  focus();
  const el = h('main', { class: 'screen levelmap-screen' },
    topBar({ title: t(g.title), say: [t(g.title)], right: [playerChip()] }),
    h('div', { class: 'map-head' }, h('small', { class: 'map-setting-label' }, ui('levelSetting')), settingRow, h('div', { class: 'map-go' }, info, play)),
    scroller,
  );
  return { el };
}
