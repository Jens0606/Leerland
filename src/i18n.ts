// Every piece of text in the app, in Afrikaans and English.
//
// SAY holds what children see and hear: each entry is also a voice clip (see
// scripts/make-voice.py). UI holds text for grown-ups (the parents' area),
// which is shown but never spoken.

export type Lang = 'af' | 'en';
export const LANGS: Lang[] = ['af', 'en'];
export const LANG_NAME: Record<Lang, string> = { af: 'Afrikaans', en: 'English' };

type Pair = { af: string; en: string };
type Many = { af: string[]; en: string[] };

export const SAY = {
  whoPlays: { af: 'Wie speel vandag?', en: 'Who is playing today?' },
  chooseLevel: { af: 'Kies jou vlak.', en: 'Choose your level.' },
  age35: { af: 'Drie tot vyf jaar', en: 'Three to five years' },
  age68: { af: 'Ses tot agt jaar', en: 'Six to eight years' },
  age911: { af: 'Nege tot elf jaar', en: 'Nine to eleven years' },
  gentle: { af: 'Rustig', en: 'Gentle' },
  normal: { af: 'Net reg', en: 'Just right' },
  hard: { af: 'Uitdaging', en: 'Challenge' },
  play: { af: 'Speel!', en: 'Play!' },
  chooseIsland: { af: "Kies 'n eiland.", en: 'Choose an island.' },
  chooseGame: { af: "Kies 'n speletjie.", en: 'Choose a game.' },
  islandLetters: { af: 'Letter-eiland', en: 'Letter Island' },
  islandNumbers: { af: 'Syfer-eiland', en: 'Number Island' },
  islandThinking: { af: 'Dink-eiland', en: 'Thinking Island' },
  islandSoon: { af: 'Hierdie eiland word nog gebou.', en: 'This island is still being built.' },
  gameLetters: { af: 'Skryf letters', en: 'Write letters' },
  gameDigits: { af: 'Skryf syfers', en: 'Write numbers' },
  gameCount: { af: 'Tel saam', en: 'Count with me' },
  gameSums: { af: 'Somme', en: 'Sums' },
  gamePatterns: { af: 'Patrone', en: 'Patterns' },
  gameSounds: { af: 'Hoor die klank', en: 'Hear the sound' },
  gameFirst: { af: 'Eerste letter', en: 'First letter' },
  gameBuild: { af: 'Bou die woord', en: 'Build the word' },
  gameWrite: { af: 'Skryf die woord', en: 'Write the word' },
  gameCompare: { af: 'Meer of minder', en: 'More or less' },
  gamePlus: { af: 'Plus en minus', en: 'Plus and minus' },
  gameTables: { af: 'Maaltafels', en: 'Times tables' },
  gameFractions: { af: 'Breuke', en: 'Fractions' },
  gameClock: { af: 'Hoe laat is dit?', en: 'What time is it?' },
  gameMoney: { af: 'Geld', en: 'Money' },
  gameStories: { af: 'Woordsomme', en: 'Word sums' },
  gamePuzzles: { af: 'Getalraaisels', en: 'Number puzzles' },
  whichMore: { af: 'Watter kant het meer?', en: 'Which side has more?' },
  whichFewer: { af: 'Watter kant het minder?', en: 'Which side has fewer?' },
  whichBiggest: { af: 'Watter getal is die grootste?', en: 'Which number is the biggest?' },
  whichSmallest: { af: 'Watter getal is die kleinste?', en: 'Which number is the smallest?' },
  whichSign: { af: 'Watter teken pas hier?', en: 'Which sign fits here?' },
  isMoreThan: { af: 'is meer as', en: 'is more than' },
  isLessThan: { af: 'is minder as', en: 'is less than' },
  isEqualTo: { af: 'is gelyk aan', en: 'is equal to' },
  howManyTogether: { af: 'Hoeveel is dit saam?', en: 'How many is that altogether?' },
  howManyLeft: { af: 'Hoeveel bly oor?', en: 'How many are left?' },
  chooseTable: { af: "Kies 'n maaltafel.", en: 'Choose a times table.' },
  tableMix: { af: 'Deurmekaar', en: 'All mixed' },
  whichMissing: { af: 'Watter getal ontbreek?', en: 'Which number is missing?' },
  whichFraction: { af: 'Watter breuk is ingekleur?', en: 'Which fraction is coloured in?' },
  whichShows: { af: 'Watter prentjie wys', en: 'Which picture shows' },
  whichShowsFraction: { af: 'Watter prentjie wys hierdie breuk?', en: 'Which picture shows this fraction?' },
  howMuchIs: { af: 'Hoeveel is', en: 'How much is' },
  of: { af: 'van', en: 'of' },
  fractionBiggest: { af: 'Watter breuk is die grootste?', en: 'Which fraction is the biggest?' },
  fractionSmallest: { af: 'Watter breuk is die kleinste?', en: 'Which fraction is the smallest?' },
  fractionSame: { af: 'Watter breuk is net so groot?', en: 'Which fraction is just as big?' },
  whichClock: { af: 'Watter horlosie wys', en: 'Which clock shows' },
  whichClockTime: { af: 'Watter horlosie wys hierdie tyd?', en: 'Which clock shows this time?' },
  timeIn: { af: 'Hoe laat is dit oor', en: 'What time will it be in' },
  minutes: { af: 'minute', en: 'minutes' },
  minutesBetween: { af: 'Hoeveel minute gaan verby?', en: 'How many minutes go by?' },
  howMuchMoney: { af: 'Hoeveel geld is dit?', en: 'How much money is this?' },
  itCosts: { af: 'Dit kos', en: 'It costs' },
  rand: { af: 'rand', en: 'rand' },
  cents: { af: 'sent', en: 'cents' },
  payRight: { af: 'Betaal presies die regte bedrag.', en: 'Pay exactly the right amount.' },
  youPayWith: { af: 'Jy betaal met', en: 'You pay with' },
  howMuchChange: { af: 'Hoeveel kleingeld kry jy?', en: 'How much change do you get?' },
  costTogether: { af: 'Hoeveel kos dit saam?', en: 'How much do they cost together?' },
  whichTwoMake: { af: 'Watter twee maak saam', en: 'Which two together make' },
  whichTwoTimes: { af: 'Watter twee maal mekaar gee', en: 'Which two multiplied give' },
  pyramidRule: { af: 'Elke blok is die som van die twee onder hom.', en: 'Each brick is the sum of the two below it.' },
  machineRule: { af: 'Wat doen die masjien? Watter getal kom uit?', en: 'What does the machine do? Which number comes out?' },
  squareRule: { af: 'Elke ry, elke kolom en elke skuinslyn tel op tot dieselfde getal.', en: 'Every row, every column and every diagonal adds up to the same number.' },
  whichStartsSound: { af: 'Watter prentjie begin met die klank', en: 'Which picture starts with the sound' },
  whichStartsLetter: { af: 'Watter prentjie begin met hierdie letter?', en: 'Which picture starts with this letter?' },
  firstLetterOf: { af: 'Wat is die eerste letter van', en: 'What is the first letter of' },
  lastLetterOf: { af: 'Wat is die laaste letter van', en: 'What is the last letter of' },
  startsWith: { af: 'begin met', en: 'starts with' },
  endsWith: { af: 'eindig met', en: 'ends with' },
  chooseLetter: { af: "Kies 'n letter.", en: 'Choose a letter.' },
  chooseDigit: { af: "Kies 'n syfer.", en: 'Choose a number.' },
  traceLetter: { af: 'Trek die letter na.', en: 'Trace the letter.' },
  traceDigit: { af: 'Trek die syfer na.', en: 'Trace the number.' },
  startAtDot: { af: 'Begin by die groen kol.', en: 'Start at the green dot.' },
  writeLetter: { af: 'Skryf die letter self.', en: 'Write the letter yourself.' },
  writeDigit: { af: 'Skryf die syfer self.', en: 'Write the number yourself.' },
  watchFirst: { af: 'Kyk eers hoe dit gemaak word.', en: 'First watch how it is made.' },
  howMany: { af: 'Hoeveel is daar?', en: 'How many are there?' },
  whatNext: { af: 'Wat kom volgende?', en: 'What comes next?' },
  whatAnswer: { af: 'Wat is die antwoord?', en: 'What is the answer?' },
  theAnswerIs: { af: 'Die antwoord is', en: 'The answer is' },
  itIs: { af: 'Dit is', en: 'It is' },
  youDidIt: { af: 'Jy het dit gedoen!', en: 'You did it!' },
  stars1: { af: 'Een ster!', en: 'One star!' },
  stars2: { af: 'Twee sterre!', en: 'Two stars!' },
  stars3: { af: 'Drie sterre!', en: 'Three stars!' },
  newBest: { af: 'Nuwe rekord!', en: 'New record!' },
  timeUp: { af: 'Die tyd is om.', en: 'Time is up.' },
  again: { af: 'Weer', en: 'Again' },
  next: { af: 'Volgende', en: 'Next' },
  back: { af: 'Terug', en: 'Back' },
  done: { af: 'Klaar', en: 'Done' },
  plus: { af: 'plus', en: 'plus' },
  minus: { af: 'minus', en: 'minus' },
  times: { af: 'maal', en: 'times' },
  dividedBy: { af: 'gedeel deur', en: 'divided by' },
} satisfies Record<string, Pair>;

export type SayKey = keyof typeof SAY;

/** Phrases with several wordings; one is picked at random each time. */
export const SAY_MANY = {
  praise: {
    af: ['Mooi so!', 'Baie goed!', 'Uitstekend!', "Jy's 'n ster!", 'Wonderlik!', 'Knap gedaan!'],
    en: ['Well done!', 'Very good!', 'Excellent!', "You're a star!", 'Wonderful!', 'Great job!'],
  },
  tryAgain: {
    af: ['Amper! Probeer weer.', "Probeer nog 'n keer.", 'Kyk mooi en probeer weer.'],
    en: ['Almost! Try again.', 'Have another go.', 'Look closely and try again.'],
  },
} satisfies Record<string, Many>;

export type SayManyKey = keyof typeof SAY_MANY;

/** The animals a child can choose as their picture. `id` is a word id. */
export const AVATARS = ['lion', 'elephant', 'giraffe', 'zebra', 'rhino', 'hippo', 'leopard', 'monkey', 'penguin', 'flamingo', 'owl', 'tortoise'] as const;
export type Avatar = (typeof AVATARS)[number];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Hallo, Leeu!" – said when a child taps their animal. */
export function helloText(lang: Lang, animalName: string): string {
  return lang === 'af' ? `Hallo, ${cap(animalName)}!` : `Hello, ${cap(animalName)}!`;
}

// ----- Text for grown-ups (shown, never spoken) -----

export const UI = {
  welcomeTitle: { af: 'Welkom by Leerland', en: 'Welcome to Leerland' },
  welcomeText: {
    af: "Hierdie eerste stappe is vir 'n ouer. Kies eers die taal.",
    en: 'These first steps are for a parent. First choose the language.',
  },
  privacyNote: {
    af: 'Geen advertensies, geen rekeninge. Alles bly op hierdie toestel.',
    en: 'No adverts, no accounts. Everything stays on this device.',
  },
  continue: { af: 'Gaan voort', en: 'Continue' },
  pinSetTitle: { af: 'Kies jou ouer-PIN', en: 'Choose your parent PIN' },
  pinSetText: {
    af: "Vier syfers wat net jy ken. Dit sluit die ouerhoekie. Skryf dit iewers neer: as jy dit vergeet, moet die app weer geïnstalleer word en begin almal van voor af.",
    en: 'Four digits only you know. It locks the parents’ area. Write it down somewhere: if you forget it, the app has to be installed again and everyone starts from the beginning.',
  },
  pinRepeat: { af: 'Tik die PIN weer in', en: 'Enter the PIN again' },
  pinMismatch: { af: 'Die twee PINs verskil. Probeer weer.', en: 'The two PINs differ. Try again.' },
  pinEnter: { af: 'Ouer-PIN', en: 'Parent PIN' },
  pinWrong: { af: 'Verkeerde PIN.', en: 'Wrong PIN.' },
  pinWait: { af: 'Te veel pogings. Wag {n} sekondes.', en: 'Too many tries. Wait {n} seconds.' },
  cancel: { af: 'Kanselleer', en: 'Cancel' },
  parents: { af: 'Ouers', en: 'Parents' },
  parentsArea: { af: 'Ouerhoekie', en: 'Parents’ area' },
  profiles: { af: 'Kinders', en: 'Children' },
  addChild: { af: 'Voeg kind by', en: 'Add a child' },
  newChild: { af: 'Nuwe kind', en: 'New child' },
  editChild: { af: 'Verander', en: 'Edit' },
  firstName: { af: 'Voornaam', en: 'First name' },
  firstNameHint: {
    af: 'Die naam bly net op hierdie toestel.',
    en: 'The name stays on this device only.',
  },
  chooseAnimal: { af: "Kies 'n dier", en: 'Choose an animal' },
  chooseColour: { af: "Kies 'n kleur", en: 'Choose a colour' },
  save: { af: 'Stoor', en: 'Save' },
  remove: { af: 'Verwyder', en: 'Remove' },
  removeAsk: {
    af: 'Verwyder {name} en al die sterre en vordering? Dit kan nie teruggekry word nie.',
    en: 'Remove {name} and all stars and progress? This cannot be undone.',
  },
  removeYes: { af: 'Ja, verwyder', en: 'Yes, remove' },
  noChildren: { af: 'Daar is nog geen kinders nie.', en: 'There are no children yet.' },
  sound: { af: 'Klank', en: 'Sound' },
  soundVoice: { af: 'Stem', en: 'Voice' },
  soundEffects: { af: 'Klankeffekte', en: 'Sound effects' },
  language: { af: 'Taal', en: 'Language' },
  languageHint: {
    af: 'Vir al die kinders. Elke kind kan dit self weer verander met die AF/EN-knoppie; die app onthou dit per kind.',
    en: 'For all children. Each child can change it again with the AF/EN button; the app remembers it for each child.',
  },
  timers: { af: 'Horlosie by “Uitdaging”', en: 'Clock on “Challenge”' },
  timersHint: {
    af: 'Speletjies teen die horlosie, met ’n telling om te klop. Nooit by drie tot vyf jaar nie.',
    en: 'Games against the clock, with a score to beat. Never for three to five years.',
  },
  changePin: { af: 'Verander PIN', en: 'Change PIN' },
  pinChanged: { af: 'Die PIN is verander.', en: 'The PIN has been changed.' },
  about: { af: 'Oor Leerland', en: 'About Leerland' },
  version: { af: 'Weergawe', en: 'Version' },
  appKind: { af: 'Android-app', en: 'Android app' },
  webKind: { af: 'webwerf', en: 'website' },
  aboutPrivacy: {
    af: 'Leerland het geen advertensies, geen rekeninge en hou niks dop nie. Name, sterre en vordering word net op hierdie toestel gestoor. Die app vra net twee keer per dag vir GitHub of daar ’n nuwer weergawe is; niks oor jou kinders word gestuur nie.',
    en: 'Leerland has no adverts, no accounts and no tracking. Names, stars and progress are stored on this device only. The app only asks GitHub about twice a day whether a newer version exists; nothing about your children is sent.',
  },
  credits: {
    af: 'Prente: Noto Emoji (Google, Apache 2.0). Lettertipe: Andika (SIL, OFL). Stemme: Piper.',
    en: 'Pictures: Noto Emoji (Google, Apache 2.0). Font: Andika (SIL, OFL). Voices: Piper.',
  },
  updateTitle: { af: 'ʼn Nuwer weergawe is gereed ({v}).', en: 'A newer version is ready ({v}).' },
  updateText: {
    af: 'Jy het {v}. Tik “Kry die opdatering”, maak die afgelaaide lêer oop en tik “Update”. Alle kinders, sterre en vordering bly.',
    en: 'You have {v}. Tap “Get the update”, open the downloaded file and tap “Update”. All children, stars and progress are kept.',
  },
  updateGet: { af: 'Kry die opdatering', en: 'Get the update' },
  updateNone: { af: 'Jy het die nuutste weergawe.', en: 'You have the newest version.' },
  getApp: { af: 'Kry die Android-app', en: 'Get the Android app' },
  starsTotal: { af: 'sterre', en: 'stars' },
  close: { af: 'Maak toe', en: 'Close' },
  best: { af: 'Beste', en: 'Best' },
  score: { af: 'Telling', en: 'Score' },
} satisfies Record<string, Pair>;

export type UiKey = keyof typeof UI;

// ----- The current language -----

let current: Lang = 'af';
const listeners = new Set<(lang: Lang) => void>();

export function lang(): Lang {
  return current;
}

export function setLang(l: Lang): void {
  if (l === current) return;
  current = l;
  if (typeof document !== 'undefined') document.documentElement.lang = l;
  for (const fn of listeners) fn(l);
}

export function onLangChange(fn: (lang: Lang) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Child-facing text in the current language. */
export function t(key: SayKey, l: Lang = current): string {
  return SAY[key][l];
}

/** Grown-up text in the current language, with {placeholders} filled in. */
export function ui(key: UiKey, vars?: Record<string, string | number>, l: Lang = current): string {
  let s: string = UI[key][l];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
