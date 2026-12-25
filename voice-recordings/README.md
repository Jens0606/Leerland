# Record the voice of Leerland

The voice in the app is made by a computer. It is good, but a computer says some things badly: short words,
and the sounds of the letters (a, e, i, o, u and some others). A real voice is always better. If you record a
phrase and put it in this folder, the app uses your recording instead of the computer voice.

You do not need to record everything. Every phrase you add makes the app better. Start with the letter sounds.

## The easy way: record in the app itself

1. In the app: **Parents' area, Sound and language, Record your own voice**. Tap a letter, tap **Record**, say it once.
   The app uses it at once on that tablet, also without internet. **Next** goes to the following letter.
2. Tap **Save the recordings to a file**. You get one file: `leerland-voice.zip`.
3. Open this folder on GitHub (`voice-recordings`), press **Add file**, **Upload files**, choose the file and press
   **Commit changes**. Do not unpack it. An upload starts the build of a new version of the app with your voice in it.

This project is public: anybody can listen to what is uploaded here, and it stays in the history of the project.
Use the voice of an adult who agrees to that, and only the letters and words of the list.

The rest of this page is for recordings made with another recorder.

(The computer no longer says the lone vowels a, o, u, oo, ui and ô on their own: it says them inside a short word,
"hat", and the vowel is cut out, which keeps them from drifting into "uh" or "oo". The held sounds m, n, l, r, z, w
are checked for a hum. A real recording is still better than any of this.)

There are 103 for Afrikaans and 106 for English in the checklist: the names of the letters, the sounds of the letters, the vowel sounds, and
the most common short words. A printable list is in `recording-list.html` (open it and print it) and the same list is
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

Letter names:   `letter-a-name.mp3`, `letter-b-name.mp3` ...
Letter sounds:  `sound-a.mp3`, `sound-b.mp3` ...
Vowel sounds:   `vowel-aa.mp3`, `vowel-sh.mp3` ...
Short words:    the word itself: `kat.mp3`, `dog.mp3`. A letter with a mark is spelled out: ê is `e-hat`, ë is `e-dots`,
ô is `o-hat`, û is `u-hat` (so "bê" is `b-e-hat.mp3`).

The ending can be `.mp3`, `.m4a` (iPhone), `.wav` or `.ogg`. Use small letters only, no spaces.

## How to put the files into the app

You can do all of this in the browser of a tablet.

1. Open the project page on GitHub and sign in.
2. Go into the folder `voice-recordings`, then into `af` (Afrikaans) or `en` (English).
3. Press **Add file** (top right), then **Upload files**. Choose your recordings (or drag them in).
4. Wait until they are all listed, then scroll down and press **Commit changes**. (Any short message will do.)
5. The next build of the app makes the voice again with your recordings in it. If something is wrong with a
   file (it is silent or damaged) the build says so in its log and uses the computer voice for that phrase.

To replace a recording, upload a new file with the SAME name: it takes the place of the old one.
Files for the other language go into the other folder. An advanced option: `voice-recordings/index.json` can say
which file belongs to which phrase, when a file cannot be renamed (see the notes at the end).

## Checks before you upload

- Does it start with the sound itself, with no "um" or breath before it?
- Is it only the sound, name or word, said once?
- Can you hear it in a normal room? Not too soft, not shouting.

## The list

### Afrikaans: put these files in `voice-recordings/af/`

**Letter names**

| Say | File name | Note |
|---|---|---|
| aa | `letter-a-name.mp3` | the NAME of the letter A |
| bee | `letter-b-name.mp3` | the NAME of the letter B |
| see | `letter-c-name.mp3` | the NAME of the letter C |
| dee | `letter-d-name.mp3` | the NAME of the letter D |
| ee | `letter-e-name.mp3` | the NAME of the letter E |
| ef | `letter-f-name.mp3` | the NAME of the letter F |
| gee | `letter-g-name.mp3` | the NAME of the letter G |
| haa | `letter-h-name.mp3` | the NAME of the letter H |
| ie | `letter-i-name.mp3` | the NAME of the letter I |
| jee | `letter-j-name.mp3` | the NAME of the letter J |
| kaa | `letter-k-name.mp3` | the NAME of the letter K |
| el | `letter-l-name.mp3` | the NAME of the letter L |
| em | `letter-m-name.mp3` | the NAME of the letter M |
| en | `letter-n-name.mp3` | the NAME of the letter N |
| oo | `letter-o-name.mp3` | the NAME of the letter O |
| pee | `letter-p-name.mp3` | the NAME of the letter P |
| kuu | `letter-q-name.mp3` | the NAME of the letter Q |
| er | `letter-r-name.mp3` | the NAME of the letter R |
| es | `letter-s-name.mp3` | the NAME of the letter S |
| tee | `letter-t-name.mp3` | the NAME of the letter T |
| uu | `letter-u-name.mp3` | the NAME of the letter U |
| fee | `letter-v-name.mp3` | the NAME of the letter V |
| wee | `letter-w-name.mp3` | the NAME of the letter W |
| eks | `letter-x-name.mp3` | the NAME of the letter X |
| ei | `letter-y-name.mp3` | the NAME of the letter Y; one clip, also used for the sound of Y, so say it once |
| zet | `letter-z-name.mp3` | the NAME of the letter Z |

**Letter sounds**

| Say | File name | Note |
|---|---|---|
| a (sound) | `sound-a.mp3` | the SOUND of the letter A, as at the start of "appel" |
| b (sound) | `sound-b.mp3` | the SOUND of the letter B, as at the start of "bal" |
| c (sound) | `sound-c.mp3` | the SOUND of the letter C, as at the start of "cowboy"; one clip, also used for the sound of K, so say it once |
| d (sound) | `sound-d.mp3` | the SOUND of the letter D, as at the start of "dolfyn" |
| e (sound) | `sound-e.mp3` | the SOUND of the letter E, as at the start of "emmer" |
| f (sound) | `sound-f.mp3` | the SOUND of the letter F, as at the start of "fiets"; one clip, also used for the sound of V, so say it once |
| g (sound) | `sound-g.mp3` | the SOUND of the letter G, as at the start of "geskenk" |
| h (sound) | `sound-h.mp3` | the SOUND of the letter H, as at the start of "hond" |
| i (sound) | `sound-i.mp3` | the SOUND of the letter I, as at the start of "inkvis" |
| j (sound) | `sound-j.mp3` | the SOUND of the letter J, as at the start of "jas" |
| l (sound) | `sound-l.mp3` | the SOUND of the letter L, as at the start of "leeu" |
| m (sound) | `sound-m.mp3` | the SOUND of the letter M, as at the start of "maan" |
| n (sound) | `sound-n.mp3` | the SOUND of the letter N, as at the start of "neus" |
| o (sound) | `sound-o.mp3` | the SOUND of the letter O, as at the start of "otter" |
| p (sound) | `sound-p.mp3` | the SOUND of the letter P, as at the start of "piesang" |
| q (sound) | `sound-q.mp3` | the SOUND of the letter Q, as at the start of "quiz" |
| r (sound) | `sound-r.mp3` | the SOUND of the letter R, as at the start of "renoster" |
| s (sound) | `sound-s.mp3` | the SOUND of the letter S, as at the start of "son" |
| t (sound) | `sound-t.mp3` | the SOUND of the letter T, as at the start of "tand" |
| u (sound) | `sound-u.mp3` | the SOUND of the letter U, as in "bus" |
| w (sound) | `sound-w.mp3` | the SOUND of the letter W, as at the start of "wortel" |
| x (sound) | `sound-x.mp3` | the SOUND of the letter X, as in "taxi" |
| z (sound) | `sound-z.mp3` | the SOUND of the letter Z, as at the start of "zoem" |

**Vowel and letter-pair sounds**

| Say | File name | Note |
|---|---|---|
| aa | `vowel-aa.mp3` | as in "maan" |
| ee | `vowel-ee.mp3` | as in "meer" |
| oo | `vowel-oo.mp3` | as in "boom" |
| uu | `vowel-uu.mp3` | as in "muur" |
| ie | `vowel-ie.mp3` | as in "nie" |
| oe | `vowel-oe.mp3` | as in "boek" |
| ou | `vowel-ou.mp3` | as in "ou" |
| ui | `vowel-ui.mp3` | as in "huis" |
| eu | `vowel-eu.mp3` | as in "seun" |
| ei | `vowel-ei.mp3` | as in "by" |
| aai | `vowel-aai.mp3` | as in "braai" |
| ooi | `vowel-ooi.mp3` | as in "mooi" |
| oei | `vowel-oei.mp3` | as in "koei" |
| eeu | `vowel-eeu.mp3` | as in "leeu" |
| ê | `vowel-e-hat.mp3` | as in "bê" |
| ë | `vowel-e-dots.mp3` | as in "reën" (the part with the dots) |
| ô | `vowel-o-hat.mp3` | as in "môre" |
| û | `vowel-u-hat.mp3` | as in "brûe" |

**Short words**

| Say | File name | Note |
|---|---|---|
| van | `van.mp3` | the word, said once, clearly |
| op | `op.mp3` | the word, said once, clearly |
| deel | `deel.mp3` | the word, said once, clearly |
| sy | `sy.mp3` | the word, said once, clearly |
| was | `was.mp3` | the word, said once, clearly |
| een | `een.mp3` | the word, said once, clearly |
| by | `by.mp3` | the word, said once, clearly |
| toe | `toe.mp3` | the word, said once, clearly |
| oor | `oor.mp3` | the word, said once, clearly |
| here | `here.mp3` | the word, said once, clearly |
| twee | `twee.mp3` | the word, said once, clearly |
| meer | `meer.mp3` | the word, said once, clearly |
| net | `net.mp3` | the word, said once, clearly |
| deur | `deur.mp3` | the word, said once, clearly |
| kos | `kos.mp3` | the word, said once, clearly |
| laat | `laat.mp3` | the word, said once, clearly |
| dag | `dag.mp3` | the word, said once, clearly |
| jaar | `jaar.mp3` | the word, said once, clearly |
| lank | `lank.mp3` | the word, said once, clearly |
| gee | `gee.mp3` | the word, said once, clearly |
| eet | `eet.mp3` | the word, said once, clearly |
| af | `af.mp3` | the word, said once, clearly |
| voor | `voor.mp3` | the word, said once, clearly |
| bly | `bly.mp3` | the word, said once, clearly |
| drie | `drie.mp3` | the word, said once, clearly |
| huis | `huis.mp3` | the word, said once, clearly |
| suid | `suid.mp3` | the word, said once, clearly |
| dae | `dae.mp3` | the word, said once, clearly |
| son | `son.mp3` | the word, said once, clearly |
| help | `help.mp3` | the word, said once, clearly |
| warm | `warm.mp3` | the word, said once, clearly |
| reën | `re-e-dots-n.mp3` | the word, said once, clearly |
| reg | `reg.mp3` | the word, said once, clearly |
| geen | `geen.mp3` | the word, said once, clearly |
| seun | `seun.mp3` | the word, said once, clearly |
| lig | `lig.mp3` | the word, said once, clearly |

### English: put these files in `voice-recordings/en/`

**Letter names**

| Say | File name | Note |
|---|---|---|
| ay | `letter-a-name.mp3` | the NAME of the letter A |
| bee | `letter-b-name.mp3` | the NAME of the letter B |
| see | `letter-c-name.mp3` | the NAME of the letter C |
| dee | `letter-d-name.mp3` | the NAME of the letter D |
| ee | `letter-e-name.mp3` | the NAME of the letter E |
| ef | `letter-f-name.mp3` | the NAME of the letter F |
| jee | `letter-g-name.mp3` | the NAME of the letter G |
| aitch | `letter-h-name.mp3` | the NAME of the letter H |
| eye | `letter-i-name.mp3` | the NAME of the letter I |
| jay | `letter-j-name.mp3` | the NAME of the letter J |
| kay | `letter-k-name.mp3` | the NAME of the letter K |
| el | `letter-l-name.mp3` | the NAME of the letter L |
| em | `letter-m-name.mp3` | the NAME of the letter M |
| en | `letter-n-name.mp3` | the NAME of the letter N |
| oh | `letter-o-name.mp3` | the NAME of the letter O |
| pee | `letter-p-name.mp3` | the NAME of the letter P |
| cue | `letter-q-name.mp3` | the NAME of the letter Q |
| ar | `letter-r-name.mp3` | the NAME of the letter R |
| ess | `letter-s-name.mp3` | the NAME of the letter S |
| tee | `letter-t-name.mp3` | the NAME of the letter T |
| you | `letter-u-name.mp3` | the NAME of the letter U |
| vee | `letter-v-name.mp3` | the NAME of the letter V |
| double-you | `letter-w-name.mp3` | the NAME of the letter W |
| ex | `letter-x-name.mp3` | the NAME of the letter X |
| why | `letter-y-name.mp3` | the NAME of the letter Y |
| zed | `letter-z-name.mp3` | the NAME of the letter Z |

**Letter sounds**

| Say | File name | Note |
|---|---|---|
| a (sound) | `sound-a.mp3` | the SOUND of the letter A, as at the start of "apple" |
| b (sound) | `sound-b.mp3` | the SOUND of the letter B, as at the start of "ball" |
| c (sound) | `sound-c.mp3` | the SOUND of the letter C, as at the start of "cat"; one clip, also used for the sound of K, so say it once |
| d (sound) | `sound-d.mp3` | the SOUND of the letter D, as at the start of "dog" |
| e (sound) | `sound-e.mp3` | the SOUND of the letter E, as at the start of "egg" |
| f (sound) | `sound-f.mp3` | the SOUND of the letter F, as at the start of "fish" |
| g (sound) | `sound-g.mp3` | the SOUND of the letter G, as at the start of "goat" |
| h (sound) | `sound-h.mp3` | the SOUND of the letter H, as at the start of "hat" |
| i (sound) | `sound-i.mp3` | the SOUND of the letter I, as at the start of "insect" |
| j (sound) | `sound-j.mp3` | the SOUND of the letter J, as at the start of "juice" |
| l (sound) | `sound-l.mp3` | the SOUND of the letter L, as at the start of "lion" |
| m (sound) | `sound-m.mp3` | the SOUND of the letter M, as at the start of "moon" |
| n (sound) | `sound-n.mp3` | the SOUND of the letter N, as at the start of "nose" |
| o (sound) | `sound-o.mp3` | the SOUND of the letter O, as at the start of "octopus" |
| p (sound) | `sound-p.mp3` | the SOUND of the letter P, as at the start of "pig" |
| q (sound) | `sound-q.mp3` | the SOUND of the letter Q, as at the start of "queen" |
| r (sound) | `sound-r.mp3` | the SOUND of the letter R, as at the start of "rabbit" |
| s (sound) | `sound-s.mp3` | the SOUND of the letter S, as at the start of "sun" |
| t (sound) | `sound-t.mp3` | the SOUND of the letter T, as at the start of "tiger" |
| u (sound) | `sound-u.mp3` | the SOUND of the letter U, as at the start of "umbrella" |
| v (sound) | `sound-v.mp3` | the SOUND of the letter V, as at the start of "van" |
| w (sound) | `sound-w.mp3` | the SOUND of the letter W, as at the start of "web" |
| x (sound) | `sound-x.mp3` | the SOUND of the letter X, as in "box" |
| y (sound) | `sound-y.mp3` | the SOUND of the letter Y, as at the start of "yo-yo" |
| z (sound) | `sound-z.mp3` | the SOUND of the letter Z, as at the start of "zebra" |

**Vowel and letter-pair sounds**

| Say | File name | Note |
|---|---|---|
| sh | `vowel-sh.mp3` | as in "ship" (shhh) |
| ch | `vowel-ch.mp3` | as in "chip" |
| th | `vowel-th.mp3` | as in "thin" |
| ck | `vowel-ck.mp3` | as in "duck" (just "k") |
| ng | `vowel-ng.mp3` | as in "ring" |
| ph | `vowel-ph.mp3` | as in "phone" (just "f") |
| kn | `vowel-kn.mp3` | as in "knee" (just "n") |
| wr | `vowel-wr.mp3` | as in "write" (just "r") |
| wh | `vowel-wh.mp3` | as in "when" |
| ee | `vowel-ee.mp3` | as in "see" |
| oo | `vowel-oo.mp3` | as in "moon" |
| ai | `vowel-ai.mp3` | as in "rain" |
| oa | `vowel-oa.mp3` | as in "boat" |
| ow | `vowel-ow.mp3` | as in "cow" |
| oy | `vowel-oy.mp3` | as in "boy" |
| ar | `vowel-ar.mp3` | as in "car" |
| or | `vowel-or.mp3` | as in "fork" |
| er | `vowel-er.mp3` | as in "her" |
| igh | `vowel-igh.mp3` | as in "night" |

**Short words**

| Say | File name | Note |
|---|---|---|
| the | `the.mp3` | the word, said once, clearly |
| a | `a.mp3` | the word, said once, clearly |
| is | `is.mp3` | the word, said once, clearly |
| and | `and.mp3` | the word, said once, clearly |
| in | `in.mp3` | the word, said once, clearly |
| of | `of.mp3` | the word, said once, clearly |
| to | `to.mp3` | the word, said once, clearly |
| what | `what.mp3` | the word, said once, clearly |
| it | `it.mp3` | the word, said once, clearly |
| you | `you.mp3` | the word, said once, clearly |
| with | `with.mp3` | the word, said once, clearly |
| how | `how.mp3` | the word, said once, clearly |
| on | `on.mp3` | the word, said once, clearly |
| for | `for.mp3` | the word, said once, clearly |
| that | `that.mp3` | the word, said once, clearly |
| are | `are.mp3` | the word, said once, clearly |
| he | `he.mp3` | the word, said once, clearly |
| was | `was.mp3` | the word, said once, clearly |
| does | `does.mp3` | the word, said once, clearly |
| has | `has.mp3` | the word, said once, clearly |
| not | `not.mp3` | the word, said once, clearly |
| from | `from.mp3` | the word, said once, clearly |
| one | `one.mp3` | the word, said once, clearly |
| we | `we.mp3` | the word, said once, clearly |
| at | `at.mp3` | the word, said once, clearly |
| many | `many.mp3` | the word, said once, clearly |
| they | `they.mp3` | the word, said once, clearly |
| why | `why.mp3` | the word, said once, clearly |
| have | `have.mp3` | the word, said once, clearly |
| did | `did.mp3` | the word, said once, clearly |
| when | `when.mp3` | the word, said once, clearly |
| his | `his.mp3` | the word, said once, clearly |
| can | `can.mp3` | the word, said once, clearly |
| this | `this.mp3` | the word, said once, clearly |
| but | `but.mp3` | the word, said once, clearly |
| two | `two.mp3` | the word, said once, clearly |

## Notes for the person who builds the app

- A recording is found by its file name (above) or through `voice-recordings/index.json`:
  `{ "af": { "kat": "my-recording-1.m4a", "sound:a": "x.wav" }, "en": { } }` (keys are the phrase as the app says it,
  or `sound:a`, `name:a`, `vowel:aa`; the file is looked for inside the language folder).
- A `.zip` in this folder that was saved by the app holds `af/<name>.wav` and `en/<name>.wav`. When two of them have the
  same phrase the newest recording is used, and a loose file in the language folder goes before a zip.
- The build (scripts/make-voice.py) makes each recording like the other clips: one channel, the quiet cut off, the same loudness,
  MP3. This needs ffmpeg (it is on the GitHub runners). Without ffmpeg only .mp3 files can be used.
- When a recording is added, replaced or removed, only the voice pack that holds the phrase is made again.
