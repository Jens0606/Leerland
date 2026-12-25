// "Who is playing today?" – the first screen: one big button per child.
import { chooseProfile, go, state, unlockParent, parentIsUnlocked, type Screen } from '../app';
import { helloText, lang, t, ui } from '../i18n';
import { word } from '../content/words';
import { say } from '../voice/player';
import { button, h, icon } from './dom';
import { avatar, langSwitch, speaker, starBadge } from './common';
import { totalHave } from '../wallet';
import { childProfiles } from '../testmode-core';
import { askPin } from './pinpad';
import { mapsOn } from '../games/levelplay';

export async function openParents(): Promise<void> {
  if (parentIsUnlocked() || (await askPin())) {
    unlockParent();
    go('/parents');
  }
}

export function parentsButton(): HTMLButtonElement {
  const b = button('pill parents-btn', () => void openParents(), icon('lock'), h('span', {}, ui('parents')));
  return b;
}

export function profilesScreen(): Screen {
  chooseProfile(null);
  const grid = h('div', { class: 'profile-grid' });
  for (const p of state.profiles) {
    const b = button('profile-card', () => {
      chooseProfile(p);
      void say(helloText(lang(), word(p.animal)[lang()]));
      // (the grade is set by a parent, so the child goes straight to the islands; the test profile may choose)
      go(p.test || !mapsOn() ? '/start' : '/map');
    }, avatar(p, 'big'), h('span', { class: 'profile-name' }, p.name), p.test ? h('span', { class: 'test-badge' }, ui('testBadge')) : null, starBadge(totalHave(p)));
    b.dataset.profile = p.id;
    if (p.test) b.dataset.test = '1';
    grid.append(b);
  }
  if (state.profiles.length === 0) grid.append(h('p', { class: 'empty' }, ui('noChildren')));
  const together = button('pill together-btn', () => go('/together'), icon('plus'), h('span', {}, ui('togetherButton')));
  together.dataset.action = 'together';
  const el = h('main', { class: 'screen profiles' },
    h('header', { class: 'topbar' }, h('div', { class: 'bar-side' }, parentsButton()), h('div', { class: 'bar-mid' }), h('div', { class: 'bar-side right' }, langSwitch())),
    h('div', { class: 'spoken hero' }, h('h1', {}, t('whoPlays')), speaker(() => t('whoPlays'))),
    grid,
    childProfiles(state.profiles).length > 0 ? h('div', { class: 'profiles-together' }, together) : null,
  );
  return { el };
}
