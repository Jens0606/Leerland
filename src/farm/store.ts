// Where a child's farm is kept (on the device, with everything else), and
// how a finished round of a learning game reaches it.
import { getValue, setValue } from '../db';
import { type GradeBand } from '../levels';
import { GAMES, ISLANDS, game, offeredAt } from '../games/registry';
import { dayNumber } from './daily';
import { creditRound, fillJobs, fillOrders, mend, type Farm, type PlayContext } from './logic';

// The farm was made again, bigger (version 2): it starts fresh under a new key.
const key = (profileId: string) => `farm2:${profileId}`;

export async function loadFarm(profileId: string): Promise<Farm> {
  const farm = mend(await getValue<Partial<Farm>>(key(profileId)));
  // a job for an island of the old map (letters, numbers, ...) is dropped: new jobs are made for the subject islands
  farm.jobs = farm.jobs.filter((j) => j.type !== 'island' || ISLANDS.some((i) => i.id === j.island));
  return farm;
}

export async function saveFarm(profileId: string, farm: Farm): Promise<void> {
  await setValue(key(profileId), farm);
}

/**
 * Where the child can play at this grade band: jobs are only given for these.
 * (Not for the games for two: a job must be one the child can do alone.)
 */
export function playContext(age: GradeBand): PlayContext {
  const mine = GAMES.filter((g) => offeredAt(g, age) && !g.fun);
  return {
    islands: ISLANDS.map((i) => i.id).filter((id) => mine.some((g) => g.island === id)),
    games: mine.length,
  };
}

/** A round is finished: the farm gets its water. Returns how much. */
export async function farmRound(profileId: string, age: GradeBand, gameId: string, stars: number): Promise<number> {
  const farm = await loadFarm(profileId);
  const ctx = playContext(age);
  fillJobs(farm, ctx, Math.random, dayNumber(new Date()));
  const { water } = creditRound(farm, { stars, game: gameId, island: game(gameId)?.island ?? '' });
  fillOrders(farm, Math.random);
  await saveFarm(profileId, farm);
  return water;
}
