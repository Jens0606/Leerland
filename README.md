# Leerland

A play-and-learn app for children from about 3 to 11, in **Afrikaans and English**, made for a tablet with a pen (a finger works just as well).

**For a children's app:** no adverts, no tracking, no accounts. Names, stars and progress are stored on the tablet only and are never sent anywhere. The voice, the pictures and the games are all inside the app, so it works without the internet. The only thing the Android app ever asks the internet is "is there a newer version?" (about twice a day, from GitHub; nothing about the children is sent), and the answer is shown in the parents' area only.

**Website:** https://jens0606.github.io/Leerland/

---

## Levels, points and stickers

| | |
|---|---|
| **Three tiers of 100 levels** | Every game and every lesson course has a map of levels: Easy, Medium and Hard (turtle, rabbit, leopard), 100 levels each, 300 in one climb. Each level is 0.25% harder than the one before (`difficulty = 1.0025^n`, see `src/levels.ts`). The next tier opens from level 50 of the one below (and Medium needs 3, Hard 6 rounds with three stars). Each tier pays more and is judged more strictly; on Hard the clock runs (if a parent allows it). The first level of a lesson unit shows the lesson (with a Skip button), the next levels ask more difficult questions about it. |
| **Kinds of points** | Letter and English games pay *plant* points (fields and trees); stories and Play Together pay *animal* points (animals and pens); Number Island pays *building* points (buildings, land, workers); Thinking Island pays *decoration* points; a few general stars come with a good round and buy anything. The shop shows the kind beside every price and the top bar shows what the child has. |
| **No grinding** | The same game again within twenty minutes pays less each time (100, 100, 80, 60, 40, 25 percent), but always at least one point. |
| **Girl or boy** | Asked when a child is added (and changeable in the parents' area); it only picks which stickers are shown. |
| **Stickers** | A sticker for every tenth level. Every game has its own collection of 50; a full collection is made better by harder levels. Three tiers: grey (easy), coloured (medium), gold (hard); the top of the Hard map is shiny. Themes by age and gender: ice princesses, snowflake queens, pop idols, glowing singers, axolotls and cute animals; cars, trucks, robots, dinosaurs, rockets, heroes. All drawn in the app (`ui/sticker-art.ts`), none copied from anything. |
| **My Sticker Book** | Beside My Farm on the map: guided pages (50 numbered slots per game) or a free board to place and drag stickers. |
| **My Journey** | A trail of stops for every game on the map button; a stop lights when its level has been passed. |

## Install the Android app (recommended)

The app has its own built-in voice, so it speaks on any tablet.

1. On the tablet, open this link in Chrome: **https://github.com/Jens0606/Leerland/releases/latest/download/Leerland.apk**
2. Chrome downloads `Leerland.apk`. Tap **Open** when the download finishes (or find it in **My Files → Downloads**).
3. Android asks whether Chrome may install apps: tap **Settings**, switch on **Allow from this source**, then go back.
4. Tap **Install**. If Google Play Protect asks, tap **More details → Install anyway** (the app is not from the Play Store, so Google does not know it yet).
5. Open **Leerland** from your home screen.

**Updating:** when a newer version is out, the parents' area says so at the top: tap **Get the update**, open the downloaded file and tap **Update**. (Or open the link above again and install it over the old one.) The children, their stars and their progress stay.

> **Do not uninstall the app to update it.** Uninstalling removes the children's stars and progress. Installing a new version over the old one keeps everything.

> The app and the website keep separate storage: stars earned in one do not show in the other. Use the app on the tablet; the website is a spare.

## Or use the website

1. Open **Chrome** and go to **https://jens0606.github.io/Leerland/**
2. Tap the **⋮** menu → **Add to home screen** → **Install**.

---

## The first start (for a parent)

1. Choose the language (it can be changed at any time).
2. Choose a **parent PIN** of four digits and enter it twice. It locks the parents' area. **Write it down**: it cannot be recovered. If it is forgotten, the app has to be uninstalled and installed again, and everyone starts from the beginning.
3. Add each child: a first name, an animal and a colour. The name stays on the tablet.

After that the app opens on **"Who is playing today?"**. A child taps their animal, chooses the **age level** (3–5, 6–8 or 9–11), chooses a game and a level on its map (three tiers of 100 levels: easy, medium, hard), and plays. The choice of last time is already selected.

## What is in it now

| | |
|---|---|
| **A map with 16 islands** | Reading and Writing, Afrikaans, English, isiZulu, Mathematics, Natural Sciences, Life Sciences, Technology, Geography, History, Social Sciences, Life Skills, Creative Arts, Thinking, the Bible Island and Play together, each with something for every age level, and the child's own farm. The games described below sit on these islands. |
| **Lesson courses** | 12 deep courses (body, space, earth, science, technology, South Africa, history, maths, English, Afrikaans, geography, life skills): 798 lesson units, 3 344 lesson pages and 17 554 questions (numbers from `npm run count`). A unit is a short lesson of 4 to 6 pages with pictures and diagrams, then a bank of at least 24 questions (14 for ages 6–8) of five degrees of difficulty. Also 148 Bible stories, 165 picture stories and 245 offline tasks. |
| **Write letters** (3–5, 6–8) | Every letter, capital and small: the app shows how it is written, then the child traces it with the pen or a finger, starting at the green dot. The voice says the letter's **sound** and a word that starts with it, with a picture. |
| **Hear the sound** (3–5, 6–8) | The voice says the sound of a letter; which picture starts with it? Tapping a picture says its word. Later the letter is no longer shown, and at the last step there is only the letter, without its sound. |
| **First letter** (3–5, 6–8) | A picture and its word; which letter does the word start with? Tapping a letter says its sound. Later come letters that are easily mixed up (b d p, m n), and the last letter of a word. |
| **Build the word** (all ages) | A picture, its word said out loud, and letter tiles to tap or drag into place. The youngest copy short words that are shown pale and hear them sounded out ("k – a – t ... kat"); the oldest build long words from tiles with letters among them that do not belong. |
| **Write the word** (all ages) | A whole word written with the pen or a finger, letter by letter: first with the app showing how, then along a dotted line, then by yourself, and at the last step **from memory** (only the picture is shown). |
| **Word search** (all ages) | Words hidden in a block of letters: drag a finger over a word to cross it off the list. The youngest see a picture with each word and the block is small; later the words run slanting and backwards in bigger blocks. Real words that are *not* on the list but are in the block pay **extra points**. |
| **My body, Nature, Space, Cars** (all ages) and **Countries and flags** (6–8, 9–11) | On Story Island. Tap the right picture (the heart, the planet, the wheel, the flag of Japan), say what a picture is, then questions with four answers (which part pumps the blood, which planet is the Red Planet, what stops the car, what is the capital of France). Everything is read out loud, in both languages. |
| **Write numbers** (3–5, 6–8) | The numbers 0 to 9, written the same way. |
| **Count with me** (3–5, 6–8) | How many are there? Tapping a thing counts it out loud. |
| **Sums** (6–8, 9–11) | From 2 + 3 up to times tables, division, missing numbers and three-digit sums. The answer is tapped on big number keys. |
| **More or less** (3–5, 6–8) | Which side has more, which has fewer? First two groups of pictures, then numbers, then the signs <, = and >. |
| **Plus and minus** (3–5, 6–8) | The first sums, with pictures to count: 2 + 3 with two and three things, 5 − 2 with two of them gone pale. Up to 5, then 10, then 20. |
| **Times tables** (6–8, 9–11) | The child chooses a table (2, 3, 4, 5 and 10 at 6–8; 2 to 12 and "all mixed" at 9–11). It starts in order with rows of dots to count, then in any order, then typed, then with division and missing numbers. Each table keeps its own stars. |
| **Fractions** (6–8, 9–11) | Halves, quarters and thirds of shapes and of groups of things; later which fraction is bigger, fractions that are just as big, a fraction of a number, and adding fractions. |
| **What time is it?** (6–8, 9–11) | A clock with hands: full hours, half hours, quarters, then to five minutes, the 24-hour clock, "what time will it be in 25 minutes?" and how many minutes pass between two times. In Afrikaans "half 4" means half past three, as it is said. |
| **Money** (6–8, 9–11) | South African coins and notes: how much is this, pay exactly the right amount by tapping coins onto the counter, how much change, and what two things cost together. |
| **Word sums** (6–8, 9–11) | A little story read out loud ("The monkey has 4 bananas and gets 3 more…"), answered on the number keys. From adding to ten up to stories with two steps. |
| **Number puzzles** (6–8, 9–11) | Which two numbers make ten? Number pyramids, a machine with a secret rule, and magic squares. |
| **Drawing and Colouring Island** (all ages) | No points, nothing judged. **Colour in**: over 600 pictures in 20 groups (the first groups suit a girl, a boy or neither, from the child's profile), each turned by the tablet into a colouring page (`src/draw/regions.ts` finds the areas of the picture); tap an area to fill it, or paint with a brush and rub out with the rubber; more than 130 colours plus a slider for any colour; Undo takes back one thing at a time. **Learn to draw**: 36 animals and things, an example on the left shown one step at a time, the child's own empty page on the right (no lines to trace), Undo for each line. **Draw freely**: a blank page, any colour. |
| **Patterns** (all ages, on Number Island) | What comes next? Rows of pictures or numbers, or a figure that turns round (and later flips over): which way does it point next? |
| **Write it yourself** (6–11, Letter Island) | The word is said and the child writes it freehand on the lines; the tablet reads the handwriting on the device (`src/games/recognize.ts`: the strokes are laid over the way each letter is taught) and marks the letters it could not read. |
| **What do they share?** (all ages, Letter Island) | Three pictures (apple, orange, watermelon) and at least ten letter blocks to spell what they are (fruit). A hint puts the next letter in, and takes 30% off what the question pays. |
| **The tutor** | Before every activity a short, voiced lesson with pictures (a long one for the clock) that goes on by itself; a Skip button is always there. Lessons are in `src/content/lessons.ts`. |
| **Find it** (all ages) | The voice names a thing, or asks for a kind of thing ("which one is an animal?"), and the child finds it. Later: whose shadow is this, and what is this little piece of a picture? |
| **Odd one out** (all ages) | Which one does not belong? Pictures and shapes for the younger children; numbers for the older ones (even and odd, times tables, primes and squares). |
| **Sorting** (all ages) | Things on a tray and two or three baskets: animals and food, colours and shapes, and for the older children numbers by a rule. Tap a thing, then its basket. |
| **Memory** (all ages) | Pairs of cards, from two pairs to twelve, and "which one is gone?": look at a row of pictures, tap the eye, and one has disappeared. |
| **Shapes** (all ages) | Names of shapes, biggest and smallest, on and under; later turning, folding and mirroring shapes in the head, counting stacked blocks, and measuring on a grid. |
| **Maze** (all ages) | The child's own animal has to reach the star. The way is drawn with a finger or the pen. Every maze is new; the big ones have a key to fetch first. |
| **Brain teasers** (all ages) | Which picture is missing from the grid? Little sudokus with pictures and numbers, and scales that tell which one is the heaviest. |
| **Program the robot** (all ages) | First steps in programming: lay out a row of arrows, press the green button, and the robot walks them. Later the robot turns left and right, arrows are done several times, and there is a key to fetch. |
| **Listen and choose** (English Island, all ages) | The voice says something in English ("dog", "red circle", "seven") and the child taps the picture. No reading is needed: the question is asked in the child's own language, and only the answer is English. Big headphones say it again. |
| **What is it in English?** (all ages) | A picture, and English words to choose from. For children who cannot read yet the words are only heard: each card with an ear says its word when tapped, and the green button means "this one". Later the words are written. |
| **Word power** (6–8, 9–11) | English and Afrikaans words side by side: a picture word into English, an English word back into Afrikaans, describing and doing words, opposites, rhymes, and at the end questions that are written in English. |
| **Spell in English** (6–8, 9–11) | Build the word, with English words: the voice says the word in English and the letter tiles are tapped or dragged into place. |
| **Build the sentence** (6–8, 9–11) | Word tiles are tapped in the right order. First the English sentence is heard; later it is given in Afrikaans and has to be said in English; at the last step one tile does not belong. |
| **Which word fits?** (6–8, 9–11) | An English sentence with a gap: am, is or are; a or an; one and many; he, she and it; in, on and at; yesterday (went, saw, ate); bigger and biggest; how much and how many. |
| **Listen to a story** (Story Island, 3–5 and 6–8) | Eight short picture stories, written for Leerland, in Afrikaans and in English. The voice reads one page at a time, with big pictures; the child turns the pages, and the speaker reads a page again. Then four questions, answered by tapping a picture (the word is under it and is said when it is tapped). No reading is needed. |
| **Read a story** (6–8 and 9–11) | Stories to read alone: six short ones for beginning readers (about 90 words, three written answers to choose from) and eight longer texts for good readers (stories and facts about animals and nature, about 190 words, five questions with four answers, some of them about what a word means or why something happened). A small speaker beside each paragraph reads it out if help is wanted. There is never a clock on a story. "Look at the story again" is allowed during the questions. |
| **Play together** (all ages) | Who plays is chosen first (any profile, or a visiting friend with a typed name; a friend earns nothing), games with turns say whose turn it is by name, a rotate button puts the children face to face (the far half upside down, remembered), and a fifth game, **find it first**, is a hidden-item race. Four games for two children on one tablet, side by side (one above the other when the tablet is held upright): **tug of war** (sums on each side, every right answer pulls the flag), **quick eyes** (find the picture or word first; a race to the flag), **memory for two** and **four in a row** (one board, taking turns). Each child plays at their own level and in their own language: the little one counts pictures while the big one multiplies; in four in a row the youngest only needs three in a row; in memory the younger child gets a second try. Two fingers can touch at the same moment. A brother or sister is chosen from the profiles, or a visiting friend at an age level (nothing is stored for a friend). A match is worth two stars for the winner and one for the other (two each for a draw); after five matches a day it is just for fun. In the parents' view these games show as "played together", never as "needs practice". |
| **It adapts** | Each game quietly gets harder after good rounds and easier after hard ones, within the age level that was chosen. |
| **Gentle with mistakes** | No red crosses. A hint and a second try; then the answer is shown and the question comes back later. |
| **Stars** | One to three stars for every round. Stars are only ever added, never taken away. They are the coins for the child's farm. |
| **My Farm** | Every child has a farm of their own that grows only through the learning games (see below). |
| **Hard tier** | On the Hard tier (never for 3–5) a clock runs and there is a score to beat. A parent can switch the clock off. |
| **Read to me** | A speaker button on every screen says what is written. |
| **Two languages** | The AF / EN button switches between Afrikaans and English; the app remembers it for each child. |
| **Parents' area** | Behind the PIN: add or change children, a **test profile** (free stars and levels for trying things; never counted in reports), **progress** and a **term report card** (marks by subject with curriculum codes, printable) for each child, **offline tasks** that a parent marks, a **play-time limit** for each child, switch the voice, the sound effects, the music and the clock on or off, change the language and the PIN, and see when a newer version is ready. |

### The parents' area: progress and play time

Tap **Parents** (top of the first screen or the map), enter the PIN, and tap **Progress** next to a child.

- **Play time.** How long the child played today and on each of the last seven days. Time counts in the games and on the farm while the app is on the screen; it does not count in the parents' area or while the tablet sleeps.
- **A limit per day** (none, 15, 30, 45, 60, 90 or 120 minutes; none to begin with). Two minutes before the end the child is told, in words and out loud. When the time is up, the game being played is finished first, and then a friendly "see you tomorrow" screen comes. Nothing is taken away. A parent can allow **15 or 30 minutes more**, or **no limit for today**, with the PIN. Each child has their own limit and their own clock.
- **At a glance.** Rounds played, time in the games, days played and stars earned; which games are going well and which could do with practice.
- **Each island and game.** How many rounds, how many times right at the first try lately, the step the child is on (out of the steps for their age), and when it was last played.

It is all worked out on the tablet from what is stored there; nothing is sent anywhere.

**Music.** A soft tune plays on the map and on the farm (not during the games, so the voice is easy to hear). It goes quiet while the voice speaks, and can be switched off in the parents' area.

### My Farm

A farm-building game inside the app, seen from an angle (like a little 3D world). It cannot be played on its own: **everything on it is earned in the learning games.** Drag with one finger to look around, pinch (or use + and −) to zoom, tap things to use them.

- **Water** makes things grow, and water only comes from playing: every finished round of a game brings a few drops (more for more stars), and so do the **jobs** on the job board. A watered plant then **grows on a timer** (a carrot takes about two minutes, a pineapple about half an hour: the higher the level a plant unlocks at, the longer it takes). The timer runs on the clock, so the farm does not have to be open.
- **Stars** are always needed to build or buy: fields, fruit trees, 24 animals (from a chicken to a lion), a well, a tractor, a barn, an oven, and many things just for fun. The tent can be built up into a hut, a house, a farmhouse and at last a castle.
- **Materials** (wood, stone, clay, and planks and bricks made from them) are needed as well. A child can chop a tree or break a rock by tapping it; **workers** do it faster and carry it home. The storehouse and warehouse make more room, the sawmill makes planks, the kiln makes bricks.
- **Pens.** Animals need a pen: a fence with a gate. Draw it with one finger; the cost (stars and wood) is shown before it is built. A pen holds as many animals as it has room for. Pets and bees need no pen.
- **Workers** are hired for stars: a lumberjack (wood), a miner (stone and clay), a herder (feeds the animals and collects) and a gardener (waters and harvests). They walk about the farm, and the lumberjack and miner go on working for a few hours while the app is closed. A new worker is **slow** (level 1); each worker can be raised to level 5 for points, and the farm's own level decides how far (a young farm cannot raise workers much). Higher workers walk and work faster, and bring home more while the app is closed.
- **Land** has no end: the next piece can always be bought, but each piece costs more than the last. Wild trees, rocks and clay grow on land that is not bought yet.
- **Orders** ask for things the farm can make and pay in farm points. Farm points raise the farm's **level** (1 to 40); every level unlocks something new.
- Things can be moved around and put away (nothing is ever lost, and nothing is ever taken away). The **Move** button at the bottom picks up several things at once: tap them one by one, or tap a fence or an animal and then "The whole pen" to take the fence, the gate and the animals together, and put them down somewhere else.
- Fences and gates can be bought one after the other, and the pen tool stays on while there is wood and there are points for another pen.
- The **album** shows everything there is to collect, and the medals. It is made for the long run: many hundreds of rounds of the learning games.
- Nothing wilts and nothing has to be done every day. The farm waits (only the workers go on, a little).

Each child's farm is stored on the tablet with the rest of their progress.

### Pen and finger

Both work everywhere. While a letter is being written or a letter tile is being moved, a hand resting on the screen does not disturb the pen.

The app cannot read handwriting. It knows which letter comes next and follows the pen along it; in "Write the word" from memory it shows only where the letter starts, and shows the way after three misses.

### The voice

The letter games only use words that are written as they sound at the place that matters: a word in "Hear the sound" starts with the plain sound of its first letter (so no "giraffe" for g and no "uil" for u), and the first words to build and write can be sounded out letter by letter (kat, son, pig, hat). The lists are in `src/content/spelling.ts`.

The voice is made in advance by a speech engine ([Piper](https://github.com/OHF-Voice/piper1-gpl)) and packed into the app as sound clips, so nothing has to be downloaded and it does not depend on the tablet's own text-to-speech. It is a computer voice. If it says a letter sound or a word wrongly, say which one: each can be corrected.

---

For a guide in plain language (what each part does, what still needs a person), see [docs/README-for-parents.md](docs/README-for-parents.md).

## For developers

One web app (Vite + TypeScript, an installable PWA), wrapped as an Android app with Capacitor. No server; everything is stored on the device (IndexedDB).

```
npm ci
npm run dev          # the website, on this computer
npm test             # unit tests
npm run build        # the website (dist/)
LEERLAND_WEB_LITE=1 npm run build   # the website without the voice of the lessons and Bible stories (what GitHub Pages gets)
npm run count        # counts islands, lesson units, questions ...
npm run build:app    # the web part of the Android app (dist-app/) and `cap sync`
```

### Contributing: the usual flows

```
npm run check            # tsc + all unit tests (what CI runs first)
npm run test:fast        # unit tests without the slow chess-bot file (the bots have their own `npx vitest run tests/chess-bot.test.ts`)
npm run build:test       # build for the browser tests: phrase list, stand-in voice (seconds, skipped when unchanged), vite build
npm run regress          # build:test, then EVERY browser suite at 1280x800 and 360x740, in parallel (one worker per core)
npm run regress -- --resume                      # go on where an interrupted run stopped (results: build/regress/results.json)
npm run regress -- --only zoo,farm --sizes 360   # a few suites; --no-build when dist/ is current; --list shows the suites
npm run voice:test       # the clip-by-clip reuse of scripts/make-voice.py (fake Piper)
```

`regress` retries once the checks that are known to be timing-sensitive (listed in `scripts/regress.mjs`, `FLAKY`) and prints them as
"flaky" if they pass the second time; any other failure is real and is shown with its log (`build/regress/logs/`). The release
procedure is in [`docs/RELEASING.md`](docs/RELEASING.md); where the build time goes is in [`docs/release-speed.md`](docs/release-speed.md).

A single suite by hand (needs a built site served with `npx vite preview --port 4173`, or set `LEERLAND_URL`):

```
node tests/browser/check.cjs 1280 800         # behaviour of the learning games
node tests/browser/farm.cjs 1280 800          # behaviour of the farm
node tests/browser/walk.cjs tablet 1280 800   # a picture of every screen, in build/shots/
```

When you write a browser check, wait for a condition (`page.waitForFunction`, `waitForSelector`, or a small polling helper) instead of
a fixed `waitForTimeout`; fixed sleeps are what made the phone-size runs flaky. A new suite file must be added to `SUITES` in
`scripts/regress.mjs` (the runner warns about files it does not know).

**The voice and the size of the website.** The main voice of each language (`public/voice/af.bin`, `en.bin`, about 100 MB each) holds the games and menus; every Bible story and every lesson unit has a pack of its own (`voice/bible/<story>/`, `voice/deep/<unit>/`), loaded when it opens. With the real voice all of it is about 1 GB (the APK is 1.03 GB), too much for GitHub Pages (about 1 GB), so `deploy.yml` builds the website with `LEERLAND_WEB_LITE=1`, which leaves the story and lesson packs out (about 0.25 GB); a missing pack is skipped quietly and the app just does not speak that text. The Android app has everything. The service worker (`vite.config.ts`) precaches only the app shell (about 17 MB) and keeps the voice files (whole files, no range requests) in runtime caches the first time they are heard, so the website's voice also works offline afterwards.

The voice clips are made in the GitHub build (`.github/actions/voice`, `scripts/make-voice.py`) from the list of everything the app can say (`src/voice/phrases.ts`), and cached per clip (a clip is made again only when its phrase, the voice, or the way it is made changes; `scripts/voice_reuse.py`). A run with no new phrases takes about a minute. Bump `PIPELINE` in `scripts/voice_overrides.py` to make every clip again on purpose.

| Workflow | When | What |
|---|---|---|
| `deploy.yml` | push to `main` | builds the website and publishes it on GitHub Pages |
| `android.yml` | push to `main` | builds the signed APK and publishes it as the latest release (`app-v1.0.<run>`) |
| `android-test.yml` | push to `claude/**` | unit tests, then the whole app on an Android tablet emulator, driven with real touches and a real pen |
| `keep-signing-key.yml` | every day | keeps the signing key in the Actions cache alive |

The signing key is created by the first build and lives in this repository's Actions cache; it is never committed in the clear. An encrypted copy (`android/signing-key.enc`, locked with the repository secret `KEY_BACKUP_PASSPHRASE`) is also kept, so a lost cache can be restored. Every release is checked against the recorded fingerprint (`android/signing-fingerprint.txt`) before it is published. The key of 2026-12-13 replaced an earlier one that was lost from the cache (`android/old-signing-fingerprints.txt`).

### Credits

- Pictures: [Noto Emoji](https://github.com/googlefonts/noto-emoji) by Google, Apache License 2.0.
- Font: [Andika](https://software.sil.org/andika/) by SIL International, SIL Open Font License 1.1.
- Voices: made with [Piper](https://github.com/OHF-Voice/piper1-gpl) from the voices `af_ZA-google-medium` and `en_GB-cori-medium` of [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices); see the model cards there for their licences.
