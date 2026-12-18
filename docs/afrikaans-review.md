# Afrikaans (and a little English) review list for a native speaker

Written during the text-quality pass. Everything below was **left unchanged on purpose**: it is either spoken (a change makes a new voice clip), or a matter of taste/usage that a native speaker should decide, or I am not sure. Tick `[x]` when decided; "Suggestion" is what I would do.

How to read: **File : key** is where to change it. "Spoken" = the string has a voice clip, so a change needs the voice to be generated again (cheap, but not free).

Already fixed in this pass (no action): one kind of apostrophe in the parents' text (`’n`), `sticker` -> `plakker`, `toep` -> `app`, hyphenated compounds in the parents' text (`Diere-punte` -> `Dierepunte`, `Gaste-gemak` -> `Gastegemak`, `pion-skuif` -> `pionskuif` ...), `enige iets` -> `enigiets`, `dierentuin` -> `dieretuin`, `Beste geluk` -> `Hoogste geluk`, `Sê nie` -> `Ek sê liewer nie`, `'n Pret plek` -> `'n Prettige plek`, the word order of the PIN text (`en almal begin van voor af`).

## 1. Compounds written with a hyphen (spoken, so not changed)

The Afrikaans rule is one word (`dieretuinbestuurder`). A hyphen stays only for names, abbreviations and clashes. These are spoken labels:

- [ ] `src/zoo/text.ts : zooTitle` — "Dieretuin-bestuurder" -> "Dieretuinbestuurder" (a test, `tests/zoo-fa.test.ts`, pins the old text; update both)
- [ ] `zooShowTitle` "Diere-skou" -> "Dieretoneel" or "Dieresku" (suggest **Dieretoneel**: "skou" alone is ambiguous)
- [ ] `zooShowCast`, `zooAboutArena` "Skou-diere" -> "Skoudiere"
- [ ] `zooRecShowGuests` "Skou-kykers" -> "Skoukykers"
- [ ] `zooRecGuided` "Gids-vertellings" -> "Gidsvertellings"
- [ ] `zooShowTap` "skou-arena" -> "skouarena"
- [ ] `zooAboutToy` "klim-goed" -> "klimgoed"
- [ ] `mkNoFood` "kos-kraampie" -> "koskraampie"
- [ ] `gameZooQuiz` "Dieretuin-vrae" -> "Dieretuinvrae"; `tpPage` "Dieretuin-trofeë" -> "Dieretuintrofeë"
- [ ] `zooBookStickerWon` "bladsy-plakker" -> "bladsyplakker"
- [ ] `mkBonusDay` / `fbEvBonus` "Leer-Bonusdag" -> "Leerbonusdag"
- [ ] `grTitleFruit/Pets/Wild` "Gunsteling-vrugte / -troeteldiere / -wildediere" -> one word
- [ ] `gamePenPattern` "Pen-patrone" -> "Penpatrone"
- [ ] `islandBible` "Bybel-eiland" -> "Bybeleiland" (it is the island's name, so the hyphen may stay)
- [ ] `chessBot8` "Grootmeester-uil" -> "Grootmeesteruil"
- [ ] "Nag-dieretuin" (about 10 places, kept): a proper name, the hyphen is acceptable; "Nagdieretuin" is the strict form. Decide once.

## 2. Words for the same thing

- [ ] **hok / kamp / kampie** for an animal enclosure. Zoo: "hok" (tab "Hokke"), but `src/zoo/text-fa.ts : zooBookNotYet` says "Nog nie in 'n kamp nie". Farm: "kampie" (`farmPen`, `farmNeedPen`), "Die hele kamp" (`farmWholePen`). Suggest: zoo = hok, farm = kamp (a farm *camp* is a real word for a fenced field) and make `zooBookNotYet` say "hok".
- [ ] English for the same: zoo says "enclosure" and the tab "Exhibits" but `mkNoPath` says "pen" ("Lay a path next to the pen"). Suggest "enclosure" in all zoo text; "pen" stays for the farm.
- [ ] **dollars**: the zoo money is "dollars" (a product decision?), the money game and prices use Rand. Is that intended for South African children?
- [ ] **Stickerboek / plakkerboek**: the book is now "My Plakkerboek" everywhere. One English-leaning word is still used in `tests/browser/*.cjs` comments only.
- [ ] **Vlak** is used for game levels, farm levels, wall levels and building levels, **Graad** for school grades. Fine. But `farmLevel` shows "Vlak" while the farm text elsewhere says "plaaspunte" (xp). OK as is, just noting.
- [ ] "Plaaspunte (xp)" in the test profile shows an English abbreviation; "(ervaring)" would be Afrikaans.

## 3. Phrases that sound translated or unnatural

- [ ] `sa-4.ts` (the greeting card in "South African languages"): "wys jy jy sien hom raak" -> "wys jy dat jy hom raaksien". Spoken.
- [ ] `i18n.ts : updateText` tells the parent to tap "Update" (the Android button). On an Afrikaans phone the button says "Dateer op". Suggest: "tik die knoppie om op te dateer".
- [ ] `i18n.ts : micNoPack` "In Instellings, Taal en invoer, ..." — check the words against an Afrikaans Android ("Taal en invoer" is right for most versions).
- [ ] `zooStHow` "Sterre maak nuwe diere en dinge oop." ("oopmaak" for "unlock") — fine, but "ontsluit" may be clearer for a parent. Child-facing: keep.
- [ ] `fbEvBonus`/`mkBonusDay` "Leer-Bonusdag" ("Learning Bonus Day"): maybe "Leerbonusdag".
- [ ] `genderOther` is now "Ek sê liewer nie" — check it reads right next to "Seun" / "Meisie".

## 4. The three apostrophes of 'n (not changed: needs a clip regeneration)

The spoken text uses `'n` (straight, 12 000 places), `’n` (curly, 2 000 places) and the one-letter `ŉ` (2 000 places, in the Grade 2-7 lessons). They look different, are different voice-clip keys for the same sentence, and `ŉ` may not exist in the Andika font at every weight (it then shows in a fallback font). Suggest one form (`’n`) after the next full voice generation; the parents' text already has one form (guarded by `tests/text-quality.test.ts`).

## 5. Shared answers in the English mode

- [ ] `src/content/deep/maths-23.ts` (Grade 2 litre sums): the answer options "2 liter", "1 liter", "3 liter", "5 liter", "20 liter", "4 liter" are one text for both languages, so English mode shows "liter" instead of "litre". Fix: make them Afrikaans/English pairs (needs a small change in the question builder) or write "2 l".

## 6. Not reviewed

- isiZulu texts were not read (no reviewer's list for it; please add a Zulu speaker).
- The Bible passages and the school lessons (about 59 000 Afrikaans lines) were checked only by program: a word-frequency scan for one-off words close to a common word (about 1 000 hits, nearly all deliberate wrong spellings inside spelling questions), English left in Afrikaans text (only deliberate English-lesson examples remain), double words, double spaces, Dutch spellings (`ij`, `dierentuin`). One real error was found and fixed. A native read of a sample of the lessons is still worth doing.
