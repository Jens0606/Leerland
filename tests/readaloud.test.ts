import { describe, expect, it } from 'vitest';
import { alignWords, editDistance, heardWord, heardWords, matchWords, missed, normalise, soundKey, splitWords, summarise } from '../src/speech/align';
import { AF_SOUNDS, PARAGRAPHS, READ_TIERS, TRICKY, afReadTexts, passageFor, readAloudClips, wordClip } from '../src/content/readaloud';
import { SENTENCES } from '../src/content/english';
import { phrasesFor } from '../src/voice/phrases';
import { SAY } from '../src/i18n';

const align = (target: string, heard: string, partial = false) => alignWords(splitWords(target), heardWords(heard), partial);

describe('normalising words', () => {
  it('ignores case, punctuation, accents and apostrophes', () => {
    expect(normalise('Dog.')).toBe('dog');
    expect(normalise('"Hello!"')).toBe('hello');
    expect(normalise('Vlieër')).toBe('vlieer');
    expect(normalise("don’t")).toBe('dont');
    expect(normalise('...')).toBe('');
  });
  it('splits a text into words and drops lone punctuation', () => {
    expect(splitWords('The dog runs.')).toEqual(['The', 'dog', 'runs.']);
    expect(splitWords('  Hello   world ! - ')).toEqual(['Hello', 'world']);
    expect(heardWords('well-known dog')).toEqual(['well', 'known', 'dog']);
  });
});

describe('matching single words', () => {
  it('same spelling is the same', () => {
    expect(matchWords('Dog.', 'dog')).toBe('same');
  });
  it('homophones are accepted', () => {
    expect(matchWords('two', 'to')).toBe('same');
    expect(matchWords('see', 'sea')).toBe('same');
    expect(matchWords('write', 'right')).toBe('same');
    expect(matchWords('I', 'eye')).toBe('same');
  });
  it('numbers written as digits are accepted', () => {
    expect(matchWords('ten', '10')).toBe('same');
    expect(matchWords('three', '3')).toBe('same');
  });
  it('an Afrikaans accent on th does not count against the child', () => {
    expect(matchWords('this', 'dis')).toBe('same');
    expect(matchWords('that', 'dat')).toBe('same');
    expect(matchWords('three', 'tree')).toBe('same');
    expect(matchWords('with', 'wit')).toBe('same');
  });
  it('spelling variants of the same sound meet', () => {
    expect(matchWords('phone', 'fone')).toBe('same');
    expect(matchWords('knife', 'nife')).toBe('same');
  });
  it('near misses are close, not same', () => {
    expect(matchWords('monkeys', 'monkey')).toBe('close');
    expect(matchWords('banana', 'bananas')).toBe('close');
    expect(matchWords('elephant', 'elefant')).toBe('same');
    expect(matchWords('crocodile', 'crocodial')).toBe('close');
  });
  it('different words do not match', () => {
    expect(matchWords('dog', 'cat')).toBe('none');
    expect(matchWords('cat', 'cut')).toBe('close');
    expect(matchWords('cat', 'dog')).toBe('none');
    expect(matchWords('big', 'small')).toBe('none');
    expect(matchWords('', 'dog')).toBe('none');
  });
  it('soundKey and editDistance behave', () => {
    expect(soundKey('Phone')).toBe(soundKey('fone'));
    expect(editDistance('kitten', 'sitting')).toBe(3);
    expect(editDistance('', 'abc')).toBe(3);
  });
});

describe('lining up what was heard with the sentence', () => {
  it('a perfect reading has every word read', () => {
    expect(align('The dog runs.', 'the dog runs')).toEqual(['read', 'read', 'read']);
  });
  it('ignores case and punctuation in what was heard', () => {
    expect(align('The dog runs.', 'THE, Dog. RUNS!')).toEqual(['read', 'read', 'read']);
  });
  it('a skipped word in the middle is skipped, the rest are read', () => {
    expect(align('The big dog runs.', 'the dog runs')).toEqual(['read', 'skipped', 'read', 'read']);
  });
  it('a skipped first or last word is found', () => {
    expect(align('The dog runs fast.', 'dog runs fast')).toEqual(['skipped', 'read', 'read', 'read']);
    expect(align('The dog runs fast.', 'the dog runs')).toEqual(['read', 'read', 'read', 'skipped']);
  });
  it('extra words and repeats do not spoil it', () => {
    expect(align('The dog runs.', 'um the the dog runs and')).toEqual(['read', 'read', 'read']);
    expect(align('I see you.', 'I I see you')).toEqual(['read', 'read', 'read']);
  });
  it('a word that is only close is unsure', () => {
    expect(align('Monkeys eat bananas.', 'monkey eat bananas')).toEqual(['unsure', 'read', 'read']);
  });
  it('a wrong word is a skipped word, and the words around it hold their place', () => {
    expect(align('The cat is black.', 'the cat is white')).toEqual(['read', 'read', 'read', 'skipped']);
    expect(align('The dog plays with me.', 'the dog plays with you')).toEqual(['read', 'read', 'read', 'read', 'skipped']);
  });
  it('nothing heard means everything is skipped; nothing to read is empty', () => {
    expect(align('The dog runs.', '')).toEqual(['skipped', 'skipped', 'skipped']);
    expect(alignWords([], ['dog'])).toEqual([]);
  });
  it('homophones and digits count as read', () => {
    expect(align('I can count to ten.', 'eye can count two 10')).toEqual(['read', 'read', 'read', 'read', 'read']);
  });
  it('while the child is still reading, the words not yet reached are pending', () => {
    expect(align('The dog runs fast.', 'the dog', true)).toEqual(['read', 'read', 'pending', 'pending']);
    expect(align('The dog runs fast.', '', true)).toEqual(['pending', 'pending', 'pending', 'pending']);
    // a gap before a word that was heard is skipped, not pending
    expect(align('The big dog runs.', 'the dog', true)).toEqual(['read', 'skipped', 'read', 'pending']);
  });
  it('a long paragraph with two missed words', () => {
    const text = 'The cat sat in the sun. It was warm and she fell asleep.';
    const heard = 'the cat sat in the sun it was and she fell';
    const s = align(text, heard);
    expect(s.filter((x) => x === 'skipped')).toHaveLength(2);
    expect(s[8]).toBe('skipped'); // warm
    expect(s[s.length - 1]).toBe('skipped'); // asleep
    expect(missed(s)).toEqual([8, 12]);
  });
  it('a child with an accent still reads', () => {
    expect(align('This is the thing.', 'dis is da ting')).toEqual(['read', 'read', 'read', 'read']);
  });
  it('is quick enough for a paragraph', () => {
    const long = PARAGRAPHS[9].join(' ');
    const t0 = Date.now();
    for (let i = 0; i < 200; i++) align(long, long);
    expect(Date.now() - t0).toBeLessThan(2000);
  });
});

describe('one word offered again', () => {
  it('is heard when it is in what the child said', () => {
    expect(heardWord('whale', 'whale')).toBe(true);
    expect(heardWord('whale', 'the whale')).toBe(true);
    expect(heardWord('whale', 'wale')).toBe(true);
    expect(heardWord('whale', 'elephant')).toBe(false);
    expect(heardWord('whale', '')).toBe(false);
  });
});

describe('the fluency summary', () => {
  it('counts the words and gives a level', () => {
    const s = summarise(['read', 'read', 'unsure', 'skipped']);
    expect(s).toMatchObject({ total: 4, read: 2, unsure: 1, skipped: 1, complete: false });
    expect(s.score).toBeCloseTo(0.675, 3);
    expect(s.level).toBe('steady');
    expect(summarise(['read', 'read', 'read', 'read']).level).toBe('smooth');
    expect(summarise(['read', 'unsure']).complete).toBe(true);
    expect(summarise(['skipped', 'skipped', 'read']).level).toBe('practise');
  });
  it('gives words a minute only when the time is known', () => {
    expect(summarise(['read', 'read', 'read'], 3000).wordsPerMinute).toBe(60);
    expect(summarise(['read', 'read', 'read']).wordsPerMinute).toBeUndefined();
    expect(summarise([]).score).toBe(0);
    expect(summarise([]).complete).toBe(false);
  });
  it('pending words are not read', () => {
    expect(summarise(['read', 'pending']).skipped).toBe(1);
  });
});

describe('what is to be read', () => {
  const rnd = () => 0.37;
  it('has at least five steps, from words to paragraphs', () => {
    expect(READ_TIERS).toBeGreaterThanOrEqual(5);
    const kinds = Array.from({ length: READ_TIERS }, (_, i) => passageFor(i + 1, rnd).kind);
    expect(kinds).toEqual(['word', 'tricky', 'sentence', 'sentence', 'sentence', 'paragraph']);
  });
  it('gets longer with each step', () => {
    const avg = (tier: number) => {
      let n = 0;
      for (let i = 0; i < 100; i++) n += splitWords(passageFor(tier, () => (i * 0.0137 + 0.003) % 1).text).length;
      return n / 100;
    };
    expect(avg(1)).toBe(1);
    expect(avg(3)).toBeGreaterThan(2.5);
    expect(avg(4)).toBeGreaterThan(avg(3));
    expect(avg(5)).toBeGreaterThan(avg(4));
    expect(avg(6)).toBeGreaterThan(avg(5));
  });
  it('tricky words carry their sound, and the sound is in the word', () => {
    for (const [w, sound] of TRICKY) expect(w, w).toContain(sound);
    expect(new Set(TRICKY.map(([w]) => w)).size).toBe(TRICKY.length);
    expect(TRICKY.length).toBeGreaterThanOrEqual(30);
  });
  it('does not repeat what was shown a moment ago', () => {
    const first = passageFor(3, rnd);
    for (let i = 0; i < 40; i++) expect(passageFor(3, () => i / 40, [first.text]).text).not.toBe(first.text);
  });
  it('clamps the step', () => {
    expect(passageFor(0, rnd).kind).toBe('word');
    expect(passageFor(99, rnd).kind).toBe('paragraph');
  });
  it('paragraphs are two or three sentences, each a full sentence', () => {
    for (const p of PARAGRAPHS) {
      expect(p.length).toBeGreaterThanOrEqual(2);
      expect(p.length).toBeLessThanOrEqual(3);
      for (const s of p) expect(s).toMatch(/[.!?]$/);
    }
    expect(PARAGRAPHS.length).toBeGreaterThanOrEqual(8);
  });
});

describe('what is to be read in Afrikaans (the reading island)', () => {
  const rnd = () => 0.37;
  it('has the same ladder: a word with a picture, a word with a vowel pair, sentences, a paragraph', () => {
    const kinds = Array.from({ length: READ_TIERS }, (_, i) => passageFor(i + 1, rnd, [], 'af').kind);
    expect(kinds).toEqual(['word', 'tricky', 'sentence', 'sentence', 'sentence', 'paragraph']);
    expect(passageFor(1, rnd, [], 'af').pic).toBeTruthy();
    const tricky = passageFor(2, rnd, [], 'af');
    expect(AF_SOUNDS).toContain(tricky.sound);
    expect(tricky.text).toContain(tricky.sound!);
  });
  it('is Afrikaans, and gets longer with each step', () => {
    const avg = (tier: number) => {
      let n = 0;
      for (let i = 0; i < 100; i++) n += splitWords(passageFor(tier, () => (i * 0.0137 + 0.003) % 1, [], 'af').text).length;
      return n / 100;
    };
    expect(avg(1)).toBe(1);
    expect(avg(3)).toBeGreaterThan(2.5);
    expect(avg(4)).toBeGreaterThanOrEqual(avg(3));
    expect(avg(5)).toBeGreaterThanOrEqual(avg(4));
    expect(avg(6)).toBeGreaterThan(avg(5));
    for (let i = 0; i < 50; i++) expect(passageFor(1, () => i / 50, [], 'af').text).not.toMatch(/^(fish|cat|dog|sun|hat)$/);
  });
  it('every piece is a clip the Afrikaans voice has already (no new recordings)', () => {
    const spoken = new Set(phrasesFor('af').map((p) => p.key));
    const texts = afReadTexts();
    expect(texts.length).toBeGreaterThan(80);
    for (const x of texts) expect(spoken.has(x), x).toBe(true);
    for (let tier = 1; tier <= READ_TIERS; tier++) for (let i = 0; i < 30; i++) for (const piece of passageFor(tier, () => i / 30, [], 'af').pieces) expect(spoken.has(piece), piece).toBe(true);
  });
});

describe('the voice', () => {
  const en = new Set(phrasesFor('en').map((p) => p.key));
  const af = new Set(phrasesFor('af').map((p) => p.key));
  it('has a clip for every piece and every single word that can be offered again', () => {
    for (const clip of readAloudClips('en')) expect(en.has(clip), clip).toBe(true);
    for (let tier = 1; tier <= READ_TIERS; tier++) {
      for (let i = 0; i < 60; i++) {
        const p = passageFor(tier, () => (i * 0.1618) % 1);
        for (const piece of p.pieces) expect(en.has(p.kind === 'word' || p.kind === 'tricky' ? wordClip(piece) : piece), piece).toBe(true);
        for (const w of splitWords(p.text)) expect(en.has(wordClip(w)), w).toBe(true);
      }
    }
  });
  it('has the sentences of English Island', () => {
    for (const list of Object.values(SENTENCES)) for (const s of list) expect(en.has(s.en)).toBe(true);
  });
  it('says what the game says, in both languages', () => {
    for (const k of ['gameReadAloud', 'readAsk', 'readAskNoMic', 'readTryWord', 'readDone', 'readListening', 'readHearIt'] as const) {
      expect(en.has(SAY[k].en), k).toBe(true);
      expect(af.has(SAY[k].af), k).toBe(true);
    }
  });
  it('writes the single words as clips: lower case, except for I', () => {
    expect(wordClip('Dog.')).toBe('dog');
    expect(wordClip('I')).toBe('I');
    expect(wordClip("I'm")).toBe("I'm");
    expect(wordClip('Monkeys')).toBe('monkeys');
  });
});
