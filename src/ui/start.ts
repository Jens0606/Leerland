// After a child taps their animal: choose the age level and how much of a
// challenge it should be. The choice of last time is already selected, so
// one tap on "Play" carries on.
import { mapsOn } from '../games/levelplay';
import { go, state, type Screen } from '../app';
import { saveProfile } from '../db';
import { t, ui } from '../i18n';
import { AGE_BANDS, AGE_LABEL, AGE_SAY, CHALLENGES, CHALLENGE_PIC, CHALLENGE_SAY, UNLOCK_THREES, levelsOpen, type AgeBand, type Challenge } from '../levels';
import { say } from '../voice/player';
import { button, h, pic } from './dom';
import { avatar, langSwitch, speaker, topBar } from './common';

const AGE_PIC: Record<AgeBand, string> = { '3-5': 'baby-chick', '6-8': 'monkey', '9-11': 'owl' };

/** Switched on by tests so that every level can be chosen. */
function unlockAll(): boolean {
  try {
    return localStorage.getItem('leerland-unlock-all') === 'yes';
  } catch {
    return false;
  }
}

export function startScreen(): Screen {
  const p = state.profile!;
  let age = p.age;
  let challenge = p.challenge;
  const ages = h('div', { class: 'level-row ages' });
  const challenges = h('div', { class: 'level-row challenges' });
  const draw = () => {
    [...ages.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.age === age));
    [...challenges.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.challenge === challenge));
  };
  for (const a of AGE_BANDS) {
    const b = button('level-card', () => {
      age = a as AgeBand;
      draw();
      void say(t(AGE_SAY[a]));
    }, pic(AGE_PIC[a]), h('span', { class: 'level-big' }, AGE_LABEL[a]));
    b.dataset.age = a;
    ages.append(b);
  }
  // a level is earned: three stars in some rounds of the one before it (tests may open them all)
  const open = unlockAll() ? CHALLENGES.length : levelsOpen(p.threes, p.challenge);
  CHALLENGES.forEach((c, i) => {
    const locked = i >= open;
    const b = button(`level-card${locked ? ' locked' : ''}`, () => {
      if (locked) {
        void say(t(CHALLENGE_SAY[c]));
        return;
      }
      challenge = c as Challenge;
      draw();
      void say(t(CHALLENGE_SAY[c]));
    }, locked ? pic('locked') : pic(CHALLENGE_PIC[c]), h('span', { class: 'level-name' }, t(CHALLENGE_SAY[c])),
    locked ? h('span', { class: 'level-lock' }, ui('levelLocked', { n: UNLOCK_THREES[c], name: t(CHALLENGE_SAY[CHALLENGES[i - 1]]) })) : null);
    b.dataset.challenge = c;
    if (locked) b.dataset.locked = '1';
    challenges.append(b);
  });
  const play = button('primary play', async () => {
    p.age = age;
    p.challenge = challenge;
    await saveProfile(p);
    go('/map');
  }, t('play'));
  draw();
  const el = h('main', { class: 'screen start' },
    topBar({ right: [langSwitch()] }),
    h('div', { class: 'start-body' },
      h('div', { class: 'start-who' }, avatar(p, 'big'), h('div', { class: 'profile-name' }, p.name)),
      h('div', { class: 'start-levels' },
        h('div', { class: 'spoken' }, h('h1', {}, t('chooseLevel')), speaker(() => t('chooseLevel'))),
        ages,
        // with the map of levels, the difficulty is chosen on the map of each activity
        mapsOn() ? null : challenges,
        play)),
  );
  return { el };
}
