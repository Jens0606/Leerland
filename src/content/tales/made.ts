// More stories, made from patterns with the vocabulary of the app, always the
// same ones (a fixed seed). Short stories to hear (four kinds: a search, a
// present, a hungry friend, a rescue) and texts to read alone about the
// animals, made from the pieces in animals.ts.
import { WORD_BY_ID } from '../words';
import { FACTS, type Facts } from './animals';
import { P, QP, QT, tale, type Both, type Tale, type TaleQuestion } from './types';

/** The same numbers every time. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: readonly T[], rnd: () => number): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const name = (id: string): Both => {
  const w = WORD_BY_ID.get(id);
  if (!w) throw new Error(`no such word: ${id}`);
  return { af: w.af, en: w.en };
};
const an = (en: string): string => (/^[aeiou]/i.test(en) ? `an ${en}` : `a ${en}`);

// ----- stories to hear -----

const HEROES = 'lion elephant giraffe zebra monkey crocodile penguin flamingo owl tortoise otter dolphin parrot bat fox wolf bear cat dog horse pig rabbit goat sheep cow duck chicken mouse frog bee butterfly snail ant chick ram tiger kangaroo'.split(' ');
const PLACES = 'mountain tree house hut tent boat'.split(' ');
const FOODS = 'apple banana carrot egg tomato watermelon strawberry grapes orange pineapple pear lemon bread cheese milk cake potato mango nut'.split(' ');
const LOST = 'ball bucket hat shoe sock book pencil kite teddy balloon umbrella key bell drum bag cup cap map basket glasses'.split(' ');
const GIFTS = 'ball book kite teddy balloon drum hat cake apple strawberry pineapple bell candle crown guitar camera'.split(' ');
const TOOLS = 'ladder chair box basket bucket'.split(' ');

/** Words that are the right answer first, then two others from the pool. */
function pictures(right: string, pool: readonly string[], rnd: () => number, avoid: readonly string[] = []): string {
  const others = shuffle(pool.filter((x) => x !== right && !avoid.includes(x)), rnd).slice(0, 2);
  return [right, ...others].join(' ');
}

type Maker = (rnd: () => number, n: number) => Tale;

/** 1 -> a, 2 -> b, ... 27 -> aa (ids have no digits) */
const letters = (n: number): string => {
  let s = '';
  for (let k = n; k > 0; k = Math.floor((k - 1) / 26)) s = String.fromCharCode(97 + ((k - 1) % 26)) + s;
  return s;
};

const search: Maker = (rnd, n) => {
  const [h, x1, x2, x3] = shuffle(HEROES, rnd);
  const [p1, p2] = shuffle(PLACES, rnd);
  const t = shuffle(LOST, rnd)[0];
  const [H, X1, X2, X3, P1, P2, T] = [h, x1, x2, x3, p1, p2, t].map(name);
  const pages = [
    P(`${h} ${t}`, `Die ${H.af} soek ’n ${T.af}. Maar waar is dit?`, `The ${H.en} is looking for ${an(T.en)}. But where is it?`),
    P(`${x1} ${p1}`, `Die ${X1.af} sê: “Ek het dit nie gesien nie. Gaan kyk by die ${P1.af}.”`, `The ${X1.en} says: “I have not seen it. Go and look at the ${P1.en}.”`),
    P(`${p1} ${x2}`, `Die ${H.af} loop na die ${P1.af}. Daar is die ${X2.af}. “Ek weet nie,” sê die ${X2.af}. “Vra by die ${P2.af}.”`, `The ${H.en} walks to the ${P1.en}. There is the ${X2.en}. “I do not know,” says the ${X2.en}. “Ask at the ${P2.en}.”`),
    P(`${p2} ${x3} ${t}`, `By die ${P2.af} is die ${X3.af}. “Kyk!” sê die ${X3.af}. “Hier is ’n ${T.af}!”`, `At the ${P2.en} is the ${X3.en}. “Look!” says the ${X3.en}. “Here is ${an(T.en)}!”`),
    P(`${h} ${t} heart`, `Die ${H.af} is so bly! “Dankie, ${X3.af}!” sê die ${H.af}.`, `The ${H.en} is so happy! “Thank you, ${X3.en}!” says the ${H.en}.`),
  ];
  const qs: TaleQuestion[] = [
    QP('Wie het iets gesoek?', 'Who was looking for something?', pictures(h, HEROES, rnd, [x1, x2, x3])),
    QP('Wat het hy gesoek?', 'What was he looking for?', pictures(t, LOST, rnd)),
    QP('Waar is dit gekry?', 'Where was it found?', pictures(p2, PLACES, rnd)),
    QP('Wie het dit gehad?', 'Who had it?', pictures(x3, HEROES, rnd, [h])),
  ];
  return tale(`quest-${letters(n)}`, 'heard', ['3-5', '6-8'], h, `Die ${H.af} soek ’n ${T.af}`, `The ${H.en} looks for ${an(T.en)}`, pages, qs);
};

const present: Maker = (rnd, n) => {
  const [h, f, x] = shuffle(HEROES, rnd);
  const pl = shuffle(PLACES, rnd)[0];
  const t = shuffle(GIFTS, rnd)[0];
  const [H, F, X, P_, T] = [h, f, x, pl, t].map(name);
  const pages = [
    P(`${f} ${t}`, `Dit is die ${F.af} se verjaarsdag. Die ${H.af} het ’n ${T.af} as geskenk.`, `It is the ${F.en}’s birthday. The ${H.en} has ${an(T.en)} as a present.`),
    P(`${h} ${pl}`, `Die ${H.af} loop na die ${P_.af} toe, want daar woon die ${F.af}. Dit is ver.`, `The ${H.en} walks to the ${P_.en}, because the ${F.en} lives there. It is far.`),
    P(`${x} ${h}`, `Die ${X.af} staan in die pad. “Waarheen gaan jy?” vra die ${X.af}.`, `The ${X.en} stands in the road. “Where are you going?” asks the ${X.en}.`),
    P(`${x} ${t}`, `“Na die ${F.af} toe,” sê die ${H.af}. “Ek het ’n ${T.af} vir hom.” Die ${X.af} help om die ${T.af} te dra.`, `“To the ${F.en},” says the ${H.en}. “I have ${an(T.en)} for him.” The ${X.en} helps to carry the ${T.en}.`),
    P(`${f} ${t} heart`, `Die ${F.af} is baie bly oor die ${T.af}. “Dankie, vriende!”`, `The ${F.en} is very happy with the ${T.en}. “Thank you, friends!”`),
  ];
  const qs: TaleQuestion[] = [
    QP('Wie het verjaar?', 'Whose birthday was it?', pictures(f, HEROES, rnd, [h, x])),
    QP('Watter geskenk het die klein vriend gebring?', 'What present did the friend bring?', pictures(t, GIFTS, rnd)),
    QP('Wie het in die pad gestaan?', 'Who stood in the road?', pictures(x, HEROES, rnd, [h, f])),
    QP('Waarheen het die vriend gestap?', 'Where did the friend walk to?', pictures(pl, PLACES, rnd)),
  ];
  return tale(`present-${letters(n)}`, 'heard', ['3-5', '6-8'], t, `’n ${T.af} vir die ${F.af}`, `${an(T.en).replace(/^a/, 'A')} for the ${F.en}`, pages, qs);
};

const hungry: Maker = (rnd, n) => {
  const [h, x] = shuffle(HEROES, rnd);
  const pl = shuffle(PLACES, rnd)[0];
  const t = shuffle(FOODS, rnd)[0];
  const [H, X, P_, T] = [h, x, pl, t].map(name);
  const pages = [
    P(`${h} ${t}`, `Die ${H.af} is honger. Hy wil ’n ${T.af} hê.`, `The ${H.en} is hungry. He wants ${an(T.en)}.`),
    P(`${h} ${x}`, `Die ${H.af} vra die ${X.af}: “Het jy ’n ${T.af}?” “Nee,” sê die ${X.af}, “maar kom saam met my.”`, `The ${H.en} asks the ${X.en}: “Do you have ${an(T.en)}?” “No,” says the ${X.en}, “but come with me.”`),
    P(`${x} ${pl}`, `Hulle stap na die ${P_.af} toe. Dit is ’n lang pad.`, `They walk to the ${P_.en}. It is a long way.`),
    P(`${pl} ${t}`, `Daar by die ${P_.af} lê ’n ${T.af}! “Dis vir ons albei,” sê die ${H.af}.`, `There at the ${P_.en} lies ${an(T.en)}! “It is for both of us,” says the ${H.en}.`),
    P(`${h} ${x} heart`, `Die ${H.af} en die ${X.af} deel die ${T.af}. Mmm, dit is lekker!`, `The ${H.en} and the ${X.en} share the ${T.en}. Mmm, it is delicious!`),
  ];
  const qs: TaleQuestion[] = [
    QP('Wie was honger?', 'Who was hungry?', pictures(h, HEROES, rnd, [x])),
    QP('Wat wou hy hê?', 'What did he want?', pictures(t, FOODS, rnd)),
    QP('Wie het saam met hom gestap?', 'Who walked with him?', pictures(x, HEROES, rnd, [h])),
    QP('Waar was die kos?', 'Where was the food?', pictures(pl, PLACES, rnd)),
  ];
  return tale(`hungry-${letters(n)}`, 'heard', ['3-5', '6-8'], h, `Die honger ${H.af}`, `The hungry ${H.en}`, pages, qs);
};

const rescue: Maker = (rnd, n) => {
  const [h, x] = shuffle(HEROES, rnd);
  const pl = shuffle(['tree', 'mountain', 'house'], rnd)[0];
  const t = shuffle(TOOLS, rnd)[0];
  const [H, X, P_, T] = [h, x, pl, t].map(name);
  const pages = [
    P(`${x} ${pl}`, `Die ${X.af} sit hoog op die ${P_.af} en kan nie afkom nie.`, `The ${X.en} is high up on the ${P_.en} and cannot get down.`),
    P(`${h}`, `Die ${H.af} sien dit en roep: “Wag, ek help jou!”`, `The ${H.en} sees it and calls: “Wait, I will help you!”`),
    P(`${h} ${t}`, `Die ${H.af} gaan haal ’n ${T.af}. Dit is ’n goeie plan.`, `The ${H.en} fetches ${an(T.en)}. It is a good plan.`),
    P(`${x} ${t}`, `Met die ${T.af} kom die ${X.af} stadig af. Stap vir stap.`, `With the ${T.en} the ${X.en} comes down slowly. Step by step.`),
    P(`${x} ${h} heart`, `“Dankie, ${H.af}!” sê die ${X.af}. Nou is hulle vriende.`, `“Thank you, ${H.en}!” says the ${X.en}. Now they are friends.`),
  ];
  const qs: TaleQuestion[] = [
    QP('Wie kon nie afkom nie?', 'Who could not get down?', pictures(x, HEROES, rnd, [h])),
    QP('Waar het dit gesit?', 'Where was it sitting?', pictures(pl, ['tree', 'mountain', 'house', 'hut', 'tent', 'boat'], rnd)),
    QP('Wie het gehelp?', 'Who helped?', pictures(h, HEROES, rnd, [x])),
    QP('Wat het die helper gaan haal?', 'What did the helper fetch?', pictures(t, TOOLS.concat(['ball', 'cake']), rnd)),
  ];
  return tale(`rescue-${letters(n)}`, 'heard', ['3-5', '6-8'], x, `Die ${H.af} help die ${X.af}`, `The ${H.en} helps the ${X.en}`, pages, qs);
};

function makeHeard(): Tale[] {
  const rnd = seeded(20260611);
  const out: Tale[] = [];
  const kinds: Array<[Maker, number]> = [[search, 12], [present, 12], [hungry, 11], [rescue, 10]];
  const titles = new Set<string>();
  for (const [make, count] of kinds) {
    for (let i = 1; i <= count; i++) {
      let story = make(rnd, i);
      // two stories never have the same title
      for (let tries = 0; tries < 50 && (titles.has(story.title.af) || titles.has(story.title.en)); tries++) story = make(rnd, i);
      titles.add(story.title.af);
      titles.add(story.title.en);
      out.push(story);
    }
  }
  // the kinds take turns, so that two like stories never come after each other
  const by = kinds.map(([m]) => out.filter((x) => x.id.startsWith(m === search ? 'quest-' : m === present ? 'present-' : m === hungry ? 'hungry-' : 'rescue-')));
  const mixed: Tale[] = [];
  for (let i = 0; i < 12; i++) for (const list of by) if (list[i]) mixed.push(list[i]);
  return mixed;
}

export const MADE_HEARD: Tale[] = makeHeard();

// ----- texts to read alone, about the animals -----

const lowerIts = (s: string): string => s.replace(/\b(his|her)\b/g, 'its').replace(/\bhe\b/g, 'it');

/** Answers to a question about `f` from other animals, never one of the same kind of home or food. */
function others(f: Facts, pick: (x: Facts) => Both, same: (x: Facts) => string, rnd: () => number, count = 2): Both[] {
  const taken = new Set([pick(f).en]);
  const out: Both[] = [];
  for (const x of shuffle(FACTS, rnd)) {
    if (x.id === f.id || same(x) === same(f) || taken.has(pick(x).en)) continue;
    taken.add(pick(x).en);
    out.push(pick(x));
    if (out.length === count) break;
  }
  return out;
}

const pair = (b: Both): [string, string] => [b.af, b.en];

function questions(f: Facts, rnd: () => number, comparison?: Facts): TaleQuestion[] {
  const X = name(f.id);
  const n = comparison ? 3 : 2;
  const qs: TaleQuestion[] = [
    QT(`Waar woon die ${X.af}?`, `Where does the ${X.en} live?`, pair(f.home), ...others(f, (x) => x.home, (x) => x.habitat, rnd, n).map(pair)),
    QT(`Wat eet die ${X.af}?`, `What does the ${X.en} eat?`, pair(f.food), ...others(f, (x) => x.food, (x) => x.diet, rnd, n).map(pair)),
    QT(`Wat het die ${X.af}?`, `What does the ${X.en} have?`, pair(f.body), ...others(f, (x) => x.body, (x) => x.id, rnd, n).map(pair)),
    QT(`Wat is waar van die ${X.af}?`, `What is true about the ${X.en}?`,
      [`Dit ${f.extra.af}.`, `It ${lowerIts(f.extra.en)}.`], ...others(f, (x) => x.extra, (x) => x.id, rnd, n).map((b): [string, string] => [`Dit ${b.af}.`, `It ${lowerIts(b.en)}.`])),
  ];
  if (comparison) {
    const Y = name(comparison.id);
    const wrong = shuffle(FACTS.filter((x) => x.id !== f.id && x.id !== comparison.id && x.habitat !== comparison.habitat), rnd).slice(0, 3).map((x) => name(x.id));
    qs.push(QT(`Watter dier woon ${comparison.home.af}?`, `Which animal lives ${comparison.home.en}?`, [`die ${Y.af}`, `the ${Y.en}`], ...wrong.map((w): [string, string] => [`die ${w.af}`, `the ${w.en}`])));
  }
  return qs;
}

/** Short texts for the middle age level: three pages and four questions. */
function factTale(f: Facts, rnd: () => number): Tale {
  const X = name(f.id);
  return tale(`fact-${f.id}`, 'read', ['6-8'], f.id, `Feite oor die ${X.af}`, `Facts about the ${X.en}`, [
    P('', `Kom ons leer oor die ${X.af}. Die ${X.af} woon ${f.home.af}. Dit eet ${f.food.af}. Daar kry dit sy kos.`, `Let us learn about the ${X.en}. The ${X.en} lives ${f.home.en}. It eats ${lowerIts(f.food.en)}. That is where it finds its food.`),
    P('', `Elke dier het iets wat ons kan sien. Die ${X.af} het ${f.body.af}. Dit help die ${X.af} om so te lewe soos dit leef.`, `Every animal has something we can see. The ${X.en} has ${lowerIts(f.body.en)}. It helps the ${X.en} to live the way it lives.`),
    P('', `Hier is iets wat jy dalk nie geweet het nie. Die ${X.af} ${f.extra.af}. Onthou dit vir later!`, `Here is something you may not have known. The ${X.en} ${lowerIts(f.extra.en)}. Remember it for later!`),
  ], questions(f, rnd));
}

/** Longer texts for the oldest: four paragraphs, and a second animal to compare with. */
function learnTale(f: Facts, other: Facts, rnd: () => number): Tale {
  const X = name(f.id);
  const Y = name(other.id);
  return tale(`learn-${f.id}`, 'read', ['9-11'], f.id, `Ken jy die ${X.af}?`, `Do you know the ${X.en}?`, [
    P('', `Kom ons leer meer oor die ${X.af}. Hierdie dier woon ${f.home.af}. Dit is sy tuiste. Daar vind dit sy kos, want dit eet ${f.food.af}. Elke plek op aarde het diere wat daar tuis hoort.`, `Let us learn more about the ${X.en}. This animal lives ${f.home.en}. It is its home. There it finds its food, because it eats ${lowerIts(f.food.en)}. Every place on earth has animals that belong there.`),
    P('', `Die ${X.af} is maklik uit te ken. Dit het ${f.body.af}. Wanneer jy dit sien, weet jy dadelik watter dier dit is. Dit help die dier ook om te oorleef.`, `The ${X.en} is easy to recognise. It has ${lowerIts(f.body.en)}. When you see it, you know at once which animal it is. It also helps the animal to survive.`),
    P('', `Daar is ook iets besonders: die ${X.af} ${f.extra.af}. Wetenskaplikes het dit lank dopgehou om te verstaan hoekom. Daar is altyd nog meer om te leer, en dit is lekker.`, `There is also something special: the ${X.en} ${lowerIts(f.extra.en)}. Scientists watched it for a long time to understand why. There is always more to learn, and that is fun.`),
    P('', `Die ${X.af} lyk baie anders as die ${Y.af}. Die ${Y.af} woon ${other.home.af} en eet ${other.food.af}. Elke dier pas by die plek waar dit leef. Dit is wat die natuur so mooi en interessant maak.`, `The ${X.en} looks very different from the ${Y.en}. The ${Y.en} lives ${other.home.en} and eats ${lowerIts(other.food.en)}. Every animal fits the place where it lives. That is what makes nature so beautiful and interesting.`),
  ], questions(f, rnd, other));
}

function makeRead(): Tale[] {
  const rnd = seeded(20260612);
  const out: Tale[] = [];
  for (const f of FACTS) out.push(factTale(f, rnd));
  FACTS.forEach((f, i) => {
    // a second animal that lives somewhere else and eats something else
    const pool = FACTS.filter((x) => x.id !== f.id && x.habitat !== f.habitat && x.diet !== f.diet);
    out.push(learnTale(f, pool[(i * 7 + 3) % pool.length], rnd));
  });
  return out;
}

export const MADE_READ: Tale[] = makeRead();
