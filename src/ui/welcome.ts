// The first start: a parent chooses the language, sets the PIN and adds the
// first child.
import { refresh, state, switchLang, unlockParent, type Screen } from '../app';
import { getSettings } from '../db';
import { LANGS, LANG_NAME, lang, ui } from '../i18n';
import { button, h } from './dom';
import { pinChooser } from './pinpad';

export function welcomeScreen(): Screen {
  const el = h('main', { class: 'screen welcome' });
  const stepLanguage = () => {
    const langs = h('div', { class: 'lang-choices' });
    for (const l of LANGS) {
      const b = button(`big-choice ${l === lang() ? 'on' : ''}`, () => void switchLang(l), LANG_NAME[l]);
      b.dataset.lang = l;
      langs.append(b);
    }
    el.replaceChildren(
      h('div', { class: 'card welcome-card' },
        h('img', { class: 'welcome-icon', src: `${import.meta.env.BASE_URL}favicon.svg`, alt: '' }),
        h('h1', {}, ui('welcomeTitle')),
        h('p', {}, ui('welcomeText')),
        langs,
        h('p', { class: 'note' }, ui('privacyNote')),
        button('primary', stepPin, ui('continue'))),
    );
  };
  const stepPin = () => {
    el.replaceChildren(
      h('div', { class: 'card welcome-card' },
        h('p', { class: 'pin-explain' }, ui('pinSetText')),
        pinChooser(async () => {
          state.settings = await getSettings();
          // The parent goes straight on to add the first child.
          unlockParent();
          history.replaceState(history.state, '', '#/parents');
          await refresh();
        }, stepLanguage)),
    );
  };
  stepLanguage();
  return { el };
}
