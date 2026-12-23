// The shapes of the question topics and the little functions that write them (see know/ for the topics).
export interface Both {
  af: string;
  en: string;
}

export interface Thing {
  id: string;
  /** a picture of the picture set */
  pic?: string;
  /** a flag drawn by the app (see ui/flags.ts) */
  flag?: string;
  af: string;
  en: string;
}

export interface Fact {
  /** answers of the same set are the wrong answers for each other */
  set: string;
  q: Both;
  a: Both;
  /** only at the hardest step */
  hard?: boolean;
}

export interface Topic {
  id: string;
  things: Thing[];
  facts: Fact[];
  /** what the "tap the ..." question says: a thing, or a flag */
  tap: 'knowTap' | 'knowTapFlag';
  /** what the picture question asks */
  what: 'knowWhat' | 'knowWhatFlag';
  /** the first levels ("tap the ...") use only the first `core` things: the ones that are the topic itself (shapes for the shapes quiz, instruments for music); the rest come from level 3 */
  core?: number;
}

export const T = (id: string, pic: string, af: string, en: string): Thing => ({ id, pic, af, en });
export const FL = (id: string, af: string, en: string): Thing => ({ id, flag: id, af, en });
export const F = (set: string, qaf: string, qen: string, aaf: string, aen: string, hard = false): Fact => ({ set, q: { af: qaf, en: qen }, a: { af: aaf, en: aen }, ...(hard ? { hard } : {}) });

