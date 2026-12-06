// Who sits where at a game for two: turning the chosen seats into players.
import { state, type Seat } from '../../app';
import type { Profile } from '../../db';
import { AVATARS, lang, ui } from '../../i18n';
import type { Player } from './logic';

export const playerOf = (p: Profile): Player => ({ id: p.id, name: p.name, animal: p.animal, colour: p.colour, lang: p.lang, age: p.age, challenge: p.challenge });

/** The animal of a visiting friend: one that none of the children has. */
export function guestAnimal(taken: string[]): Player['animal'] {
  return AVATARS.find((a) => !taken.includes(a) && !state.profiles.some((p) => p.animal === a)) ?? AVATARS.find((a) => !taken.includes(a))!;
}

/** The two players of the chosen seats, or null when a seat is empty or a child has gone. */
export function playersOfSeats(seats: readonly [Seat, Seat] | undefined | null): [Player, Player] | null {
  if (!seats) return null;
  const taken: string[] = [];
  const out: Player[] = [];
  for (const seat of seats) {
    if ('id' in seat) {
      const p = state.profiles.find((x) => x.id === seat.id);
      if (!p) return null;
      taken.push(p.animal);
      out.push(playerOf(p));
    } else {
      const animal = guestAnimal(taken);
      taken.push(animal);
      out.push({ id: null, name: seat.guest.trim() || ui('duelGuest'), animal, colour: '#c9d6df', lang: lang(), age: seat.age, challenge: 'normal' });
    }
  }
  return out as [Player, Player];
}
