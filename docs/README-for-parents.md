# Leerland: a guide for parents

This guide is for a parent who is not technical. It says what the app does, how to look after it, and what still needs a person (you, a teacher, a speaker of the language) to check before it is perfect.

Leerland is a learning app for children from about 3 to 11, in **Afrikaans and English**. It has no adverts, no accounts and no tracking. Names, stars and progress stay on the tablet; nothing about the children is ever sent anywhere. Almost everything works without the internet.

## What is in the app (the numbers come from `npm run count`)

- **16 islands** on a map, one for each area of learning: Reading and Writing, Afrikaans, English, isiZulu, Mathematics, Natural Sciences, Life Sciences, Technology, Geography, History, Social Sciences, Life Skills, Creative Arts, Thinking, the Bible Island, and Play together. Next to the islands are **My Farm**, the sticker book and the daily challenge.
- **12 lesson courses** (body, space, earth, science, technology, South Africa, history, maths, English, Afrikaans, geography, life skills) with **798 short lessons** (3 300 pages) and about **17 500 questions**. Each lesson is a few pages with pictures, then questions about exactly what the lesson taught.
- **148 Bible stories** (Bible Island), **165 picture stories** to listen to or read, and **245 offline tasks** (things to do away from the screen: draw, measure, build, talk).
- Many games: writing letters and numbers with a finger or pen, word and number games, puzzles, memory, a maze, programming a robot, chess, and four games for two children on one tablet.

## Which age and grade is it for?

A parent chooses the grade of each child in the parents' area (behind the PIN), and can change it there at any time. The child cannot change it.

| Level | For children of | School grades it follows |
|---|---|---|
| 3–5 | 3 to 5 years | Pre-school and Grade R: sounds, letters, counting, shapes, listening to stories. Nothing needs to be read. |
| 6–8 | 6 to 8 years | Grades 1 to 3 (the national CAPS curriculum). |
| 9–11 | 9 to 12 years | Grades 4 to 7. |

The lessons say which part of the curriculum they cover; the report card (below) uses this.

## The three tiers of levels

Every game and every lesson course has a **map of levels**. There are three tiers: **Easy, Medium and Hard**, **Easy and Medium have 100 levels each, and Hard has 300**. Past level 100 Hard does not get any harder and pays the same points: it is more practice, so a child never runs out. Every level is only a tiny bit harder than the one before it (a quarter of a percent), so a child hardly notices the step. From level 50 of a tier, the next tier opens. Medium and Hard are always a little harder than the tier below at the same level number.

- After a round the child can tap **Next level** or **Next game** and stays on the island.
- A level gives one to three stars. Stars are only ever added, never taken away.
- A mistake is never marked with a red cross: the child gets a hint and a second try, then sees the answer, and the question comes back later.
- Every tenth level gives a sticker. Hard has a clock (a parent can switch it off).
- The first level of a lesson unit shows the lesson (there is a Skip button), the next levels ask more and more difficult questions about it.

## Zoo Manager

The zoo is the second reward, and it too is paid for by learning. Guests arrive by car, bakkie, minibus, tour coach and school bus and park outside the gate. A zoo of a higher level has room for more guests; more guests make more litter, so more cleaners are needed. Three people offer themselves for every job. Each one works hard, is quick or is skilled in a different measure, and is best with something (a vet for African animals, a cleaner for busy days). Every new level of a worker gives a point that the child spends on what must get better.

## My Farm

The farm is the reward. It cannot be played on its own: **everything on it is earned by learning.** Finished rounds bring stars and drops of water. Plants grow while the app is closed, animals need a pen, workers chop wood and mine stone, and the farm grows from a tent to a castle. Nothing wilts and nothing has to be done every day. Different games pay different kinds of points (plant, animal, building and decoration points), so the farm grows in many directions. Little signs float over whatever is ready or wants something (a ripe crop, an egg, a thirsty plant, a hungry animal); a tap on the sign does it. A new farm shows its first five steps in pictures. The barn, silo, storehouse, warehouse, well, wind pump and dam can be raised to level 5 as the farm itself grows.

## The parents' area

Tap **Parents** and enter your **PIN**. Here you can:

- **PIN.** You choose four digits the first time you start the app. **Write it down: it cannot be recovered.** If it is forgotten, the app has to be removed and installed again and everyone starts from the beginning. The PIN keeps children out of the parents' area; it is not bank security.
- **Children.** Add, change or remove children (name, animal, colour, language).
- **Test profile.** One tap makes a profile that you can play like a child, with free stars, materials and levels (the "test tools"), to see what a game or the farm is like. **Nothing a test profile does ever appears in a child's report or totals.**
- **Reports.** For every child: time played today and on the last seven days, rounds, stars, which subjects are going well and which need practice, and a **term report card** with a percentage and a curriculum code for each subject, the topics behind it, and how much of the school curriculum has been covered. It can be printed or copied as text. It is all worked out on the tablet.
- **Play-time limit.** None, or 15 to 120 minutes a day for each child. Two minutes before the end the child is warned; then a friendly "see you tomorrow" screen comes. With the PIN you can allow 15 or 30 minutes more, or no limit for today.
- **Offline tasks.** From the age of 6 the island of a subject offers a task to do away from the screen ("show it to your parent"). You mark it against a short rubric (a few simple points). Your mark goes into the report card next to the marks from the games.
- **Settings.** Voice, sound effects, music, the clock, language, and a notice when a newer version of the app is out.

## The voice

Everything the app says is spoken. The voice was made in advance by a computer speech engine (Piper) and is packed into the app as sound clips, so it works offline and does not depend on the tablet. It is a computer voice and sometimes makes a mistake; if you hear a wrong word or sound, note which one, because each clip can be corrected.

- The **letter sounds** ("b" as in "bed", not "bee") are the most important clips to get right. A computer voice cannot always say a single letter sound well, so you can record them yourself, in the app.
- **Your own voice.** Parents' area, **Sound and language**, **Record your own voice**. Tap a letter, a sound or a short word, tap Record and say it. The recording stops by itself, is played back, and is used in the whole app from then on, also without internet. Record only what sounds wrong. The recordings stay on that tablet until you save them.
- **Keeping your recordings.** On the same screen, **Save the recordings to a file** makes one file, `leerland-voice.zip`. Upload it to the folder `voice-recordings` of the project on GitHub (the screen has a button that leads there). A new version of the app is then built by itself, with your voice in it for every tablet. **The project on GitHub is public: anybody can listen to a recording that is uploaded there.** So let a grown-up make the recordings, not a child.
- The website (GitHub Pages) has the main voice in both languages (the games, menus and tutors). The voices of every lesson and every Bible story are about 1 GB together, too much for the website, so the **website leaves those out** (the app then simply does not speak them, and carries on). **The Android app has all the voice.** Use the app on the tablet; the website is a spare.

## How to update the app

1. On the tablet, open this link in Chrome: **https://github.com/Jens0606/Leerland/releases/latest/download/Leerland.apk**. It is the newest version on the "releases" page of the project: https://github.com/Jens0606/Leerland/releases
2. Tap **Open** when the download is finished.
3. Android asks whether Chrome may install apps: tap **Settings**, switch on **Allow from this source**, go back and tap **Install**. If Google Play Protect asks, tap **More details, then Install anyway**.

The parents' area also tells you at the top when a newer version exists: tap **Get the update**.

**Never uninstall the app to update it.** Uninstalling removes the children's stars and progress. Installing over the old version keeps everything. The file is big (about 1 GB, because of the voice): use Wi-Fi.

## What still needs a person

These things cannot be finished by the computer. Roughly in order of importance.

1. **Proofread the Afrikaans and the isiZulu.** The texts were written by a computer and need a first-language speaker to read them: spelling, natural wording, and (for isiZulu) correct grammar and tone. Wrong text in a children's app is worse than no text.
2. **A teacher should check the lessons.** Facts, how hard each lesson is for its age, and whether the curriculum codes (CAPS grade, term and topic) are right. Especially South African history and geography, the maths questions and the offline-task rubrics.
3. **Record the letters.** The voice recordings of the letter sounds (and the first words of the reading games) can be made by a person: see "Your own voice" above. Start with the letters that sound wrong.
4. **Check the voice**: listen to a sample of the clips in both languages (numbers, names of places, Afrikaans words with English names) and report wrong ones.
5. **The GitHub Pages setting.** In the project on GitHub: **Settings, Pages, Source: "GitHub Actions"**. Without it the website is not published. The website size limit is about 1 GB: that is why the website build leaves out the lesson and Bible voice (`LEERLAND_WEB_LITE` in `.github/workflows/deploy.yml`).
6. **Try it with a real child** on the real tablet, with the stand-in voice replaced by the real voice, and write down where the child gets stuck or bored.

## Where things are (for the person who helps)

- `README.md`: the whole app, with the technical part.
- `docs/coverage/`: the school curriculum outlines the lessons were written against.
- `npm run count`: prints the numbers used above (islands, lessons, questions).
