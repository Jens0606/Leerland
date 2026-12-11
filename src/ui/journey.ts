// "My journey": a trail for every activity, with a stop for each of the five
// levels. A stop is lit when the child has had three stars there; the next
// one to reach is marked.
import { go, state, type Screen } from '../app';
import { listRounds, type RoundRecord } from '../db';
import { GAMES, ISLANDS, offeredAt } from '../games/registry';
import { t, ui } from '../i18n';
import { CHALLENGES, CHALLENGE_PIC, CHALLENGE_SAY, normChallenge, type Challenge } from '../levels';
import { say } from '../voice/player';
import { h, pic } from './dom';
import { playerChip, topBar } from './common';

/** For each game: the rounds played, and at which levels three stars were had. */
export function journeyOf(rounds: RoundRecord[]): Map<string, { rounds: number; threes: Record<Challenge, number>; played: Record<Challenge, number> }> {
  const out = new Map<string, { rounds: number; threes: Record<Challenge, number>; played: Record<Challenge, number> }>();
  const zero = (): Record<Challenge, number> => ({ gentle: 0, normal: 0, hard: 0 });
  for (const r of rounds) {
    const j = out.get(r.game) ?? { rounds: 0, threes: zero(), played: zero() };
    j.rounds++;
    const c = normChallenge(r.challenge);
    j.played[c]++;
    if (r.stars === 3) j.threes[c]++;
    out.set(r.game, j);
  }
  return out;
}

export async function journeyScreen(): Promise<Screen> {
  const p = state.profile!;
  const journey = journeyOf(await listRounds(p.id));
  const title = t('journeyTitle');
  const body = h('div', { class: 'journey' });
  for (const island of ISLANDS) {
    const games = GAMES.filter((g) => g.island === island.id && offeredAt(g, p.age) && !g.fun);
    if (!games.length) continue;
    const section = h('section', { class: 'journey-island', 'data-island': island.id }, h('h2', {}, pic(island.pic, 'journey-pic'), t(island.title)));
    for (const g of games) {
      const j = journey.get(g.id);
      // the farthest level with three stars; the next stop is where to go
      let far = -1;
      CHALLENGES.forEach((c, i) => {
        if (j && j.threes[c] > 0) far = i;
      });
      const trail = h('div', { class: 'trail' });
      CHALLENGES.forEach((c, i) => {
        const stop = h('span', { class: `stop${i <= far ? ' done' : ''}${i === far + 1 ? ' next' : ''}`, 'data-level': c, 'data-state': i <= far ? 'done' : i === far + 1 ? 'next' : 'far', title: t(CHALLENGE_SAY[c]) }, pic(CHALLENGE_PIC[c], 'stop-pic'));
        trail.append(stop);
        if (i < CHALLENGES.length - 1) trail.append(h('span', { class: `trail-line${i < far ? ' done' : ''}` }));
      });
      section.append(h('div', { class: 'journey-row', 'data-game': g.id, 'data-far': far }, pic(g.pic, 'journey-game-pic'), h('span', { class: 'journey-name' }, t(g.title)), trail,
        h('small', { class: 'journey-rounds' }, j ? (j.rounds === 1 ? ui('roundsOne') : ui('roundsN', { n: j.rounds })) : ui('journeyNone'))));
    }
    body.append(section);
  }
  const el = h('main', { class: 'screen journey-screen' }, topBar({ back: () => go('/map'), title, say: [title], right: [playerChip()] }), body);
  void say(title);
  return { el };
}
