// What a guest likes and what bothers them most, worked out from the guest's number and name (so it stays the same all day and needs no saving).
// Pure. A guest likes one kind of thing and dislikes one: a liked thing adds a few points when it is used, a disliked worry weighs a little more.
import type { ZooVisitor } from './types';

export type Thing = 'pets' | 'photos' | 'snacks' | 'shade' | 'rides';
export const THINGS: readonly Thing[] = ['pets', 'photos', 'snacks', 'shade', 'rides'];
export type Dislike = 'litter' | 'queues' | 'crowds';
export const DISLIKES: readonly Dislike[] = ['litter', 'queues', 'crowds'];

type Who = Pick<ZooVisitor, 'id' | 'name'>;
export const likeOf = (v: Who): Thing => THINGS[(v.id * 5 + (v.name.charCodeAt(0) || 0)) % THINGS.length];
export const dislikeOf = (v: Who): Dislike => DISLIKES[(v.id + v.name.length) % DISLIKES.length];

/** The points a liked thing adds (a few). */
export const LIKE_BONUS = 4;
/** How much more a disliked worry weighs in a guest's mood. */
export const DISLIKE_WEIGHT = 1.5;

/** The kind of thing a catalogue tag is, for "likes". */
export const THING_OF_TAG: Readonly<Record<string, Thing>> = {
  food: 'snacks', snack: 'snacks', drink: 'snacks', restaurant: 'snacks', ride: 'rides', playground: 'rides', show: 'rides', bench: 'shade', petting: 'pets', photo: 'photos',
};
/** What a guest gets from using a thing of this tag: a few more points when it is what they like. */
export const likeBonus = (v: Who, tag: string): number => (THING_OF_TAG[tag] === likeOf(v) ? LIKE_BONUS : 0);
