/** What is recorded: the name of a letter, its sound, the sound of a pair of letters, or a short word. */
export type OwnKind = 'name' | 'sound' | 'vowel' | 'word';

/** One line of the recording screen (src/voice/own-list.json, written by npm run voice:recordings). */
export interface OwnRow {
  /** the name of the recording, without an ending: it stays the same when the way the computer says the clip changes */
  file: string;
  kind: OwnKind;
  /** the letter, the pair of letters or the word */
  of: string;
  /** a word in which the sound is heard */
  like?: string;
  /** other letters that share this clip ("sound:k") */
  also?: string[];
  /** the clips that this recording takes the place of */
  keys: string[];
}
