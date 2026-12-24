// The pronunciation layer (scripts/pronunciations.json) and the recordings override
// (voice-recordings/, scripts/voice_overrides.py) that scripts/make-voice.py uses.
// The Python side is tested through its command line (no Piper, no model needed).
import { describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LETTERS, LETTER_INFO, LETTER_NAME_IPA, VOWEL_SOUNDS, letterNameClip, letterSoundClip } from '../src/content/letters';
import { allPhrases, phrasesFor } from '../src/voice/phrases';
import { LANGS } from '../src/i18n';
import { listHtml, listMarkdown, readme, recordingRows, slug } from '../scripts/recording-list';

type Entry = { ipa?: string; text?: string; carrier?: string; voiced?: boolean };
interface Section { inventory: string; names: Record<string, Entry>; sounds: Record<string, Entry>; graphemes: Record<string, Entry>; words: Record<string, Entry> }
const PRON = JSON.parse(readFileSync('scripts/pronunciations.json', 'utf8')) as Record<string, Section> & { categories: Record<string, Record<string, unknown>> };

const python = (args: string[], input?: string) => spawnSync('python3', args, { encoding: 'utf8', input, maxBuffer: 1 << 28 });
const hasNumpy = python(['-c', 'import numpy']).status === 0;

function plan(phrases: unknown, recordings: string): Record<string, Array<Record<string, any>>> {
  const dir = mkdtempSync(join(tmpdir(), 'plan-'));
  const file = join(dir, 'phrases.json');
  writeFileSync(file, JSON.stringify(phrases));
  const run = python(['scripts/voice_overrides.py', 'plan', '--phrases', file, '--recordings', recordings]);
  expect(run.stderr).toBe('');
  expect(run.status).toBe(0);
  return JSON.parse(run.stdout);
}

describe('the pronunciation file', () => {
  it('has a name and a sound for every letter, in both languages', () => {
    for (const lang of LANGS) {
      for (const l of LETTERS) {
        expect(PRON[lang].names[l]?.ipa, `${lang} name ${l}`).toBeTruthy();
        expect(PRON[lang].sounds[l]?.ipa, `${lang} sound ${l}`).toBeTruthy();
      }
    }
  });

  it('covers every letter-name, letter-sound and vowel phrase that the games can say', () => {
    const all = allPhrases();
    for (const lang of LANGS) {
      const withShared = all[lang].flatMap((p) => p.ids ?? (p.id ? [p.id] : []));
      for (const l of LETTERS) {
        expect(withShared, `${lang} sound:${l}`).toContain(`sound:${l}`);
        expect(withShared, `${lang} name:${l}`).toContain(`name:${l}`);
      }
      // every game says a letter through letterSoundClip(): it must be a clip that has an id
      const keys = new Map(all[lang].map((p) => [p.key, p]));
      for (const l of LETTERS) {
        expect(keys.get(letterSoundClip(lang, l))?.ids ?? [keys.get(letterSoundClip(lang, l))?.id]).toContain(`sound:${l}`);
        const named = keys.get(letterNameClip(lang, l));
        expect(named?.ids ?? [named?.id]).toContain(`name:${l}`);
      }
      for (const g of VOWEL_SOUNDS[lang]) {
        expect(PRON[lang].graphemes[g]?.ipa, `${lang} ${g}`).toBeTruthy();
        expect(keys.has(g), `${lang} clip ${g}`).toBe(true);
      }
      // and every one of them resolves to an entry (a clip that falls back to the plain text is the bug)
      const planned = plan({ [lang]: all[lang].filter((p) => p.id || VOWEL_SOUNDS[lang].includes(p.key)) }, 'no-such-folder')[lang];
      for (const p of planned) {
        expect(p.source).toBe('synth');
        expect(p.ipa, `${lang} ${p.key}`).toBeTruthy();
        expect(p.text).toBe(`[[${p.ipa}]]`);
      }
    }
  });

  it('keeps the clip keys of names and sounds apart', () => {
    for (const lang of LANGS) {
      const keys = LETTERS.flatMap((l) => [letterSoundClip(lang, l), letterNameClip(lang, l)]);
      // (some share a clip: Afrikaans c and k, f and v, and the name and the sound of y; the clip then lists all its ids)
      expect(new Set(keys).size).toBeGreaterThanOrEqual(46);
      for (const l of LETTERS) expect(PRON[lang].names[l].ipa).toBe(LETTER_NAME_IPA[lang][l]);
    }
    expect(LETTER_INFO.af.a.sound).toBe(PRON.af.sounds.a.ipa);
  });

  it('has no empty entry and uses only symbols the voice was trained with', () => {
    for (const lang of LANGS) {
      const sec = PRON[lang];
      const known = new Set(sec.inventory);
      for (const part of ['names', 'sounds', 'graphemes', 'words'] as const) {
        for (const [key, entry] of Object.entries(sec[part])) {
          const value = (entry.ipa ?? entry.text ?? '').trim();
          expect(value, `${lang} ${part} ${key}`).not.toBe('');
          if (entry.ipa) {
            for (const c of entry.ipa) expect(known.has(c), `${lang} ${part} ${key}: the symbol ${c} is not one that espeak-ng writes`).toBe(true);
            for (const c of entry.carrier ?? '') expect(known.has(c), `${lang} ${part} ${key}: the carrier symbol ${c} is not one that espeak-ng writes`).toBe(true);
            // a word of one syllable needs a stress mark, or the voice says it weakly
            if (part === 'words' || part === 'graphemes') expect(entry.ipa, `${lang} ${key}`).toMatch(/[ˈˌ]|^[^aeiouyɐɑɛɔœøəɪʊæɒʌɜ]+$/);
          }
        }
      }
    }
  });

  it('lists at least 300 short words per language, and every short word of the app is treated as one', () => {
    for (const lang of LANGS) {
      const short = Object.keys(PRON[lang].words).filter((w) => w.length <= 4);
      expect(short.length).toBeGreaterThanOrEqual(250);
      expect(Object.keys(PRON[lang].words).length).toBeGreaterThanOrEqual(300);
    }
    for (const lang of LANGS) {
      const main = phrasesFor(lang).filter((p) => /^[^\W\d_]{1,4}$/u.test(p.key));
      const planned = plan({ [lang]: main }, 'no-such-folder')[lang];
      for (const p of planned) {
        // a short word is made with the short-word settings (or a more exact category), never as plain text
        expect(p.category, `${lang} ${p.key}`).toBeTruthy();
        expect(p.settings.echo, `${lang} ${p.key}`).toBe(true);
      }
    }
  });

  it('cuts the Afrikaans vowels that drift out of a carrier word, and checks the held consonants for a hum', () => {
    // (the acoustic report on the shipped clips: a lone a/o/u, oo, ui and ô come out as other vowels; m, z, w as a hiss)
    for (const l of ['a', 'o', 'u']) expect(PRON.af.sounds[l].carrier, l).toMatch(new RegExp(`^h${PRON.af.sounds[l].ipa}t$`));
    for (const g of ['oo', 'ui', 'ô']) expect(PRON.af.graphemes[g].carrier, g).toMatch(new RegExp(`^h${PRON.af.graphemes[g].ipa}t$`));
    for (const l of ['m', 'n', 'l', 'r', 'z', 'w']) {
      expect(PRON.af.sounds[l].voiced, l).toBe(true);
      expect(PRON.af.sounds[l].carrier, l).toBe(`ˈɐ${PRON.af.sounds[l].ipa}ː`);
    }
    // the ones the report measured as right keep their plain phonemes
    for (const l of ['e', 'i']) expect(PRON.af.sounds[l].carrier).toBeUndefined();
    for (const g of ['aa', 'ee', 'ie', 'uu', 'ei', 'ou', 'aai', 'ê', 'ë', 'û']) expect(PRON.af.graphemes[g].carrier).toBeUndefined();
    // the carrier is part of how the clip is made (its fingerprint), not of its key
    const planned = plan({ af: [{ key: '[[ˈɐ]]', text: '[[ˈɐ]]', id: 'sound:a', lengthScale: 1.35 }, { key: 'oo', text: 'oo', id: 'vowel:oo' }, { key: '[[m]]', text: '[[m]]', id: 'sound:m', lengthScale: 2.4 }] }, 'no-such-folder').af;
    expect(planned[0].settings.carrier).toBe('hˈɐt');
    expect(planned[0].text).toBe('[[ˈɐ]]');
    expect(planned[0].fingerprint.some((f: unknown) => JSON.stringify(f).includes('hˈɐt'))).toBe(true);
    expect(planned[1].settings.carrier).toBe('hˈʊət');
    expect(planned[2].settings).toMatchObject({ voiced: true, carrier: 'ˈɐmː', lengthScale: 2.4, echo: false });
  });

  it('gives the digraphs and accented letters phonemes (the engine spells them out otherwise)', () => {
    for (const k of ['sh', 'ch', 'th', 'ck', 'ng']) expect(PRON.en.graphemes[k].ipa).toBeTruthy();
    for (const k of ['ê', 'ë', 'ô', 'û']) expect(PRON.af.graphemes[k].ipa).toBeTruthy();
    expect(PRON.en.graphemes.sh.ipa).toBe('ʃ');
    expect(PRON.af.words.by.ipa).toMatch(/^bˈ/);
    expect(PRON.en.words.of.ipa).toMatch(/ˈ/);
  });
});

describe('recordings override synthesis', () => {
  const phrases = {
    af: [
      { key: '[[ˈɐ]]', text: '[[ˈɐ]]', id: 'sound:a', lengthScale: 1.35 },
      { key: '[[bˈiə]]', text: '[[bˈiə]]', id: 'name:b' },
      { key: 'kat', text: 'kat' },
      { key: 'bê', text: 'bê' },
      { key: 'hond', text: 'hond' },
      { key: 'Dit is ’n lang sin.', text: 'Dit is ’n lang sin.' },
    ],
    en: [{ key: '[[ˈæ]]', text: '[[ˈæ]]', id: 'sound:a' }, { key: 'cat', text: 'cat' }],
  };
  const folder = mkdtempSync(join(tmpdir(), 'rec-'));
  for (const l of ['af', 'en']) mkdirSync(join(folder, l));
  writeFileSync(join(folder, 'af', 'sound-a.m4a'), 'AAAA');
  writeFileSync(join(folder, 'af', 'letter-b-name.wav'), 'BBBB');
  writeFileSync(join(folder, 'af', 'my-own-name.ogg'), 'CCCC');
  writeFileSync(join(folder, 'af', 'b-e-hat.mp3'), 'DDDD');
  writeFileSync(join(folder, 'af', 'empty.mp3'), '');
  writeFileSync(join(folder, 'af', 'hond.mp3'), '');
  writeFileSync(join(folder, 'index.json'), JSON.stringify({ af: { kat: 'my-own-name.ogg', missing: 'nowhere.mp3' }, en: {} }));

  it('prefers a recording, by file name or through index.json, and only for its own language', () => {
    const out = plan(phrases, folder);
    const by = (lang: string, key: string) => out[lang].find((p) => p.key === key)!;
    expect(by('af', '[[ˈɐ]]').source).toBe('recording');
    expect(by('af', '[[ˈɐ]]').file).toMatch(/sound-a\.m4a$/);
    expect(by('af', '[[bˈiə]]').source).toBe('recording');
    expect(by('af', 'kat').file).toMatch(/my-own-name\.ogg$/); // from index.json
    expect(by('af', 'bê').file).toMatch(/b-e-hat\.mp3$/);
    expect(by('af', 'bê').source).toBe('recording');
    // an empty file is no recording
    expect(by('af', 'hond').source).toBe('synth');
    expect(by('af', 'Dit is ’n lang sin.').source).toBe('synth');
    expect(by('en', '[[ˈæ]]').source).toBe('synth');
    expect(by('en', 'cat').source).toBe('synth');
  });

  it('changes the fingerprint (the cache key) when a recording changes, and when it is removed', () => {
    const before = plan(phrases, folder).af.find((p) => p.key === '[[ˈɐ]]')!.fingerprint;
    writeFileSync(join(folder, 'af', 'sound-a.m4a'), 'AAAB');
    const after = plan(phrases, folder).af.find((p) => p.key === '[[ˈɐ]]')!.fingerprint;
    expect(after).not.toEqual(before);
    expect(plan(phrases, folder).af.find((p) => p.key === '[[ˈɐ]]')!.fingerprint).toEqual(after);
    const none = plan(phrases, join(folder, 'elsewhere')).af.find((p) => p.key === '[[ˈɐ]]')!;
    expect(none.source).toBe('synth');
    expect(none.fingerprint).not.toEqual(after);
  });

  it('finds the recording of a shared clip by any of its ids', () => {
    const shared = [{ key: '[[kˈə]]', text: '[[kˈə]]', id: 'sound:c', ids: ['sound:c', 'sound:k'] }];
    const f = mkdtempSync(join(tmpdir(), 'shared-'));
    mkdirSync(join(f, 'af'));
    writeFileSync(join(f, 'af', 'sound-k.mp3'), 'KKKK');
    expect(plan({ af: shared }, f).af[0].file).toMatch(/sound-k\.mp3$/);
  });

  it('uses the pronunciation layer for letters when there is no recording', () => {
    const none = plan(phrases, join(folder, 'elsewhere'));
    const a = none.af.find((p) => p.key === '[[ˈɐ]]')!;
    expect(a.category).toBe('letter-sound');
    expect(a.settings.lengthScale).toBe(1.35); // the phrase's own speed wins
    const b = none.af.find((p) => p.key === '[[bˈiə]]')!;
    expect(b.category).toBe('letter-name');
    expect(b.settings.echo).toBe(true);
    expect(none.af.find((p) => p.key === 'kat')!.text).toBe('[[kˈɐt]]');
    expect(none.af.find((p) => p.key === 'Dit is ’n lang sin.')!.category).toBeNull();
  });

  it('reads the ready-made recording folders of the repository', () => {
    expect(existsSync('voice-recordings/af')).toBe(true);
    expect(existsSync('voice-recordings/en')).toBe(true);
  });
});

describe('the recording guide for the parent', () => {
  it('has about 100 phrases per language, with file names that Python and TypeScript agree on', () => {
    for (const lang of LANGS) {
      const rows = recordingRows(lang);
      expect(rows.length).toBeGreaterThanOrEqual(90);
      expect(rows.length).toBeLessThanOrEqual(130);
      expect(new Set(rows.map((r) => r.file)).size).toBe(rows.length);
      for (const r of rows) expect(r.file, r.say).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
    const samples = ['bê', 'reën', 'Hallo!', 'a', 'oë', 'ŉ', 'brûe'];
    for (const s of samples) expect(python(['scripts/voice_overrides.py', 'slug', s]).stdout.trim(), s).toBe(slug(s));
  });

  it('names a file that make-voice really picks up, for every phrase of the list', () => {
    for (const lang of LANGS) {
      const folder = mkdtempSync(join(tmpdir(), 'every-'));
      mkdirSync(join(folder, lang));
      const rows = recordingRows(lang);
      for (const r of rows) writeFileSync(join(folder, lang, `${r.file}.mp3`), r.file);
      const planned = plan({ [lang]: phrasesFor(lang) }, folder)[lang];
      const found = planned.filter((p) => p.source === 'recording').map((p) => p.file.split('/').pop()!.replace('.mp3', ''));
      expect(new Set(found), `${lang}: every file name of the list is used by some phrase`).toEqual(new Set(rows.map((r) => r.file)));
    }
  });

  it('is up to date (run npm run voice:recordings)', () => {
    expect(readFileSync('voice-recordings/README.md', 'utf8')).toBe(readme());
    expect(readFileSync('voice-recordings/recording-list.md', 'utf8')).toBe(listMarkdown());
    expect(readFileSync('voice-recordings/recording-list.html', 'utf8')).toBe(listHtml());
  });
});

describe('the Python helpers', () => {
  it.skipIf(!hasNumpy)('cut the second repeat out of an echo and read the length of an mp3', () => {
    const run = python(['scripts/test_voice_overrides.py']);
    expect(run.stderr + run.stdout).toMatch(/OK/);
    expect(run.status).toBe(0);
  });

  it.skipIf(!hasNumpy)('cut a vowel out of a carrier word and tell a hum from a hiss (scripts/voice_cut.py)', () => {
    const run = python(['scripts/test_voice_cut.py']);
    expect(run.stderr + run.stdout).toMatch(/OK/);
    expect(run.status).toBe(0);
  }, 60000);

  it('pass their own self-test', () => {
    expect(python(['scripts/voice_overrides.py', 'selftest']).stdout.trim()).toBe('ok');
  });
});

describe('the phrase list', () => {
  it('still builds (npm run -s voice:list)', () => {
    const run = spawnSync('npm', ['run', '-s', 'voice:list'], { encoding: 'utf8', timeout: 120000 });
    expect(run.status).toBe(0);
    expect(run.stdout).toMatch(/^af: \d+ phrases/m);
    const list = JSON.parse(readFileSync('build/phrases.json', 'utf8'));
    expect(list.af.length).toBeGreaterThan(1000);
    // (a letter that says the same as another, like c and k, shares its clip: the clip lists both ids)
    expect(list.af.flatMap((p: { id?: string; ids?: string[] }) => p.ids ?? (p.id ? [p.id] : [])).filter((i: string) => i.startsWith('sound:')).length).toBe(26);
    expect(list.en.filter((p: { id?: string }) => p.id?.startsWith('name:')).length).toBe(26);
  }, 130000);
});
