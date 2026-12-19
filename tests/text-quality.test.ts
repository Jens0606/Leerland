// Guards the text rules found in the text-quality pass: one kind of apostrophe in the parents' text, one name for each thing, South African English spelling, no stray spaces.
import { describe, expect, it } from 'vitest';
import { SAY, UI } from '../src/i18n';
import { allPhrases } from '../src/voice/phrases';
import { deepPhrases } from '../src/voice/deep-phrases';

type Pair = { af: string; en: string };
const ui = Object.entries(UI) as Array<[string, Pair]>;
const say = Object.entries(SAY) as Array<[string, Pair]>;
const both = (o: Pair) => [o.af, o.en];

describe('the text for grown-ups (UI)', () => {
  it('is filled in both languages', () => {
    for (const [k, v] of ui) {
      expect(v.af.trim().length, k).toBeGreaterThan(0);
      expect(v.en.trim().length, k).toBeGreaterThan(0);
    }
  });
  it('uses the curled apostrophe (’n, don’t), never the straight or modifier one', () => {
    for (const [k, v] of ui) for (const s of both(v)) expect(/['ʼ]/.test(s), `${k}: ${s}`).toBe(false);
  });
  it('has no stray spaces', () => {
    for (const [k, v] of ui) for (const s of both(v)) {
      if (k === 'scaleRow') continue; // (spaced on purpose, in columns)
      expect(s, k).toBe(s.trim());
      expect(/\S {2,}\S/.test(s), `${k}: ${s}`).toBe(false);
      expect(/\s[,.!?;:]/.test(s) && !/\s\.\.\./.test(s), `${k}: ${s}`).toBe(false);
    }
  });
  it('keeps the words of the Afrikaans text together (plakker, app, vlak)', () => {
    for (const [k, v] of ui) {
      expect(/sticker/i.test(v.af), `${k}: ${v.af}`).toBe(false);
      expect(/\btoep\b/i.test(v.af), `${k}: ${v.af}`).toBe(false);
      expect(/\blevel\b/i.test(v.af.replace(/\{[^}]*\}/g, "")), `${k}: ${v.af}`).toBe(false);
    }
  });
});

describe('Afrikaans compounds in the text for grown-ups', () => {
  it('are written as one word (dierepunte, gastegemak, pionskuif), not with a hyphen', () => {
    const hyphenated = /\b(?:Diere|Dierehospitaal|Dieretuin|Gaste|Gids|Gloei|Gunsteling|Skou|sone|klank|kermis|gebou|skoolreis|les|doelwit|kos|dier|pion|Bonus)-[a-zë]+/i;
    const bad = ui.filter(([, v]) => hyphenated.test(v.af)).map(([k]) => k);
    expect(bad).toEqual([]);
  });
});

describe('the spoken text (SAY)', () => {
  it('has no leading, trailing or doubled spaces', () => {
    for (const [k, v] of say) for (const s of both(v)) {
      expect(s, k).toBe(s.trim());
      expect(/\S {2,}\S/.test(s), `${k}: ${s}`).toBe(false);
    }
  });
});

describe('every spoken phrase', () => {
  const all = { ...allPhrases(), ...deepPhrases() };
  const af = Object.entries(all).filter(([id]) => id.startsWith('af')).flatMap(([, l]) => l.map((p) => p.key));
  const en = Object.entries(all).filter(([id]) => id.startsWith('en')).flatMap(([, l]) => l.map((p) => p.key));

  it('writes dieretuin the one way (not dierentuin, diertuin)', () => {
    expect(af.filter((s) => /dierentuin|diertuin/i.test(s))).toEqual([]);
  });
  it('has no Afrikaans plakker/sticker mix in the main texts', () => {
    expect(af.filter((s) => /stickerboek|nuwe sticker|beter sticker/i.test(s))).toEqual([]);
  });
  it('is spelled the South African way in English', () => {
    // (the answers of the Grade 2 litre sums are one text for both languages, so they keep the Afrikaans spelling: see docs/afrikaans-review.md)
    const us = /\b(colors?|colored|favorite\w*|neighbor\w*|sulfur|plow\w*|traveling|traveled|recognize[sd]?|gray|theater|honor(?:s|ed|able)?|behavior\w*|liters?)\b/i;
    const bad = en.filter((s) => us.test(s) && !/^\d+ liter$/.test(s) && !/\bcolor(?:ed)? (?:name|code)\b/i.test(s));
    expect(bad.slice(0, 5)).toEqual([]);
  });
  it('has no doubled spaces in a line of text', () => {
    const bad = [...af, ...en].filter((s) => !s.includes('\n') && /[A-Za-zé] {2,}[A-Za-z]/.test(s));
    expect(bad.slice(0, 5)).toEqual([]);
  });
});
