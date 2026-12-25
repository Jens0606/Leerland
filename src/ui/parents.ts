// The parents' area, behind the PIN: the children, sound, language, the
// clock, the PIN itself, and the notice of a newer version.
import { READ_MODES, readMode, type ReadMode } from './readopts';
import { back, go, lockParent, parentIsUnlocked, refresh, state, switchLang, unlockParent, updateSettings, type Screen } from '../app';
import { LANGS, LANG_NAME, lang, ui, type UiKey } from '../i18n';
import { isApp } from '../platform';
import { button, h, icon } from './dom';
import { avatar, dialog, starBadge, topBar } from './common';
import { totalHave } from '../wallet';
import { deleteProfile, newProfileId, saveProfile } from '../db';
import { GAMES } from '../games/registry';
import { AVATARS } from '../i18n';
import { COLOURS } from './profile-edit';
import { childProfiles, newTestProfile, setUnlockAll, testProfileOf } from '../testmode-core';
import { reloadProfiles } from '../app';
import { pinChooser, pinGate } from './pinpad';
import { voiceSpeedPicker } from './voice-speed';
import { GRADE_LABEL } from '../levels';
import { speedFor } from '../voice/speed';
import { editProfile } from './profile-edit';
import { dataCards, updateCheck } from './data-card';
import { APK_URL, checkForUpdate, currentVersion, loadKnown, newerVersion, type Known } from './update';

function toggle(name: string, label: string, on: boolean, onChange: (on: boolean) => void, hint?: string): HTMLElement {
  const sw = h('button', { class: `switch ${on ? 'on' : ''}`, type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': label, 'data-setting': name }, h('span', { class: 'knob' }));
  sw.addEventListener('click', () => {
    on = !on;
    sw.classList.toggle('on', on);
    sw.setAttribute('aria-checked', String(on));
    onChange(on);
  });
  return h('label', { class: 'setting' }, h('span', { class: 'setting-text' }, h('span', {}, label), hint ? h('small', {}, hint) : null), sw);
}

/** "Read the answers aloud": Always / Grades 1–3 only / Off. */
function readAnswersSetting(): HTMLElement {
  const row = h('div', { class: 'segmented read-answers' });
  const names: Record<ReadMode, string> = { always: ui('readAlways'), young: ui('readYoung'), off: ui('readOff') };
  for (const m of READ_MODES) {
    const b = button(m === readMode() ? 'seg on' : 'seg', () => {
      for (const x of row.children) x.classList.toggle('on', x === b);
      void updateSettings({ readAnswers: m });
    }, names[m]);
    b.dataset.readMode = m;
    row.append(b);
  }
  return h('div', { class: 'setting-block' }, h('h2', {}, ui('readAnswers')), row, h('small', {}, ui('readAnswersHint')));
}

function updateCard(): HTMLElement {
  const el = h('section', { class: 'card update-card', hidden: true });
  const current = currentVersion();
  const show = (known: Known | null) => {
    const newer = newerVersion(current, known);
    if (newer === null) return;
    el.replaceChildren(
      h('h2', {}, ui('updateTitle', { v: `1.0.${newer}` })),
      h('p', {}, ui('updateText', { v: `1.0.${current}` })),
      ...(known?.notes ? [h('details', { class: 'release-notes-box' }, h('summary', {}, ui('whatsNew')), h('p', { class: 'release-notes' }, known.notes))] : []),
      h('a', { class: 'btn primary', href: APK_URL, target: '_blank', rel: 'noopener' }, ui('updateGet')),
    );
    el.hidden = false;
  };
  show(loadKnown());
  void checkForUpdate().then(show);
  return el;
}

/** The test profile: made with one tap, never counted in any child's report. */
function testSection(): HTMLElement {
  const card = h('section', { class: 'card test-card', 'data-section': 'test' }, h('h2', {}, ui('testSection')), h('small', {}, ui('testHint')));
  const existing = testProfileOf(state.profiles);
  if (!existing) {
    const make = button('primary add-test', async () => {
      const used = new Set(state.profiles.map((x) => x.animal));
      const animal = AVATARS.find((a) => !used.has(a)) ?? AVATARS[0];
      await saveProfile(newTestProfile({ id: newProfileId(), name: ui('testProfileName'), animal, colour: COLOURS[state.profiles.length % COLOURS.length], lang: lang() }));
      await reloadProfiles();
      await refresh();
    }, icon('plus'), ui('testCreate'));
    card.append(make);
    return card;
  }
  const p = existing;
  const row = h('div', { class: 'child-row test-row-profile' }, avatar(p, 'small'), h('span', { class: 'child-name' }, p.name), h('span', { class: 'test-badge' }, ui('testBadge')), starBadge(totalHave(p)));
  row.dataset.profile = p.id;
  const unlock = toggle('unlock-all', ui('testUnlockAll'), p.unlockAll === true, (on) => {
    setUnlockAll(p, on, GAMES.map((g) => g.id));
    void saveProfile(p);
  }, ui('testUnlockAllHint'));
  const remove = button('plain danger', () => {
    const ask = dialog('confirm-dialog', h('p', {}, ui('testRemoveAsk')), h('div', { class: 'dialog-actions' },
      button('plain', () => ask.close(), ui('cancel')),
      button('danger', async () => {
        await deleteProfile(p.id);
        await reloadProfiles();
        ask.close();
        await refresh();
      }, ui('removeYes'))));
  }, ui('testRemove'));
  remove.dataset.action = 'remove-test';
  card.append(row, unlock, remove);
  return card;
}

type TabId = 'children' | 'sound' | 'backup' | 'about';
const TABS: TabId[] = ['children', 'sound', 'backup', 'about'];
const TAB_LABEL: Record<TabId, UiKey> = { children: 'tabChildren', sound: 'tabSound', backup: 'tabBackup', about: 'tabAbout' };
/** the tab open now (kept while the app runs, so that the area comes back where the parent was) */
let tab: TabId = 'children';

export function parentsScreen(): Screen {
  if (!parentIsUnlocked()) {
    const el = h('main', { class: 'screen parents locked' },
      topBar({ title: ui('parentsArea') }),
      h('div', { class: 'card pin-card' }, pinGate(() => {
        unlockParent();
        void refresh();
      })));
    return { el };
  }
  unlockParent(); // every visit keeps it open a little longer

  const children = h('div', { class: 'child-list' });
  for (const p of childProfiles(state.profiles)) {
    const progress = button('plain', () => go(`/progress/${p.id}`), icon('chart'), h('span', {}, ui('progress')));
    progress.dataset.action = 'progress';
    progress.setAttribute('aria-label', ui('progress'));
    const edit = button('plain', async () => {
      await editProfile(p);
      await refresh();
    }, icon('pen'), h('span', {}, ui('editChild')));
    edit.dataset.action = 'edit';
    const row = h('div', { class: 'child-row' }, avatar(p, 'small'), h('span', { class: 'child-name' }, p.name), h('span', { class: 'child-grade' }, GRADE_LABEL[p.age]), starBadge(totalHave(p)),
      progress, edit);
    row.dataset.profile = p.id;
    children.append(row);
  }
  if (childProfiles(state.profiles).length === 0) children.append(h('p', { class: 'empty' }, ui('noChildren')));
  const add = button('primary add-child', async () => {
    await editProfile();
    await refresh();
  }, icon('plus'), ui('addChild'));

  const testCard = testSection();

  const langs = h('div', { class: 'segmented' });
  for (const l of LANGS) {
    const b = button(l === lang() ? 'seg on' : 'seg', () => void switchLang(l, true), LANG_NAME[l]);
    b.dataset.lang = l;
    langs.append(b);
  }

  const changePin = button('plain', () => {
    const dlg = dialog('pin-dialog');
    dlg.el.firstElementChild!.append(pinChooser(() => {
      dlg.close();
      const ok = dialog('confirm-dialog', h('p', {}, ui('pinChanged')), h('div', { class: 'dialog-actions' }, button('primary', () => ok.close(), ui('close'))));
    }, () => dlg.close()));
  }, icon('lock'), ui('changePin'));

  const version = String(import.meta.env.VITE_BUILD ?? 'dev');
  // The area is four tabs, so that a parent sees a handful of things at a time: the children, sound and language,
  // backup, and about the app. Notices (a newer version, damaged data, the recovery code) stay above the tabs.
  const data = dataCards();
  const notices = data.filter((c) => c.dataset.section !== 'data');
  const panels: Record<TabId, HTMLElement[]> = {
    children: [
      h('section', { class: 'card' }, h('h2', {}, ui('profiles')), children, add),
      (() => {
        const b = button('plain tasks-link', () => go('/tasks'), ui('tasksOpenLink'));
        b.dataset.action = 'all-tasks';
        return h('section', { class: 'card' }, b);
      })(),
      testCard,
    ],
    sound: [
      h('section', { class: 'card' },
        h('h2', {}, ui('sound')),
        toggle('voice', ui('soundVoice'), state.settings.voice, (on) => void updateSettings({ voice: on })),
        toggle('sfx', ui('soundEffects'), state.settings.sfx, (on) => void updateSettings({ sfx: on })),
        toggle('music', ui('soundMusic'), state.settings.music, (on) => void updateSettings({ music: on }), ui('soundMusicHint')),
        h('h2', {}, ui('voiceSpeedGlobal')),
        voiceSpeedPicker(speedFor(null, state.settings.voiceSpeed), (s) => void updateSettings({ voiceSpeed: s }))),
      (() => {
        const b = button('plain own-link', () => go('/voice'), icon('speaker'), ui('ownOpen'));
        b.dataset.action = 'own-voice';
        return h('section', { class: 'card' }, h('h2', {}, ui('ownTitle')), h('small', {}, ui('ownOpenHint')), b);
      })(),
      h('section', { class: 'card' },
        h('h2', {}, ui('language')),
        langs,
        h('small', {}, ui('languageHint')),
        readAnswersSetting(),
        toggle('timers', ui('timers'), state.settings.timers, (on) => void updateSettings({ timers: on }), ui('timersHint'))),
    ],
    backup: data.filter((c) => c.dataset.section === 'data'),
    about: [
      h('section', { class: 'card' },
        h('h2', {}, ui('about')),
        changePin,
        h('p', {}, ui('aboutPrivacy')),
        h('p', { class: 'version' }, `Leerland ${isApp ? ui('appKind') : ui('webKind')} · ${ui('version')} ${version}`),
        updateCheck(),
        isApp ? null : h('a', { class: 'btn plain', href: APK_URL, target: '_blank', rel: 'noopener' }, ui('getApp')),
        h('p', { class: 'note' }, ui('credits')),
        h('p', { class: 'note' }, ui('creditsMeshes'))),
    ],
  };
  const tabs = h('div', { class: 'segmented parents-tabs', role: 'tablist' });
  const body = h('div', { class: 'parents-body' }, updateCard(), ...notices, tabs);
  const pages = h('div', { class: 'parents-pages' });
  const open = (id: TabId) => {
    tab = id;
    for (const b of tabs.children) {
      b.classList.toggle('on', (b as HTMLElement).dataset.tab === id);
      b.setAttribute('aria-selected', String((b as HTMLElement).dataset.tab === id));
    }
    pages.replaceChildren(...panels[id]);
    pages.dataset.tab = id;
  };
  for (const id of TABS) {
    const b = button('seg', () => open(id), ui(TAB_LABEL[id]));
    b.dataset.tab = id;
    b.setAttribute('role', 'tab');
    tabs.append(b);
  }
  open(tab);
  body.append(pages);
  const el = h('main', { class: 'screen parents' },
    topBar({
      title: ui('parentsArea'),
      back: () => {
        lockParent();
        tab = 'children';
        back();
      },
    }),
    body,
  );
  return { el };
}
