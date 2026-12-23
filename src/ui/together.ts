// "Who plays together?": two seats, each a child of the app or a friend who is
// visiting (a typed name and an age). A visitor earns nothing.
import { childProfiles } from '../testmode-core';
import { chooseProfile, go, state, type Screen, type Seat } from '../app';
import { GRADE_BANDS, GRADE_LABEL, type GradeBand } from '../levels';
import { t, ui } from '../i18n';
import { say } from '../voice/player';
import { button, h } from './dom';
import { avatar, topBar } from './common';

export function togetherScreen(): Screen {
  const seats: [Seat | null, Seat | null] = [null, null];
  // a chosen pair is shown again when the screen is opened to change it
  if (state.together) {
    seats[0] = state.together.seats[0];
    seats[1] = state.together.seats[1];
  }
  const guestNames: [string, string] = ['', ''];
  const guestAges: [GradeBand, GradeBand] = ['2-3', '2-3'];
  seats.forEach((s, i) => {
    if (s && 'guest' in s) {
      guestNames[i] = s.guest;
      guestAges[i] = s.age;
    }
  });

  const play = button('primary play together-play', () => start(), t('play'));
  const note = h('p', { class: 'note together-note' });
  const columns = [0, 1].map((i) => h('section', { class: 'together-seat', 'data-seat': i }));

  const valid = (): boolean => {
    const [a, b] = seats;
    if (!a || !b) return false;
    if ('id' in a && 'id' in b && a.id === b.id) return false;
    // at least one of the two has a profile
    return 'id' in a || 'id' in b;
  };

  function draw() {
    columns.forEach((col, i) => {
      const seat = seats[i];
      const other = seats[1 - i];
      col.replaceChildren();
      col.append(h('h2', { class: 'together-title' }, ui('togetherPlayer', { n: i + 1 })));
      const cards = h('div', { class: 'together-cards' });
      for (const p of childProfiles(state.profiles)) {
        const taken = Boolean(other && 'id' in other && other.id === p.id);
        const b = button(`profile-card together-card${seat && 'id' in seat && seat.id === p.id ? ' on' : ''}`, () => {
          seats[i] = { id: p.id };
          draw();
        }, avatar(p, 'big'), h('span', { class: 'profile-name' }, p.name));
        b.dataset.profile = p.id;
        b.disabled = taken;
        cards.append(b);
      }
      // a friend who is visiting
      const isGuest = Boolean(seat && 'guest' in seat);
      const input = h('input', { class: 'name-input together-guest-name', type: 'text', maxlength: 14, placeholder: ui('togetherGuestName'), value: guestNames[i], 'aria-label': ui('togetherGuestName') }) as HTMLInputElement;
      input.addEventListener('input', () => {
        guestNames[i] = input.value;
        seats[i] = { guest: input.value, age: guestAges[i] };
        const was = card.classList.contains('on');
        card.classList.add('on');
        if (!was) draw2(i);
        update();
      });
      const ages = h('div', { class: 'duel-guest-ages' });
      for (const age of GRADE_BANDS) {
        const ab = button(`seg duel-guest-age${isGuest && guestAges[i] === age ? ' on' : ''}`, () => {
          guestAges[i] = age;
          seats[i] = { guest: guestNames[i], age };
          draw();
        }, GRADE_LABEL[age]);
        ab.dataset.guestAge = age;
        ages.append(ab);
      }
      const card = h('div', { class: `card together-guest${isGuest ? ' on' : ''}` }, h('strong', {}, ui('duelGuest')), input, h('small', {}, ui('duelGuestAge')), ages);
      cards.append(card);
      col.append(cards);
    });
    update();
  }
  // (typing in the name box must not redraw the box, or the keyboard would close)
  function draw2(_i: number) { /* the box is already drawn; only the buttons change */ }

  function update() {
    const ok = valid();
    play.disabled = !ok;
    const [a, b] = seats;
    // why "Play" is grey is said on the screen too
    const filled = (s: Seat | null) => Boolean(s && ('id' in s || s.guest.trim()));
    note.textContent = ok ? ui('togetherReady')
      : a && b && !('id' in a) && !('id' in b) ? ui('togetherNeedOne')
      : !filled(a) && !filled(b) ? ui('togetherPickTwo')
      : ui('togetherPickOther', { n: filled(a) ? 2 : 1 });
    note.dataset.state = ok ? 'ready' : 'wait';
    el.dataset.ready = ok ? '1' : '0';
  }

  function start() {
    if (!valid()) return;
    const [a, b] = seats as [Seat, Seat];
    // the first child with a profile is the one the app belongs to for now
    const mine = 'id' in a ? a.id : (b as { id: string }).id;
    const profile = state.profiles.find((p) => p.id === mine)!;
    chooseProfile(profile);
    state.together = { seats: [a, b] };
    go('/island/together');
  }

  const title = t('togetherWho');
  const el = h('main', { class: 'screen together' },
    topBar({ title, say: [title] }),
    h('div', { class: 'together-seats' }, ...columns),
    h('div', { class: 'together-actions' }, note, play));
  draw();
  void say(title);
  return { el };
}
