// Making or changing a child's profile: a first name, an animal and a colour.
// This is the only place in the app where the on-screen keyboard is used,
// and it is for a parent.
import { reloadProfiles, state } from '../app';
import { word } from '../content/words';
import { takeSnapshot } from '../backup';
import { deleteProfile, newProfileId, saveProfile, type Profile } from '../db';
import { AVATARS, lang, t, ui, type Avatar } from '../i18n';
import { GRADE_BANDS, GRADE_LABEL, GRADE_PIC, GRADE_SAY, type GradeBand } from '../levels';
import { button, h, pic } from './dom';
import { avatar, dialog } from './common';
import { voiceSpeedPicker } from './voice-speed';
import { speedFor } from '../voice/speed';

export const COLOURS = ['#ffd166', '#f79d65', '#ef767a', '#c77dff', '#7fb7ff', '#56cfe1', '#80ed99', '#b5c99a'];

/** Opens the editor. Resolves with the saved profile, or null when cancelled or removed. */
export function editProfile(existing?: Profile): Promise<Profile | null> {
  return new Promise((resolve) => {
    const used = new Set(state.profiles.filter((p) => p.id !== existing?.id).map((p) => p.animal));
    const draft = {
      name: existing?.name ?? '',
      animal: existing?.animal ?? (AVATARS.find((a) => !used.has(a)) ?? AVATARS[0]),
      colour: existing?.colour ?? COLOURS[state.profiles.length % COLOURS.length],
      gender: (existing?.gender ?? 'other') as NonNullable<Profile['gender']>,
      // the grade: a new child has none until the parent chooses one
      age: existing?.age as GradeBand | undefined,
      // stays unset until a parent chooses, so that the default of the child's band keeps following their grade
      voiceSpeed: existing?.voiceSpeed as number | undefined,
    };
    const preview = h('div', { class: 'edit-preview' });
    const name = h('input', {
      class: 'name-input',
      type: 'text',
      maxlength: 14,
      autocomplete: 'off',
      autocapitalize: 'words',
      spellcheck: 'false',
      enterkeyhint: 'done',
      placeholder: ui('firstName'),
      'aria-label': ui('firstName'),
      value: draft.name,
    });
    const animals = h('div', { class: 'choice-grid animals' });
    const colours = h('div', { class: 'choice-grid colours' });
    const genders = h('div', { class: 'choice-grid genders' });
    const grades = h('div', { class: 'choice-grid grades' });
    const save = button('primary', () => void finish(), ui('save'));
    const draw = () => {
      preview.replaceChildren(avatar(draft, 'big'));
      [...animals.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.animal === draft.animal));
      [...colours.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.colour === draft.colour));
      [...genders.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.gender === draft.gender));
      [...grades.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.grade === draft.age));
      save.disabled = draft.name.trim().length === 0 || !draft.age;
    };
    for (const a of AVATARS) {
      const b = button('choice', () => {
        draft.animal = a;
        draw();
      }, pic(word(a).pic));
      b.dataset.animal = a;
      b.setAttribute('aria-label', word(a)[lang()]);
      animals.append(b);
    }
    for (const [g, picName, label] of [['girl', 'girl', 'genderGirl'], ['boy', 'boy', 'genderBoy'], ['other', 'sparkles', 'genderOther']] as const) {
      const b = button('choice gender', () => {
        draft.gender = g;
        draw();
      }, pic(picName), h('small', {}, ui(label)));
      b.dataset.gender = g;
      genders.append(b);
    }
    for (const a of GRADE_BANDS) {
      const b = button('choice grade', () => {
        draft.age = a;
        draw();
      }, pic(GRADE_PIC[a]), h('small', {}, GRADE_LABEL[a]));
      b.dataset.grade = a;
      b.setAttribute('aria-label', t(GRADE_SAY[a]));
      grades.append(b);
    }
    for (const c of COLOURS) {
      const b = button('choice colour', () => {
        draft.colour = c;
        draw();
      });
      b.dataset.colour = c;
      b.style.background = c;
      colours.append(b);
    }
    name.addEventListener('input', () => {
      draft.name = name.value;
      draw();
    });
    name.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') name.blur();
    });
    const dlg = dialog('edit-dialog');
    const close = (result: Profile | null) => {
      dlg.close();
      resolve(result);
    };
    async function finish() {
      const p: Profile = existing
        ? { ...existing, name: draft.name.trim(), animal: draft.animal as Avatar, colour: draft.colour, age: draft.age ?? existing.age, gender: draft.gender, voiceSpeed: draft.voiceSpeed }
        : {
            id: newProfileId(),
            name: draft.name.trim(),
            animal: draft.animal as Avatar,
            colour: draft.colour,
            lang: lang(),
            age: draft.age ?? '2-3',
            gender: draft.gender,
            voiceSpeed: draft.voiceSpeed,
            challenge: 'gentle',
            stars: 0,
            spent: 0,
            createdAt: Date.now(),
          };
      await saveProfile(p);
      await reloadProfiles();
      close(p);
    }
    const remove = existing
      ? button('plain danger', () => {
          const ask = dialog('confirm-dialog',
            h('p', {}, ui('removeAsk', { name: existing.name })),
            h('div', { class: 'dialog-actions' },
              button('plain', () => ask.close(), ui('cancel')),
              button('danger', async () => {
                await takeSnapshot('before-remove').catch(() => undefined);
                await deleteProfile(existing.id);
                await reloadProfiles();
                ask.close();
                close(null);
              }, ui('removeYes'))));
        }, ui('remove'))
      : null;
    dlg.el.firstElementChild!.append(
      h('h2', {}, existing ? ui('editChild') : ui('newChild')),
      h('div', { class: 'edit-top' }, preview, h('div', { class: 'edit-name' }, name, h('small', {}, ui('firstNameHint')))),
      h('h3', {}, ui('chooseGrade')),
      grades,
      h('small', {}, ui('gradeHint')),
      h('h3', {}, ui('chooseAnimal')),
      animals,
      h('h3', {}, ui('chooseColour')),
      colours,
      h('h3', {}, ui('chooseGender')),
      genders,
      h('small', {}, ui('genderHint')),
      h('h3', {}, ui('voiceSpeed')),
      voiceSpeedPicker(speedFor(existing ?? { age: '2-3' }), (s) => { draft.voiceSpeed = s; }),
      h('small', {}, ui('voiceSpeedHint')),
      h('div', { class: 'dialog-actions' }, remove, button('plain', () => close(null), ui('cancel')), save),
    );
    draw();
  });
}
