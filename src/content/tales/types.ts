// Stories, written for Leerland in Afrikaans and English. Two kinds:
// stories that are read to the child, page by page, with pictures and
// questions answered with pictures; and stories the child reads alone,
// with written questions.
import type { AgeBand } from '../../levels';

export interface Both {
  af: string;
  en: string;
}

export interface TalePage {
  /** pictures: word ids, or names of other pictures in the app */
  pics: string[];
  text: Both;
}

export interface TaleOption {
  /** a picture word: its picture, with its word underneath */
  word?: string;
  /** a written answer (with `pic`, a picture and this underneath) */
  text?: Both;
  pic?: string;
}

export interface TaleQuestion {
  ask: Both;
  /** the first one is right; they are mixed when the question is asked */
  options: TaleOption[];
}

export interface Tale {
  id: string;
  /** read to the child, or read alone */
  kind: 'heard' | 'read';
  ages: AgeBand[];
  title: Both;
  /** word id or picture name for the cover */
  pic: string;
  pages: TalePage[];
  questions: TaleQuestion[];
}

const both = (af: string, en: string): Both => ({ af, en });

/** A page: pictures (separated by spaces), then the text in Afrikaans and in English. */
export const P = (pics: string, af: string, en: string): TalePage => ({ pics: pics ? pics.split(' ') : [], text: both(af, en) });

/** A question answered with pictures: the question in both languages, then the word ids, the right one first. */
export const QP = (af: string, en: string, words: string): TaleQuestion => ({ ask: both(af, en), options: words.split(' ').map((word) => ({ word })) });

/** A question answered in writing: the question, then pairs of answers (Afrikaans, English), the right one first. */
export const QT = (af: string, en: string, ...answers: Array<[string, string]>): TaleQuestion => ({ ask: both(af, en), options: answers.map(([a, e]) => ({ text: both(a, e) })) });

export const tale = (id: string, kind: Tale['kind'], ages: AgeBand[], pic: string, titleAf: string, titleEn: string, pages: TalePage[], questions: TaleQuestion[]): Tale =>
  ({ id, kind, ages, pic, title: both(titleAf, titleEn), pages, questions });
