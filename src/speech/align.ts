// Lines up what the tablet heard with the sentence the child was asked to read.
// Pure logic (no screen, no microphone), so that it can be tested well.
//
// A speech recogniser is never exact: it drops small words, writes numbers as
// digits, picks a word that sounds the same ("two" for "to") and is easily
// thrown by an accent. So a word is "read" when it matches in spelling or
// sound, "unsure" when it is only close, and "skipped" when nothing fits.
// None of these is a failure: the game only offers a skipped word again.

export type WordStatus = 'read' | 'unsure' | 'skipped' | 'pending';

/** Words written the same way once the accents, case and punctuation are gone. */
export function normalise(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/'/g, '')
    .replace(/[^a-z0-9]/g, '');
}

const NUMBER_WORDS: Record<string, string> = {
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20',
};

/** Words that sound the same in English, and a few the recogniser mixes up for children with an Afrikaans accent. */
const SAME_SOUND = [
  'to too two', 'their there theyre', 'here hear', 'see sea c', 'no know', 'one won', 'for four fore', 'be bee b', 'by buy bye', 'right write',
  'sun son', 'red read', 'new knew', 'would wood', 'eye i aye', 'our hour', 'meet meat', 'tail tale', 'pair pear pare', 'bear bare',
  'flower flour', 'night knight', 'wait weight', 'which witch', 'whole hole', 'wear where', 'plane plain', 'rain reign', 'sail sale',
  'mail male', 'made maid', 'heard herd', 'dear deer', 'hair hare', 'blue blew', 'break brake', 'ate eight', 'in inn', 'oh owe o',
  'your youre yore', 'am m', 'a uh ah', 'the da de thee', 'this dis', 'that dat', 'with wit wid', 'them dem', 'then den',
  'of ov', 'and an n', 'is iz', 'has haz', 'was wuz',
  'you u', 'why y', 'are r', 'okay ok',
].map((g) => g.split(' ').map(normalise));

const GROUP_OF = new Map<string, number>();
SAME_SOUND.forEach((g, i) => g.forEach((w) => { if (!GROUP_OF.has(w)) GROUP_OF.set(w, i); }));

/** Spelling boiled down to a rough sound, so that "phone" and "fone" or "knife" and "nife" meet. */
export function soundKey(word: string): string {
  return normalise(word)
    .replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/^wh/, 'w').replace(/^ps/, 's')
    .replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/tch/g, 'ch').replace(/dge/g, 'j')
    .replace(/ough$/, 'o').replace(/igh/g, 'i').replace(/gh/g, '')
    .replace(/th/g, 't').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/q/g, 'k').replace(/x/g, 'ks').replace(/z/g, 's')
    .replace(/([a-z])\1+/g, '$1')
    .replace(/e$/, '');
}

/** The fewest single-letter changes that turn one word into the other. */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
}

export type Match = 'same' | 'close' | 'none';

/** How well a heard word fits a target word. */
export function matchWords(target: string, heard: string): Match {
  const a = normalise(target);
  const b = normalise(heard);
  if (!a || !b) return 'none';
  const na = NUMBER_WORDS[a] ?? a;
  const nb = NUMBER_WORDS[b] ?? b;
  if (na === nb) return 'same';
  const ga = GROUP_OF.get(a);
  if (ga !== undefined && ga === GROUP_OF.get(b)) return 'same';
  // the sound key is too loose for very short words ("cat" and "cut" must not meet)
  if (a.length >= 4 && b.length >= 4 && soundKey(a) === soundKey(b)) return 'same';
  const d = editDistance(a, b);
  const longest = Math.max(a.length, b.length);
  if (longest >= 7 ? d <= 2 : longest >= 4 ? d <= 1 : longest === 3 && d <= 1 && a[0] === b[0]) return 'close';
  return 'none';
}

/** The words of a text, as they are written (punctuation stays with its word). */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter((w) => normalise(w).length > 0);
}

/** The words a recogniser gave back, ready to be compared. */
export function heardWords(text: string): string[] {
  return text.replace(/[-–—]/g, ' ').split(/\s+/).filter((w) => normalise(w).length > 0);
}

const COST_SAME = 0;
const COST_CLOSE = 0.35;
const COST_MISMATCH = 1;
const COST_SKIP = 1;
/** a word that was heard but is not in the text costs little: a child says "um", or repeats a word */
const COST_EXTRA = 0.3;

/**
 * Lines the heard words up with the target words, as in comparing two texts:
 * the cheapest way to turn one into the other. Returns a status for each target word.
 * With `partial` the child is still reading: the words after the last one heard are
 * "pending" and not "skipped".
 */
export function alignWords(target: readonly string[], heard: readonly string[], partial = false): WordStatus[] {
  const n = target.length;
  const m = heard.length;
  const fit = target.map((t) => heard.map((x) => matchWords(t, x)));
  const cost: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 1; i <= n; i++) cost[i][0] = i * COST_SKIP;
  for (let j = 1; j <= m; j++) cost[0][j] = j * COST_EXTRA;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const f = fit[i - 1][j - 1];
      const diag = cost[i - 1][j - 1] + (f === 'same' ? COST_SAME : f === 'close' ? COST_CLOSE : COST_MISMATCH);
      cost[i][j] = Math.min(diag, cost[i - 1][j] + COST_SKIP, cost[i][j - 1] + COST_EXTRA);
    }
  }
  const out: WordStatus[] = new Array<WordStatus>(n).fill('skipped');
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const f = fit[i - 1][j - 1];
      const diag = cost[i - 1][j - 1] + (f === 'same' ? COST_SAME : f === 'close' ? COST_CLOSE : COST_MISMATCH);
      if (Math.abs(cost[i][j] - diag) < 1e-9) {
        out[i - 1] = f === 'same' ? 'read' : f === 'close' ? 'unsure' : 'skipped';
        i--;
        j--;
        continue;
      }
    }
    if (i > 0 && Math.abs(cost[i][j] - (cost[i - 1][j] + COST_SKIP)) < 1e-9) {
      out[i - 1] = 'skipped';
      i--;
    } else if (j > 0) j--;
    else i--;
  }
  if (partial) {
    let last = -1;
    out.forEach((s, k) => { if (s === 'read' || s === 'unsure') last = k; });
    for (let k = last + 1; k < n; k++) out[k] = 'pending';
  }
  return out;
}

export interface Fluency {
  total: number;
  read: number;
  unsure: number;
  skipped: number;
  /** share of the words read, with a word that was only close counting for most of one (0 to 1) */
  score: number;
  /** every word was read or close enough */
  complete: boolean;
  /** smooth: nearly everything; steady: most of it; practise: a lot to offer again */
  level: 'smooth' | 'steady' | 'practise';
  /** words a minute, when the time is known */
  wordsPerMinute?: number;
}

export function summarise(statuses: readonly WordStatus[], ms?: number): Fluency {
  const total = statuses.length;
  const read = statuses.filter((s) => s === 'read').length;
  const unsure = statuses.filter((s) => s === 'unsure').length;
  const skipped = total - read - unsure;
  const score = total === 0 ? 0 : (read + 0.7 * unsure) / total;
  const level = score >= 0.9 ? 'smooth' : score >= 0.6 ? 'steady' : 'practise';
  return {
    total, read, unsure, skipped, score, complete: total > 0 && skipped === 0, level,
    ...(ms && ms > 0 && total > 0 ? { wordsPerMinute: Math.round(((read + unsure) * 60000) / ms) } : {}),
  };
}

/** The places of the words that were not heard. */
export function missed(statuses: readonly WordStatus[]): number[] {
  const out: number[] = [];
  statuses.forEach((s, i) => { if (s === 'skipped' || s === 'pending') out.push(i); });
  return out;
}

/** True when this one word was heard in what the child said (for offering a word again). */
export function heardWord(word: string, said: string): boolean {
  const s = alignWords([word], heardWords(said));
  return s[0] === 'read' || s[0] === 'unsure';
}
