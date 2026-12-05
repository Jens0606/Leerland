import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AVATARS, LANGS, SAY, SAY_MANY, UI } from '../src/i18n';
import { EXTRA_PICS, WORDS, WORD_BY_ID } from '../src/content/words';
import { LETTERS, LETTER_INFO, letterSoundClip } from '../src/content/letters';
import { MAX_SPOKEN_NUMBER, allPhrases } from '../src/voice/phrases';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')) as {
  icons: Record<string, unknown>;
  aliases?: Record<string, unknown>;
};
const hasPicture = (name: string) => name in noto.icons || name in (noto.aliases ?? {});

describe('words', () => {
  it('have unique ids and unique pictures', () => {
    expect(new Set(WORDS.map((w) => w.id)).size).toBe(WORDS.length);
    expect(new Set(WORDS.map((w) => w.pic)).size).toBe(WORDS.length);
  });
  it('have a picture in the picture set and a word in both languages', () => {
    for (const w of WORDS) {
      expect(hasPicture(w.pic), `picture ${w.pic}`).toBe(true);
      expect(w.af.trim().length, w.id).toBeGreaterThan(0);
      expect(w.en.trim().length, w.id).toBeGreaterThan(0);
    }
    for (const p of EXTRA_PICS) expect(hasPicture(p), `picture ${p}`).toBe(true);
  });
  it('include every profile animal', () => {
    for (const a of AVATARS) expect(WORD_BY_ID.has(a), a).toBe(true);
  });
});

describe('letters', () => {
  it('cover the alphabet in both languages, each with a word that starts with (or holds) the letter', () => {
    for (const lang of LANGS) {
      for (const letter of LETTERS) {
        const info = LETTER_INFO[lang][letter];
        expect(info, `${lang} ${letter}`).toBeTruthy();
        const w = WORD_BY_ID.get(info.word);
        expect(w, `${lang} ${letter}: word ${info.word}`).toBeTruthy();
        const text = w![lang].toLowerCase();
        // x is taught with a word that ends in it in English ("box").
        if (letter === 'x' && lang === 'en') expect(text).toContain('x');
        else expect(text.startsWith(letter), `${lang} ${letter}: ${text}`).toBe(true);
      }
    }
  });
  it('use a different example word for every letter of a language', () => {
    for (const lang of LANGS) {
      const used = LETTERS.map((l) => LETTER_INFO[lang][l].word);
      expect(new Set(used).size).toBe(26);
    }
  });
});

describe('text', () => {
  it('exists in both languages', () => {
    for (const [key, pair] of Object.entries({ ...SAY, ...UI })) {
      for (const lang of LANGS) expect(pair[lang].trim().length, `${key} ${lang}`).toBeGreaterThan(0);
    }
    for (const [key, many] of Object.entries(SAY_MANY)) {
      for (const lang of LANGS) expect(many[lang].length, `${key} ${lang}`).toBeGreaterThan(1);
    }
  });
});

describe('voice phrases', () => {
  const phrases = allPhrases();
  it('have unique keys and something to say', () => {
    for (const lang of LANGS) {
      const keys = phrases[lang].map((p) => p.key);
      expect(new Set(keys).size).toBe(keys.length);
      for (const p of phrases[lang]) expect(p.text.trim().length, p.key).toBeGreaterThan(0);
    }
  });
  it('cover every word, letter sound, number and spoken text', () => {
    for (const lang of LANGS) {
      const keys = new Set(phrases[lang].map((p) => p.key));
      for (const w of WORDS) expect(keys.has(w[lang]), w[lang]).toBe(true);
      for (const l of LETTERS) expect(keys.has(letterSoundClip(lang, l)), l).toBe(true);
      for (let n = 0; n <= MAX_SPOKEN_NUMBER; n++) expect(keys.has(String(n))).toBe(true);
      for (const pair of Object.values(SAY)) expect(keys.has(pair[lang]), pair[lang]).toBe(true);
      for (const many of Object.values(SAY_MANY)) for (const s of many[lang]) expect(keys.has(s), s).toBe(true);
    }
  });
});

describe('the stylesheet', () => {
  it('opens and closes its blocks properly (a stray brace silently switches off everything after it)', () => {
    const css = readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    let depth = 0;
    css.split('\n').forEach((line, i) => {
      depth += (line.match(/{/g) ?? []).length - (line.match(/}/g) ?? []).length;
      // a rule, or a rule inside one @media or @keyframes block: never deeper, never below zero
      expect(depth, `line ${i + 1}`).toBeGreaterThanOrEqual(0);
      expect(depth, `line ${i + 1}`).toBeLessThanOrEqual(2);
      // a line that holds a whole rule must not leave one open
      if (/^\s+\S.*{.*}\s*$/.test(line) || /^\S.*{.*}\s*$/.test(line)) expect((line.match(/{/g) ?? []).length, `line ${i + 1}`).toBe((line.match(/}/g) ?? []).length);
    });
    expect(depth).toBe(0);
  });
});
