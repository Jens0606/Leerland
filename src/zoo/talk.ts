// What the guests say: short sentences in speech bubbles ("I love the lions!", "Where is the toilet?"), in both
// languages, chosen by how the guest feels and what is going on, not too often. A sentence with an animal in it
// is a template: the words before and after the name are their own voice clips and the name of the animal is
// played from the animal's own clip, so no clip is needed for every kind of animal. Pure (the caller gives the
// random numbers); the screen draws the bubble and reads the sentence aloud when the guest's card is opened.
import type { Lang } from '../i18n';
import { speciesOf } from './data';
import type { HolidayId } from './events';
import { topNeed } from './mood';
import type { Need, Zoo, ZooVisitor } from './types';

export type Topic =
  | 'love' | 'baby' | 'sadanimal' | 'general' | 'hungry' | 'thirsty' | 'toilet' | 'tired' | 'lost' | 'crowded' | 'litter' | 'queue' | 'pricey' | 'broke' | 'bored'
  | 'show' | 'ride' | 'icecream' | 'burger' | 'night' | 'christmas' | 'easter' | 'heritage' | 'newyear' | 'trip' | 'tour' | 'photo' | 'guard' | 'mascot' | 'bye' | 'byebad';

export interface Sentence {
  id: string;
  topic: Topic;
  /** the words before and after the animal's name (the whole sentence in `pre` when it has no animal) */
  af: [string, string];
  en: [string, string];
  /** has a place for the name of an animal */
  named: boolean;
}

const split = (s: string): [string, string] => {
  const i = s.indexOf('{a}');
  return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)];
};
const SENTENCES: Sentence[] = [];
/** `{a}` is where the name of an animal goes. */
function S(id: string, topic: Topic, en: string, af: string): void {
  SENTENCES.push({ id, topic, en: split(en), af: split(af), named: en.includes('{a}') });
}

// the animals
S('love1', 'love', 'I love the {a}!', 'Ek is mal oor die {a}!');
S('love2', 'love', 'The {a} is so cute!', 'Die {a} is so oulik!');
S('love3', 'love', 'Look at the {a}!', 'Kyk na die {a}!');
S('love4', 'love', 'I want to see the {a} again!', 'Ek wil die {a} weer sien!');
S('love5', 'love', 'The {a} is my favourite!', 'Die {a} is my gunsteling!');
S('love6', 'love', 'Wow, look at the {a}!', 'Wow, kyk na die {a}!');
S('love7', 'love', 'The {a} looks so happy!', 'Die {a} lyk so gelukkig!');
S('love8', 'love', 'I want a photo of the {a}!', 'Ek wil ’n foto van die {a} neem!');
S('baby1', 'baby', 'Look, a baby {a}!', 'Kyk, ’n baba {a}!');
S('baby2', 'baby', 'Aww, the baby {a} is so sweet!', 'Ag, die baba {a} is so soet!');
S('sadan1', 'sadanimal', 'The {a} looks sad.', 'Die {a} lyk hartseer.');
S('sadan2', 'sadanimal', 'Please look after the {a}.', 'Pas asseblief die {a} mooi op.');
// feeling good
S('gen1', 'general', 'What a lovely zoo!', 'Wat ’n lieflike dieretuin!');
S('gen2', 'general', 'I love this zoo!', 'Ek is mal oor hierdie dieretuin!');
S('gen3', 'general', 'This is the best day ever!', 'Dit is die beste dag ooit!');
S('gen4', 'general', 'The animals are so beautiful!', 'Die diere is so mooi!');
S('gen5', 'general', 'I am learning so much!', 'Ek leer so baie!');
S('gen6', 'general', 'Everything is so clean!', 'Alles is so skoon!');
S('gen7', 'general', 'It is so nice here.', 'Dit is so lekker hier.');
S('gen8', 'general', 'What a happy place!', 'Wat ’n gelukkige plek!');
S('gen9', 'general', 'I cannot wait to see the next animal!', 'Ek kan nie wag om die volgende dier te sien nie!');
S('bye1', 'bye', 'Thank you for a lovely day!', 'Dankie vir ’n lieflike dag!');
S('bye2', 'bye', 'I will come back soon!', 'Ek sal gou weer kom!');
S('bye3', 'bye', 'Goodbye, animals!', 'Totsiens, diere!');
S('byebad1', 'byebad', 'I want to go home.', 'Ek wil huis toe gaan.');
S('byebad2', 'byebad', 'I hope it is better next time.', 'Ek hoop dit is volgende keer beter.');
// needs
S('hun1', 'hungry', 'I am hungry.', 'Ek is honger.');
S('hun2', 'hungry', 'My tummy is rumbling!', 'My maag rommel!');
S('thi1', 'thirsty', 'I am so thirsty.', 'Ek is so dors.');
S('thi2', 'thirsty', 'I need a cold drink.', 'Ek het ’n koue drankie nodig.');
S('toi1', 'toilet', 'Where is the toilet?', 'Waar is die toilet?');
S('toi2', 'toilet', 'I need the toilet!', 'Ek moet toilet toe gaan!');
S('tir1', 'tired', 'My feet are tired.', 'My voete is moeg.');
S('tir2', 'tired', 'Is there a bench?', 'Is daar ’n bankie?');
S('los1', 'lost', 'I think I am lost.', 'Ek dink ek is verdwaal.');
S('los2', 'lost', 'Where is the way out?', 'Waar is die uitgang?');
S('cro1', 'crowded', 'It is very busy here.', 'Dit is baie besig hier.');
S('lit1', 'litter', 'There is so much litter.', 'Daar is baie rommel.');
S('que1', 'queue', 'The line is so long!', 'Die tou is so lank!');
S('pri1', 'pricey', 'The ticket was very dear.', 'Die kaartjie was baie duur.');
S('bro1', 'broke', 'I have no money left.', 'Ek het geen geld oor nie.');
S('bor1', 'bored', 'I am bored.', 'Ek is verveeld.');
// things to do
S('sho1', 'show', 'Look, a show!', 'Kyk, ’n vertoning!');
S('sho2', 'show', 'The show is so much fun!', 'Die vertoning is so lekker!');
S('ric1', 'ride', 'Wheee! This is fun!', 'Wiee! Dit is lekker!');
S('ice1', 'icecream', 'I love ice cream!', 'Ek is mal oor roomys!');
S('bur1', 'burger', 'That burger is yummy!', 'Daardie burger is heerlik!');
// night
S('nig1', 'night', 'It is so pretty at night!', 'Dis so mooi in die nag!');
S('nig2', 'night', 'The lamps are lovely!', 'Die lampe is pragtig!');
S('nig3', 'night', 'Shh, the day animals are sleeping.', 'Sjuut, die dagdiere slaap.');
S('nig4', 'night', 'The night animals are awake!', 'Die nagdiere is wakker!');
// holidays
S('xma1', 'christmas', 'Merry Christmas!', 'Geseënde Kersfees!');
S('xma2', 'christmas', 'I love the Christmas lights!', 'Ek is mal oor die Kersliggies!');
S('eas1', 'easter', 'Happy Easter!', 'Geseënde Paasfees!');
S('eas2', 'easter', 'Let us find the Easter eggs!', 'Kom ons soek die paaseiers!');
S('her1', 'heritage', 'Happy Heritage Day!', 'Gelukkige Erfenisdag!');
S('her2', 'heritage', 'The braai smells so good!', 'Die braai ruik so lekker!');
S('new1', 'newyear', 'Happy New Year!', 'Gelukkige nuwe jaar!');
S('new2', 'newyear', 'This year I want to see every animal!', 'Vanjaar wil ek elke dier sien!');
// school trip
S('tri1', 'trip', 'We are on a school trip!', 'Ons is op ’n skooluitstappie!');
S('tri2', 'trip', 'This is the best school trip!', 'Dit is die beste skooluitstappie!');
S('tri3', 'trip', 'Stay together, class!', 'Bly saam, klas!');
// the staff
S('tou1', 'tour', 'The guide told me a fun fact!', 'Die gids het my ’n snaakse feit vertel!');
S('tou2', 'tour', 'I did not know that!', 'Ek het dit nie geweet nie!');
S('pho1', 'photo', 'Smile for the photo!', 'Glimlag vir die foto!');
S('pho2', 'photo', 'What a lovely photo!', 'Wat ’n pragtige foto!');
S('gua1', 'guard', 'I feel safe here.', 'Ek voel veilig hier.');
S('gua2', 'guard', 'The guard is so kind!', 'Die wag is so vriendelik!');
S('mas1', 'mascot', 'The mascot is so funny!', 'Die maskot is so snaaks!');
S('mas2', 'mascot', 'Can I hug the mascot?', 'Kan ek die maskot druk?');

export const ALL_SENTENCES: readonly Sentence[] = SENTENCES;
const BY_ID = new Map(SENTENCES.map((s) => [s.id, s]));
export const sentenceById = (id: string): Sentence | undefined => BY_ID.get(id);

// ----- text and voice -----

const PROPER_EN = new Set(['African', 'Asian', 'Indian', 'Arctic', 'Antarctic', 'Bengal', 'Siberian', 'Australian', 'European', 'American', 'Chinese', 'Japanese', 'Cape', 'Nile', 'Bornean', 'Sumatran', 'Eurasian', 'Himalayan', 'Atlantic', 'Galapagos', 'Texas', 'Tasmanian', 'Komodo', 'Przewalski', 'Malayan', 'Iberian', 'Mediterranean', 'Southern', 'Northern', 'Western', 'Eastern', 'Alpine', 'Amur']);
const PROPER_AF = new Set(['Afrikaanse', 'Asiatiese', 'Indiese', 'Arktiese', 'Antarktiese', 'Bengaalse', 'Siberiese', 'Australiese', 'Europese', 'Amerikaanse', 'Chinese', 'Japannese', 'Kaapse', 'Nyl', 'Sumatraanse', 'Himalaja', 'Atlantiese', 'Galapagos', 'Tasmaanse', 'Komodo', 'Iberiese']);

/** The name of an animal as it reads in the middle of a sentence ("the lion", not "the Lion"; "African lion" stays as it is). */
export function nameInSentence(name: string, lang: Lang): string {
  const first = name.split(/[\s-]/)[0];
  if (/[A-Z]/.test(name.slice(1)) || (lang === 'en' ? PROPER_EN : PROPER_AF).has(first)) return name;
  return name.charAt(0).toLowerCase() + name.slice(1);
}

const nameOf = (sp: string | undefined, lang: Lang): string => {
  const s = sp ? speciesOf(sp) : undefined;
  return s ? s[lang] : '';
};

/** The sentence as it is written in the bubble. */
export function sentenceText(s: Sentence, sp: string | undefined, lang: Lang): string {
  const [pre, post] = s[lang];
  if (!s.named) return pre;
  const n = nameOf(sp, lang);
  return `${pre}${n ? nameInSentence(n, lang) : lang === 'en' ? 'animal' : 'dier'}${post}`.replace(/\s+/g, ' ').trim();
}

/** The voice clips of a sentence, in the order they are played: the words before, the name of the animal, the words after. */
export function sentenceClips(s: Sentence, sp: string | undefined, lang: Lang): string[] {
  const [pre, post] = s[lang];
  if (!s.named) return [pre.trim()];
  const n = nameOf(sp, lang);
  return [pre.trim(), n, post.trim()].filter((x) => /[\p{L}\p{N}]/u.test(x));
}

/** Every clip that the sentences need (the names of animals are clips already). */
export function allSentenceClips(lang: Lang): string[] {
  const out = new Set<string>();
  for (const s of SENTENCES) for (const p of s[lang]) if (/[\p{L}\p{N}]/u.test(p)) out.add(p.trim());
  return [...out];
}

// ----- choosing -----

/** What is going on around the guests (the caller knows). */
export interface TalkCtx {
  rnd: () => number;
  holiday: HolidayId | null;
  night: boolean;
  trip: (v: ZooVisitor) => boolean;
  /** a guard, a mascot, a guide or a photographer is close to the guest */
  near: (v: ZooVisitor, what: 'guard' | 'mascot') => boolean;
  /** the kind of animal the guest is looking at, or one they like (to name in a sentence) */
  species: (v: ZooVisitor) => { sp: string; baby: boolean; sad: boolean } | undefined;
}

const NEED_TOPIC: Record<Need, Topic> = {
  toilet: 'toilet', thirst: 'thirsty', hunger: 'hungry', tired: 'tired', queue: 'queue', lost: 'lost', crowded: 'crowded', litter: 'litter', pricey: 'pricey', sadanimals: 'sadanimal', bored: 'bored',
};

const pickOf = <T>(rnd: () => number, list: readonly T[]): T => list[Math.floor(rnd() * list.length)];

/** What a guest could say now, by how they feel and what they are doing; null when there is nothing to say. */
export function chooseSentence(v: ZooVisitor, c: TalkCtx): { s: Sentence; sp?: string } | null {
  const by = (t: Topic): Sentence[] => SENTENCES.filter((s) => s.topic === t);
  const named = (t: Topic): { s: Sentence; sp?: string } | null => {
    const info = c.species(v);
    if (!info) return null;
    return { s: pickOf(c.rnd, by(t)), sp: info.sp };
  };
  const plain = (t: Topic): { s: Sentence; sp?: string } => ({ s: pickOf(c.rnd, by(t)) });
  if (v.plan.type === 'leave') return plain(v.mood >= 62 ? 'bye' : v.mood < 40 ? 'byebad' : 'general');
  const need = topNeed(v);
  if (need && c.rnd() < 0.75) {
    const topic = NEED_TOPIC[need];
    if (topic === 'sadanimal') return named('sadanimal') ?? plain('bored');
    return plain(topic);
  }
  if (v.doing === 'photo') return plain('photo');
  if (v.carry === 'icecream') return plain('icecream');
  if (v.carry === 'burger') return plain('burger');
  if (v.feel === 'excited' && c.rnd() < 0.5) return plain(c.rnd() < 0.5 ? 'ride' : 'show');
  const r = c.rnd();
  if (c.night && r < 0.35) return plain('night');
  if (c.holiday && r < 0.5) return plain(c.holiday);
  if (c.trip(v) && r < 0.5) return plain('trip');
  if (c.near(v, 'guard') && r < 0.3) return plain('guard');
  if (c.near(v, 'mascot') && r < 0.4) return plain('mascot');
  if (v.thought === 'wow' && r < 0.5) return plain('tour');
  const info = c.species(v);
  if (info && !need) {
    if (info.baby) return { s: pickOf(c.rnd, by('baby')), sp: info.sp };
    if (info.sad) return { s: pickOf(c.rnd, by('sadanimal')), sp: info.sp };
    if (r < 0.8) return { s: pickOf(c.rnd, by('love')), sp: info.sp };
  }
  if (v.mood >= 62) return plain('general');
  return null;
}

// ----- the bubbles -----

export interface Saying { s: Sentence; sp?: string; left: number; age: number }
const says = new WeakMap<ZooVisitor, Saying>();
const lastSaid = new WeakMap<ZooVisitor, number>();
interface Clock { t: number; next: number }
const clocks = new WeakMap<Zoo, Clock>();

/** How long a sentence stays in its bubble (seconds), the pause between two sentences in the whole zoo, a guest's own pause, and how many bubbles at most. */
export const TALK = { show: 4.2, gap: 3.5, own: 30, max: 2 } as const;

/** The sentence a guest is saying now, or undefined. */
export const sayingOf = (v: ZooVisitor): Saying | undefined => {
  const s = says.get(v);
  return s && s.left > 0 ? s : undefined;
};

/** Lets a guest say something now (the card was tapped, or a test). */
export function say(v: ZooVisitor, s: Sentence, sp?: string): Saying {
  const out = { s, sp, left: TALK.show, age: 0 };
  says.set(v, out);
  return out;
}

/** Time passes: bubbles fade away, and now and then one more guest says something (rate-limited, at most two at once, one every few seconds). Returns the one that started, if any. */
export function stepTalk(zoo: Zoo, dt: number, c: TalkCtx): { v: ZooVisitor; saying: Saying } | null {
  let clock = clocks.get(zoo);
  if (!clock) { clock = { t: 0, next: 1.5 }; clocks.set(zoo, clock); }
  clock.t += dt;
  let active = 0;
  for (const v of zoo.visitors) {
    const s = says.get(v);
    if (!s) continue;
    s.age += dt;
    s.left -= dt;
    if (s.left > 0) active++;
  }
  if (clock.t < clock.next || active >= TALK.max || !zoo.visitors.length) return null;
  clock.next = clock.t + TALK.gap * (0.8 + c.rnd() * 0.5);
  const pool = zoo.visitors.filter((v) => !sayingOf(v) && clock!.t - (lastSaid.get(v) ?? -1e9) > TALK.own && v.busy >= 0);
  if (!pool.length) return null;
  const v = pool[Math.floor(c.rnd() * pool.length)];
  const pick = chooseSentence(v, c);
  if (!pick) return null;
  lastSaid.set(v, clock.t);
  return { v, saying: say(v, pick.s, pick.sp) };
}

/** What a guest says when their card is opened: the sentence in the bubble, or a new one that fits how they feel (never null). */
export function sentenceNow(v: ZooVisitor, c: TalkCtx): { s: Sentence; sp?: string } {
  const now = sayingOf(v);
  if (now) return { s: now.s, sp: now.sp };
  return chooseSentence(v, c) ?? { s: BY_ID.get(v.mood < 40 ? 'bor1' : 'gen7')! };
}
