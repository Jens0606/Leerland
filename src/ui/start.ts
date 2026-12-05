// After a child taps their animal: choose the age level and how much of a
// challenge it should be. The choice of last time is already selected, so
// one tap on "Play" carries on.
import { go, state, type Screen } from '../app';
import { saveProfile } from '../db';
import { t } from '../i18n';
import { AGE_BANDS, AGE_LABEL, AGE_SAY, CHALLENGES, CHALLENGE_PIC, CHALLENGE_SAY, type AgeBand, type Challenge } from '../levels';
import { say } from '../voice/player';
import { button, h, pic } from './dom';
import { avatar, langSwitch, speaker, topBar } from './common';

const AGE_PIC: Record<AgeBand, string> = { '3-5': 'baby-chick', '6-8': 'monkey', '9-11': 'owl' };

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
  for (const c of CHALLENGES) {
    const b = button('level-card', () => {
      challenge = c as Challenge;
      draw();
      void say(t(CHALLENGE_SAY[c]));
    }, pic(CHALLENGE_PIC[c]), h('span', { class: 'level-name' }, t(CHALLENGE_SAY[c])));
    b.dataset.challenge = c;
    challenges.append(b);
  }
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
        challenges,
        play)),
  );
  return { el };
}
