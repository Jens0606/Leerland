// Writes the guide and the checklists for the parent who records the voice:
//   voice-recordings/README.md, voice-recordings/recording-list.md, voice-recordings/recording-list.html
// and the list of the app's own recording screen: src/voice/own-list.json
// Run with: npm run voice:recordings (scripts/recording-list-write.ts); a test checks that the files are up to date.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { LETTERS, LETTER_INFO, VOWEL_SOUNDS, letterNameClip, letterSoundClip } from '../src/content/letters';
import { word } from '../src/content/words';
import { phrasesFor } from '../src/voice/phrases';
import type { Lang } from '../src/i18n';
import type { OwnKind, OwnRow } from '../src/voice/own-types';

export interface Row {
  /** what to say */
  say: string;
  /** a short hint in plain words */
  hint: string;
  /** the file name, without the ending */
  file: string;
  group: string;
  /** what the app's own recording screen needs (src/voice/own-list.json): the kind of phrase, the letter(s), and a word to hear it in */
  kind: OwnKind;
  of: string;
  like?: string;
  /** the other letters that share this one clip ("sound:k") */
  also?: string[];
}

const MARKS: Record<string, string> = {
  'ê': 'e-hat', 'ë': 'e-dots', 'î': 'i-hat', 'ï': 'i-dots', 'ô': 'o-hat', 'ö': 'o-dots', 'û': 'u-hat', 'ü': 'u-dots',
  'é': 'e-acute', 'è': 'e-grave', 'á': 'a-acute', 'ŉ': 'n-hook',
};

/** The same as slug() in scripts/voice_overrides.py (a test compares the two). */
export function slug(text: string): string {
  const s = [...text.toLowerCase()].map((c) => (MARKS[c] ? `-${MARKS[c]}-` : c)).join('');
  return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const NAMES_SAID: Record<Lang, Record<string, string>> = {
  af: Object.fromEntries('a=aa b=bee c=see d=dee e=ee f=ef g=gee h=haa i=ie j=jee k=kaa l=el m=em n=en o=oo p=pee q=kuu r=er s=es t=tee u=uu v=fee w=wee x=eks y=ei z=zet'.split(' ').map((x) => x.split('='))),
  en: Object.fromEntries('a=ay b=bee c=see d=dee e=ee f=ef g=jee h=aitch i=eye j=jay k=kay l=el m=em n=en o=oh p=pee q=cue r=ar s=ess t=tee u=you v=vee w=double-you x=ex y=why z=zed'.split(' ').map((x) => x.split('='))),
};

const VOWEL_HINT: Record<Lang, Record<string, string>> = {
  af: {
    aa: 'as in "maan"', ee: 'as in "meer"', oo: 'as in "boom"', uu: 'as in "muur"', ie: 'as in "nie"', oe: 'as in "boek"', ou: 'as in "ou"',
    ui: 'as in "huis"', eu: 'as in "seun"', ei: 'as in "by"', aai: 'as in "braai"', ooi: 'as in "mooi"', oei: 'as in "koei"', eeu: 'as in "leeu"',
    'ê': 'as in "bê"', 'ë': 'as in "reën" (the part with the dots)', 'ô': 'as in "môre"', 'û': 'as in "brûe"',
  },
  en: {
    sh: 'as in "ship" (shhh)', ch: 'as in "chip"', th: 'as in "thin"', ck: 'as in "duck" (just "k")', ng: 'as in "ring"', ph: 'as in "phone" (just "f")',
    kn: 'as in "knee" (just "n")', wr: 'as in "write" (just "r")', wh: 'as in "when"', ee: 'as in "see"', oo: 'as in "moon"', ai: 'as in "rain"', oa: 'as in "boat"',
    ow: 'as in "cow"', oy: 'as in "boy"', ar: 'as in "car"', or: 'as in "fork"', er: 'as in "her"', igh: 'as in "night"',
  },
};

/** The word of the alphabet picture does not always hold the letter's own sound ("uil" begins with "ui"): then another word shows it. */
const SOUND_WORD: Record<Lang, Record<string, string>> = { af: { u: 'bus', x: 'taxi' }, en: {} };

const SKIP_WORDS = new Set(['re', 'mi', 'fa', 'so', 'la', 'ti', 'do', 'iso', 'olá', 'cha']);

/** All the phrases to record for a language, in the order of the checklist. */
export function recordingRows(lang: Lang): Row[] {
  const rows: Row[] = [];
  // Two letters (or a name and a sound: Afrikaans "y") can say the same thing: the app has ONE clip for them, so it is recorded once.
  const clipOf = new Map(phrasesFor(lang).map((p) => [p.key, p.ids ?? (p.id ? [p.id] : [])]));
  const seen = new Set<string>();
  const add = (row: Row, clip: string, own: string) => {
    if (seen.has(clip)) return;
    seen.add(clip);
    const also = (clipOf.get(clip) ?? []).filter((i) => i !== own);
    rows.push(also.length ? { ...row, also, hint: `${row.hint}; one clip, also used for ${also.map(shared).join(' and ')}, so say it once` } : row);
  };
  const shared = (id: string) => {
    const [kind, rest] = id.split(':');
    return kind === 'name' ? `the name of ${rest.toUpperCase()}` : `the sound of ${rest.toUpperCase()}`;
  };
  for (const l of LETTERS) {
    add({ group: 'Letter names', say: NAMES_SAID[lang][l], hint: `the NAME of the letter ${l.toUpperCase()}`, file: `letter-${l}-name`, kind: 'name', of: l }, letterNameClip(lang, l), `name:${l}`);
  }
  for (const l of LETTERS) {
    const other = SOUND_WORD[lang][l];
    const ex = other ?? word(LETTER_INFO[lang][l].word)[lang];
    add({ group: 'Letter sounds', say: `${l} (sound)`, hint: `the SOUND of the letter ${l.toUpperCase()}, ${other || !ex.toLowerCase().startsWith(l) ? 'as in' : 'as at the start of'} "${ex}"`, file: `sound-${l}`, kind: 'sound', of: l, like: ex }, letterSoundClip(lang, l), `sound:${l}`);
  }
  for (const g of VOWEL_SOUNDS[lang]) {
    rows.push({ group: 'Vowel and letter-pair sounds', say: g, hint: VOWEL_HINT[lang][g] ?? '', file: `vowel-${slug(g)}`, kind: 'vowel', of: g, like: /"([^"]+)"/.exec(VOWEL_HINT[lang][g] ?? '')?.[1] });
  }
  const pron = JSON.parse(readFileSync('scripts/pronunciations.json', 'utf8'))[lang].words as Record<string, unknown>;
  const rank = new Map(Object.keys(pron).map((w, i) => [w, i]));
  const spoken = phrasesFor(lang).map((p) => p.key).filter((k) => /^[a-zêëôûîï]{1,4}$/.test(k) && !SKIP_WORDS.has(k) && !VOWEL_SOUNDS[lang].includes(k));
  const words = [...new Set(spoken)].sort((a, b) => (rank.get(a) ?? 1e6) - (rank.get(b) ?? 1e6)).slice(0, 36);
  for (const w of words) rows.push({ group: 'Short words', say: w, hint: 'the word, said once, clearly', file: slug(w), kind: 'word', of: w });
  return rows;
}

/** The names a recording of this phrase may have, best first: the same rule as Recordings.find() in scripts/voice_overrides.py (a test compares the two). */
function fileNames(p: { key: string; id?: string; ids?: string[] }): string[] {
  const idName = (id: string) => {
    const [kind, rest] = id.split(':');
    return kind === 'name' ? `letter-${slug(rest)}-name` : `${slug(kind)}-${slug(rest)}`;
  };
  if (p.id) return (p.ids ?? [p.id]).map(idName);
  const k = p.key.trim().replace(/[.,!?;:]+$/, '').trim();
  return [...(/^\p{Lu}$/u.test(k) ? [`letter-${slug(k)}-name`] : []), slug(p.key), `vowel-${slug(p.key)}`];
}

/** The list the app's own recording screen shows, with every clip a recording takes the place of. */
export function ownList(): Record<Lang, OwnRow[]> {
  const list = (lang: Lang): OwnRow[] => {
    const rows = recordingRows(lang);
    const files = new Set(rows.map((r) => r.file));
    const keys = new Map<string, string[]>();
    for (const p of phrasesFor(lang)) {
      const f = fileNames(p).find((n) => files.has(n));
      if (f) keys.set(f, [...(keys.get(f) ?? []), p.key]);
    }
    return rows.map((r) => ({ file: r.file, kind: r.kind, of: r.of, ...(r.like ? { like: r.like } : {}), ...(r.also ? { also: r.also } : {}), keys: keys.get(r.file) ?? [] }));
  };
  return { af: list('af'), en: list('en') };
}

export const ownListJson = (): string => {
  const l = ownList();
  return `{\n${(['af', 'en'] as Lang[]).map((k) => `"${k}": [\n${l[k].map((r) => JSON.stringify(r)).join(',\n')}\n]`).join(',\n')}\n}\n`;
};

const LANG_NAME: Record<Lang, string> = { af: 'Afrikaans', en: 'English' };

function table(rows: Row[]): string {
  const out: string[] = [];
  let group = '';
  for (const r of rows) {
    if (r.group !== group) {
      group = r.group;
      out.push('', `**${group}**`, '', '| Say | File name | Note |', '|---|---|---|');
    }
    out.push(`| ${r.say} | \`${r.file}.mp3\` | ${r.hint} |`);
  }
  return out.join('\n');
}

export function listMarkdown(): string {
  const parts = ['# Recording checklist', '', 'Tick each line when it is recorded and uploaded. The file name must be exactly as written (the ending can be .mp3, .m4a, .wav or .ogg).'];
  for (const lang of ['af', 'en'] as Lang[]) {
    const rows = recordingRows(lang);
    parts.push('', `## ${LANG_NAME[lang]}: folder \`voice-recordings/${lang}/\` (${rows.length} phrases)`, table(rows));
  }
  return parts.join('\n') + '\n';
}

export function listHtml(): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const sections = (['af', 'en'] as Lang[]).map((lang) => {
    const rows = recordingRows(lang);
    let group = '';
    let html = `<h2>${LANG_NAME[lang]}: folder <code>voice-recordings/${lang}/</code> (${rows.length} phrases)</h2><table>`;
    for (const r of rows) {
      if (r.group !== group) {
        group = r.group;
        html += `<tr class="g"><th colspan="4">${esc(group)}</th></tr>`;
      }
      html += `<tr><td class="box">&#9744;</td><td class="say">${esc(r.say)}</td><td><code>${esc(r.file)}</code></td><td>${esc(r.hint)}</td></tr>`;
    }
    return html + '</table>';
  });
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Leerland voice: recording checklist</title>
<style>
body{font:15px/1.4 system-ui,sans-serif;margin:1.5rem;color:#222}
h1{font-size:1.5rem} h2{font-size:1.2rem;margin-top:2rem;page-break-before:always} h2:first-of-type{page-break-before:avoid}
table{border-collapse:collapse;width:100%} td,th{border-bottom:1px solid #ddd;padding:.25rem .4rem;text-align:left;vertical-align:top}
tr.g th{background:#eef3ee;padding-top:.6rem} .box{font-size:1.3rem;width:2rem} .say{font-weight:700;font-size:1.1rem} code{font-size:.95rem}
@media print{body{margin:0} tr{page-break-inside:avoid}}
</style></head><body>
<h1>Leerland voice: recording checklist</h1>
<p>Say each phrase once, clearly, in a quiet room. Name the file exactly as in the third column (the ending can be .mp3, .m4a, .wav or .ogg). Tick the box when it is recorded and uploaded.</p>
${sections.join('\n')}
</body></html>
`;
}

export function readme(): string {
  const counts = (['af', 'en'] as Lang[]).map((l) => `${recordingRows(l).length} for ${LANG_NAME[l]}`).join(' and ');
  return `# Record the voice of Leerland

The voice in the app is made by a computer. It is good, but a computer says some things badly: short words,
and the sounds of the letters (a, e, i, o, u and some others). A real voice is always better. If you record a
phrase and put it in this folder, the app uses your recording instead of the computer voice.

You do not need to record everything. Every phrase you add makes the app better. Start with the letter sounds.

## The easy way: record in the app itself

1. In the app: **Parents' area, Sound and language, Record your own voice**. Tap a letter, tap **Record**, say it once.
   The app uses it at once on that tablet, also without internet. **Next** goes to the following letter.
2. Tap **Save the recordings to a file**. You get one file: \`leerland-voice.zip\`.
3. Open this folder on GitHub (\`voice-recordings\`), press **Add file**, **Upload files**, choose the file and press
   **Commit changes**. Do not unpack it. An upload starts the build of a new version of the app with your voice in it.

This project is public: anybody can listen to what is uploaded here, and it stays in the history of the project.
Use the voice of an adult who agrees to that, and only the letters and words of the list.

The rest of this page is for recordings made with another recorder.

(The computer no longer says the lone vowels a, o, u, oo, ui and ô on their own: it says them inside a short word,
"hat", and the vowel is cut out, which keeps them from drifting into "uh" or "oo". The held sounds m, n, l, r, z, w
are checked for a hum. A real recording is still better than any of this.)

There are ${counts} in the checklist: the names of the letters, the sounds of the letters, the vowel sounds, and
the most common short words. A printable list is in \`recording-list.html\` (open it and print it) and the same list is
at the bottom of this page.

## How to record (on a phone or tablet)

1. Find a quiet room. Switch off the television and the fan. Hold the phone about a hand's width from your mouth.
2. Open the voice recorder app (on iPhone: Voice Memos. On Android: Recorder or Voice Recorder).
3. Say the phrase ONCE, slowly and clearly, the way you would say it to a small child. Do not add words
   ("the letter a" is wrong; just "a").
4. Letter NAME: say the name ("bee"). Letter SOUND: say the sound the letter makes at the start of a word:
   for B say "buh", not "bee". Keep it short. For sounds you can hold, like m or s, hold it for about one second.
5. If you make a mistake, record it again. It is fine to record the same phrase several times: keep the best one.
6. Trim the quiet at the start and the end if the app lets you (it is not needed: the computer also cuts the quiet).
7. Name the file exactly as in the list (see below). Use the "Rename" or "Share > Save to Files" option of the phone.
   You can name many files at once if you record them in the order of the list.

## What the file is called

Letter names:   \`letter-a-name.mp3\`, \`letter-b-name.mp3\` ...
Letter sounds:  \`sound-a.mp3\`, \`sound-b.mp3\` ...
Vowel sounds:   \`vowel-aa.mp3\`, \`vowel-sh.mp3\` ...
Short words:    the word itself: \`kat.mp3\`, \`dog.mp3\`. A letter with a mark is spelled out: ê is \`e-hat\`, ë is \`e-dots\`,
ô is \`o-hat\`, û is \`u-hat\` (so "bê" is \`b-e-hat.mp3\`).

The ending can be \`.mp3\`, \`.m4a\` (iPhone), \`.wav\` or \`.ogg\`. Use small letters only, no spaces.

## How to put the files into the app

You can do all of this in the browser of a tablet.

1. Open the project page on GitHub and sign in.
2. Go into the folder \`voice-recordings\`, then into \`af\` (Afrikaans) or \`en\` (English).
3. Press **Add file** (top right), then **Upload files**. Choose your recordings (or drag them in).
4. Wait until they are all listed, then scroll down and press **Commit changes**. (Any short message will do.)
5. The next build of the app makes the voice again with your recordings in it. If something is wrong with a
   file (it is silent or damaged) the build says so in its log and uses the computer voice for that phrase.

To replace a recording, upload a new file with the SAME name: it takes the place of the old one.
Files for the other language go into the other folder. An advanced option: \`voice-recordings/index.json\` can say
which file belongs to which phrase, when a file cannot be renamed (see the notes at the end).

## Checks before you upload

- Does it start with the sound itself, with no "um" or breath before it?
- Is it only the sound, name or word, said once?
- Can you hear it in a normal room? Not too soft, not shouting.

## The list
${(['af', 'en'] as Lang[]).map((lang) => `\n### ${LANG_NAME[lang]}: put these files in \`voice-recordings/${lang}/\`\n${table(recordingRows(lang))}`).join('\n')}

## Notes for the person who builds the app

- A recording is found by its file name (above) or through \`voice-recordings/index.json\`:
  \`{ "af": { "kat": "my-recording-1.m4a", "sound:a": "x.wav" }, "en": { } }\` (keys are the phrase as the app says it,
  or \`sound:a\`, \`name:a\`, \`vowel:aa\`; the file is looked for inside the language folder).
- A \`.zip\` in this folder that was saved by the app holds \`af/<name>.wav\` and \`en/<name>.wav\`. When two of them have the
  same phrase the newest recording is used, and a loose file in the language folder goes before a zip.
- The build (scripts/make-voice.py) makes each recording like the other clips: one channel, the quiet cut off, the same loudness,
  MP3. This needs ffmpeg (it is on the GitHub runners). Without ffmpeg only .mp3 files can be used.
- When a recording is added, replaced or removed, only the voice pack that holds the phrase is made again.
`;
}

export function writeAll(): void {
  mkdirSync('voice-recordings/af', { recursive: true });
  mkdirSync('voice-recordings/en', { recursive: true });
  writeFileSync('voice-recordings/README.md', readme());
  writeFileSync('voice-recordings/recording-list.md', listMarkdown());
  writeFileSync('voice-recordings/recording-list.html', listHtml());
  writeFileSync('src/voice/own-list.json', ownListJson());
}
