// "Play time is over for today": what a child sees when the limit a parent
// set has been reached. Friendly, nothing is lost, and a parent can allow
// more with the PIN.
import { chooseProfile, go, parentIsUnlocked, replace, state, type Screen } from '../app';
import { t, ui } from '../i18n';
import { clockAllow, clockIsUp } from '../playclock';
import { say } from '../voice/player';
import { button, h, icon, pic } from './dom';
import { avatar, dialog, speaker } from './common';
import { askPin } from './pinpad';

/** The little notice two minutes before the end. */
export function timeSoonNotice(): void {
  document.querySelector('.time-soon')?.remove();
  const el = h('div', { class: 'time-soon', role: 'status' }, pic('hourglass-not-done'), h('span', {}, t('timeSoon')));
  document.body.append(el);
  void say(t('timeSoon'), { after: true });
  window.setTimeout(() => el.remove(), 7000);
}

async function moreTime(): Promise<void> {
  if (!(parentIsUnlocked() || (await askPin()))) return;
  const allow = async (minutes: number | 'free') => {
    await clockAllow(minutes);
    dlg.close();
    replace('/map');
  };
  const choice = (label: string, minutes: number | 'free') => {
    const b = button('primary', () => void allow(minutes), label);
    b.dataset.allow = String(minutes);
    return b;
  };
  const dlg = dialog('more-time-dialog',
    h('h2', {}, ui('moreTime')),
    h('div', { class: 'more-time-choices' },
      choice(ui('plusMinutes', { n: 15 }), 15),
      choice(ui('plusMinutes', { n: 30 }), 30),
      choice(ui('freeToday'), 'free')),
    h('div', { class: 'dialog-actions' }, button('plain', () => dlg.close(), ui('cancel'))));
}

export function timeUpScreen(): Screen {
  const p = state.profile!;
  if (!clockIsUp()) {
    replace('/map');
    return { el: h('main', {}) };
  }
  const home = button('round big', () => {
    chooseProfile(null);
    go('/profiles');
  }, icon('home'));
  home.setAttribute('aria-label', t('back'));
  home.dataset.action = 'home';
  const parent = button('pill parents-btn', () => void moreTime(), icon('lock'), h('span', {}, ui('parents')));
  parent.dataset.action = 'more-time';
  const el = h('main', { class: 'screen timeup' },
    h('header', { class: 'topbar' }, h('div', { class: 'bar-side' }), h('div', { class: 'bar-mid' }), h('div', { class: 'bar-side right' }, parent)),
    h('div', { class: 'timeup-body' },
      h('div', { class: 'timeup-sky' }, pic('crescent-moon', 'timeup-moon'), pic('glowing-star', 'timeup-star s1'), pic('glowing-star', 'timeup-star s2'), pic('glowing-star', 'timeup-star s3')),
      h('div', { class: 'timeup-sleeper' }, avatar(p, 'big'), pic('zzz', 'timeup-zzz')),
      h('div', { class: 'spoken' }, h('h1', {}, t('timeOver')), speaker(() => t('timeOver'))),
      home),
  );
  void say(t('timeOver'), { after: true });
  return { el };
}
