// What English Island teaches beyond the picture words: describing words and
// doing words with their Afrikaans, opposites, rhymes, sentences to build
// and sentences with a gap. Everything was written for Leerland.
import type { Lang } from '../i18n';

export interface Pair {
  en: string;
  af: string;
}

const pairs = (list: string): Pair[] => list.split(', ').map((x) => {
  const [en, af] = x.split('=');
  return { en, af };
});

/** Opposites, two by two: [big, small], with the Afrikaans of each. */
export const OPPOSITES: Array<[Pair, Pair]> = [
  'big=groot, small=klein', 'hot=warm, cold=koud', 'fast=vinnig, slow=stadig', 'happy=bly, sad=hartseer', 'open=oop, closed=toe',
  'wet=nat, dry=droog', 'full=vol, empty=leeg', 'old=oud, new=nuut', 'long=lank, short=kort', 'heavy=swaar, light=lig',
  'early=vroeg, late=laat', 'clean=skoon, dirty=vuil', 'hard=hard, soft=sag', 'loud=raserig, quiet=stil', 'strong=sterk, weak=swak',
  'near=naby, far=ver', 'thick=dik, thin=dun', 'first=eerste, last=laaste', 'inside=binne, outside=buite', 'sweet=soet, sour=suur',
  'rich=ryk, poor=arm', 'right=reg, wrong=verkeerd', 'awake=wakker, asleep=aan die slaap', 'up=op, down=af', 'day=dag, night=nag',
].map((x) => pairs(x) as [Pair, Pair]);

/** Describing words: every word of the opposites. */
export const ADJECTIVES: Pair[] = OPPOSITES.flat().filter((p) => !['up', 'down', 'day', 'night', 'inside', 'outside', 'first', 'last'].includes(p.en));

/** Doing words whose English and Afrikaans are not written the same. */
export const VERBS: Pair[] = pairs(
  'run=hardloop, jump=spring, eat=eet, sleep=slaap, read=lees, write=skryf, swim=swem, play=speel, laugh=lag, cry=huil, walk=stap, stand=staan, '
  + 'cook=kook, draw=teken, listen=luister, talk=praat, give=gee, buy=koop, fly=vlieg, climb=klim, throw=gooi, catch=vang, wash=was, build=bou',
);

/** Words that rhyme, in families. All are said by the voice. */
export const RHYMES: string[][] = [
  ['cat', 'hat', 'bat'], ['dog', 'frog', 'log'], ['bee', 'tree', 'sea'], ['star', 'car', 'jar'], ['moon', 'spoon', 'balloon'], ['fish', 'dish', 'wish'],
  ['cake', 'snake', 'lake'], ['boat', 'goat', 'coat'], ['house', 'mouse'], ['fox', 'box', 'socks'], ['sun', 'run', 'fun'], ['bear', 'chair', 'pear'],
  ['king', 'ring', 'sing'], ['clock', 'sock', 'rock'], ['bed', 'red', 'bread'], ['pig', 'big', 'dig'], ['hen', 'ten', 'pen'], ['book', 'cook', 'look'],
  ['ball', 'wall', 'tall'], ['rain', 'train', 'plane'], ['light', 'night', 'kite'], ['shoe', 'blue', 'two'], ['door', 'four', 'floor'], ['nose', 'rose', 'toes'],
  ['hand', 'sand', 'band'], ['duck', 'truck', 'luck'], ['bug', 'rug', 'hug'], ['cold', 'gold', 'old'], ['play', 'day', 'grey'], ['eye', 'fly', 'pie'],
];

export interface Sentence {
  en: string;
  af: string;
  /** a picture word that goes with it */
  word?: string;
  /** a word that does not belong (only for the hardest step) */
  extra?: string;
}

const S = (en: string, af: string, word?: string, extra?: string): Sentence => ({ en, af, ...(word ? { word } : {}), ...(extra ? { extra } : {}) });

/** Sentences to build from word tiles, by step: longer and longer. */
export const SENTENCES: Record<number, Sentence[]> = {
  1: [
    S('The dog runs.', 'Die hond hardloop.', 'dog'), S('The cat sleeps.', 'Die kat slaap.', 'cat'), S('Fish can swim.', 'Visse kan swem.', 'fish'),
    S('I am happy.', 'Ek is bly.'), S('The sun shines.', 'Die son skyn.', 'sun'), S('I like apples.', 'Ek hou van appels.', 'apple'),
    S('The frog jumps.', 'Die padda spring.', 'frog'), S('We play outside.', 'Ons speel buite.', 'ball'), S('The cow eats.', 'Die koei eet.', 'cow'),
    S('I see you.', 'Ek sien jou.', 'eye'), S('The bus stops.', 'Die bus hou stil.', 'bus'), S('She is kind.', 'Sy is vriendelik.', 'heart'),
    S('He can read.', 'Hy kan lees.', 'book'), S('The lion roars.', 'Die leeu brul.', 'lion'), S('Monkeys eat bananas.', 'Ape eet piesangs.', 'monkey'),
    S('The bell rings.', 'Die klok lui.', 'bell'), S('Owls sleep late.', 'Uile slaap laat.', 'owl'), S('The fire burns.', 'Die vuur brand.', 'fire'),
  ],
  2: [
    S('The cat is black.', 'Die kat is swart.', 'cat'), S('I have a ball.', "Ek het 'n bal.", 'ball'), S('My dog is big.', 'My hond is groot.', 'dog'),
    S('We go to school.', 'Ons gaan skool toe.', 'bag'), S('The apple is red.', 'Die appel is rooi.', 'apple'), S('She has a kite.', "Sy het 'n vlieër.", 'kite'),
    S('He rides a bicycle.', 'Hy ry fiets.', 'bicycle'), S('I drink cold water.', 'Ek drink koue water.', 'cup'), S('The elephant is big.', 'Die olifant is groot.', 'elephant'),
    S('The moon is bright.', 'Die maan is helder.', 'moon'), S('I love my mom.', 'Ek is lief vir my ma.', 'heart'), S('The duck can swim.', 'Die eend kan swem.', 'duck'),
    S('This is my book.', 'Dit is my boek.', 'book'), S('The train is long.', 'Die trein is lank.', 'train'), S('Giraffes have long necks.', 'Kameelperde het lang nekke.', 'giraffe'),
    S('The star is far.', 'Die ster is ver.', 'star'), S('My shoes are new.', 'My skoene is nuut.', 'shoe'), S('Bees make sweet honey.', 'Bye maak soet heuning.', 'bee'),
  ],
  3: [
    S('The dog plays with me.', 'Die hond speel met my.', 'dog'), S('My friend has a bicycle.', "My vriend het 'n fiets.", 'bicycle'),
    S('We eat bread and cheese.', 'Ons eet brood en kaas.', 'bread'), S('The horse runs very fast.', 'Die perd hardloop baie vinnig.', 'horse'),
    S('I can count to ten.', 'Ek kan tot tien tel.', 'hand'), S('The sun is very hot.', 'Die son is baie warm.', 'sun'),
    S('She reads a good book.', "Sy lees 'n goeie boek.", 'book'), S('He kicks the ball hard.', 'Hy skop die bal hard.', 'ball'),
    S('Our car is very old.', 'Ons motor is baie oud.', 'car'), S('The baby sleeps at night.', 'Die baba slaap in die nag.', 'moon'),
    S('I like to draw pictures.', 'Ek hou daarvan om prente te teken.', 'pencil'), S('The zebra has black stripes.', 'Die sebra het swart strepe.', 'zebra'),
    S('Dad makes food for us.', 'Pa maak vir ons kos.', 'pot'), S('The rabbit eats a carrot.', "Die konyn eet 'n wortel.", 'rabbit'),
    S('We swim in the sea.', 'Ons swem in die see.', 'fish'), S('It rains a lot today.', 'Dit reën baie vandag.', 'umbrella'),
    S('The owl sleeps all day.', 'Die uil slaap die hele dag.', 'owl'), S('My hat is too small.', 'My hoed is te klein.', 'hat'),
  ],
  4: [
    S('I brush my teeth every day.', 'Ek borsel elke dag my tande.', 'tooth'), S('The cat sits on the chair.', 'Die kat sit op die stoel.', 'chair'),
    S('My sister is older than me.', 'My suster is ouer as ek.'), S('We play in the garden.', 'Ons speel in die tuin.', 'flower'),
    S('The lion sleeps under the tree.', 'Die leeu slaap onder die boom.', 'lion'), S('I want a glass of milk.', "Ek wil 'n glas melk hê.", 'milk'),
    S('The bus goes to town.', 'Die bus ry dorp toe.', 'bus'), S('My mother bakes a big cake.', "My ma bak 'n groot koek.", 'cake'),
    S('The boys kick the ball.', 'Die seuns skop die bal.', 'ball'), S('She puts on her warm coat.', 'Sy trek haar warm jas aan.', 'coat'),
    S('The frog jumps into the water.', 'Die padda spring in die water.', 'frog'), S('He gives the dog a bone.', "Hy gee die hond 'n been.", 'dog'),
    S('We see stars at night.', 'Ons sien sterre in die nag.', 'star'), S('The monkey climbs up the tree.', 'Die aap klim in die boom op.', 'monkey'),
    S('I wash my hands with soap.', 'Ek was my hande met seep.', 'hand'), S('Grandma tells us a story.', "Ouma vertel vir ons 'n storie.", 'book'),
  ],
  5: [
    S('The children are playing in the park.', 'Die kinders speel in die park.', 'ball'), S('My brother and I walk to school.', 'Ek en my broer stap skool toe.', 'bag'),
    S('There are three birds in the tree.', 'Daar is drie voëls in die boom.', 'tree'), S('The elephant drinks water with its trunk.', 'Die olifant drink water met sy slurp.', 'elephant'),
    S('We wear hats when it is hot.', 'Ons dra hoede wanneer dit warm is.', 'hat'), S('I do my homework after school.', 'Ek doen my huiswerk ná skool.', 'pencil'),
    S('The farmer feeds his cows every morning.', 'Die boer voer elke oggend sy koeie.', 'cow'), S('She wants to be a doctor.', "Sy wil 'n dokter word.", 'ambulance'),
    S('The little mouse hides from the cat.', 'Die klein muisie kruip vir die kat weg.', 'mouse'), S('We bought apples and pears today.', 'Ons het vandag appels en pere gekoop.', 'pear'),
    S('It is cold, so I wear socks.', 'Dit is koud, daarom dra ek sokkies.', 'sock'), S('My dad can fix the old car.', 'My pa kan die ou motor regmaak.', 'car'),
    S('The giraffe eats leaves from tall trees.', 'Die kameelperd eet blare van hoë bome.', 'giraffe'), S('Please close the door behind you.', 'Maak asseblief die deur agter jou toe.', 'door'),
  ],
  6: [
    S('Where did you put my shoes?', 'Waar het jy my skoene gesit?', 'shoe', 'does'), S('I do not like cold soup.', 'Ek hou nie van koue sop nie.', 'pot', 'am'),
    S('Can you help me carry this box?', 'Kan jy my help om hierdie boks te dra?', 'box', 'are'), S('What time does the shop open?', 'Hoe laat maak die winkel oop?', 'door', 'is'),
    S('She did not go to school yesterday.', 'Sy het nie gister skool toe gegaan nie.', 'bag', 'goes'), S('Why is the baby crying so loudly?', 'Hoekom huil die baba so hard?', 'ear', 'does'),
    S('We are going to the sea tomorrow.', 'Ons gaan môre see toe.', 'boat', 'went'), S('Do you know where the dog is?', 'Weet jy waar die hond is?', 'dog', 'does'),
    S('He has never seen a real lion.', "Hy het nog nooit 'n regte leeu gesien nie.", 'lion', 'have'), S('How many apples are in the basket?', 'Hoeveel appels is in die mandjie?', 'basket', 'much'),
    S('They were playing when it started raining.', 'Hulle het gespeel toe dit begin reën het.', 'umbrella', 'was'), S('My friend is taller than my brother.', 'My vriend is langer as my broer.', 'ladder', 'more'),
  ],
};

export interface Gap {
  /** the sentence with ___ where a word is missing */
  text: string;
  answer: string;
  /** words that do not fit */
  wrong: string[];
}

const GAP = (text: string, answer: string, ...wrong: string[]): Gap => ({ text, answer, wrong });

/** Sentences with a gap, by step: each step practises one thing. */
export const GAPS: Record<number, Gap[]> = {
  // am, is, are
  1: [
    GAP('I ___ six years old.', 'am', 'is', 'are'), GAP('The dog ___ hungry.', 'is', 'am', 'are'), GAP('We ___ at school.', 'are', 'is', 'am'),
    GAP('My shoes ___ wet.', 'are', 'is', 'am'), GAP('She ___ my friend.', 'is', 'are', 'am'), GAP('You ___ very kind.', 'are', 'is', 'am'),
    GAP('The cats ___ asleep.', 'are', 'is', 'am'), GAP('It ___ a sunny day.', 'is', 'are', 'am'), GAP('I ___ ready to play.', 'am', 'is', 'are'),
    GAP('They ___ in the garden.', 'are', 'is', 'am'), GAP('The apple ___ red.', 'is', 'are', 'am'), GAP('My hands ___ clean.', 'are', 'is', 'am'),
  ],
  // a or an, one and many
  2: [
    GAP('I eat ___ apple.', 'an', 'a'), GAP('She has ___ dog.', 'a', 'an'), GAP('He saw ___ elephant.', 'an', 'a'), GAP('It is ___ orange.', 'an', 'a'),
    GAP('We have ___ cat.', 'a', 'an'), GAP('There is ___ egg in the nest.', 'an', 'a'), GAP('I have two ___.', 'cats', 'cat', 'cates'),
    GAP('Three ___ sit on the wall.', 'birds', 'bird', 'birdes'), GAP('The farmer has five ___.', 'sheep', 'sheeps', 'sheepes'),
    GAP('I brush my ___.', 'teeth', 'tooths', 'teeths'), GAP('Two ___ hide in the wall.', 'mice', 'mouses', 'mouse'),
    GAP('The baby has two small ___.', 'feet', 'foots', 'feets'), GAP('We saw three ___ at the zoo.', 'monkeys', 'monkies', 'monkey'),
    GAP('He carries two ___.', 'boxes', 'boxs', 'box'),
  ],
  // he, she, it, we, they; has and have; do and does
  3: [
    GAP('My mom is nice. ___ helps me.', 'She', 'He', 'It'), GAP('This is my dad. ___ is tall.', 'He', 'She', 'They'),
    GAP('The dogs bark. ___ are loud.', 'They', 'It', 'He'), GAP('I have a ball. ___ is blue.', 'It', 'He', 'They'),
    GAP('My friend and I play. ___ have fun.', 'We', 'They', 'He'), GAP('She ___ a red bicycle.', 'has', 'have', 'is'),
    GAP('We ___ two cats.', 'have', 'has', 'are'), GAP('The bird ___ a small nest.', 'has', 'have', 'are'), GAP('I ___ a new book.', 'have', 'has', 'is'),
    GAP('They ___ a big house.', 'have', 'has', 'is'), GAP('___ you like bananas?', 'Do', 'Does', 'Is'), GAP('___ she live near you?', 'Does', 'Do', 'Are'),
  ],
  // where and when: in, on, at, to, under ...
  4: [
    GAP('The book is ___ the table.', 'on', 'of', 'to'), GAP('The fish swims ___ the water.', 'in', 'at', 'of'), GAP('We go ___ school every day.', 'to', 'at', 'on'),
    GAP('The ball rolled ___ the bed.', 'under', 'of', 'at'), GAP('She sits ___ her friend.', 'next to', 'between', 'into'),
    GAP('I wake up ___ seven o\'clock.', 'at', 'on', 'in'), GAP('My birthday is ___ May.', 'in', 'on', 'at'), GAP('We play soccer ___ Saturday.', 'on', 'in', 'at'),
    GAP('He jumped ___ the pool.', 'into', 'of', 'at'), GAP('The picture hangs ___ the wall.', 'on', 'in', 'at'),
    GAP('The dog hides ___ the door.', 'behind', 'between', 'into'), GAP('This present is ___ you.', 'for', 'of', 'at'),
    GAP('The milk is ___ the fridge.', 'in', 'at', 'to'), GAP('She walks ___ her dog.', 'with', 'of', 'at'),
  ],
  // yesterday: the past
  5: [
    GAP('Yesterday I ___ to the shop.', 'went', 'go', 'goed'), GAP('Last night we ___ pizza.', 'ate', 'eat', 'eated'),
    GAP('She ___ a picture yesterday.', 'drew', 'draw', 'drawed'), GAP('He ___ the ball and scored.', 'kicked', 'kick', 'kickt'),
    GAP('We ___ a big lion at the zoo.', 'saw', 'see', 'seed'), GAP('I ___ my homework last night.', 'did', 'do', 'doed'),
    GAP('They ___ in the sea last summer.', 'swam', 'swim', 'swimmed'), GAP('The dog ___ away this morning.', 'ran', 'run', 'runned'),
    GAP('Mom ___ me a story last night.', 'told', 'tell', 'telled'), GAP('I ___ a new book last week.', 'bought', 'buy', 'buyed'),
    GAP('He ___ his cup, and it broke.', 'dropped', 'drop', 'droped'), GAP('We ___ up early this morning.', 'woke', 'wake', 'waked'),
    GAP('She ___ her keys at home.', 'left', 'leave', 'leaved'), GAP('It ___ all day yesterday.', 'rained', 'rain', 'rainned'),
  ],
  // comparing, how much and how many, question words
  6: [
    GAP('An elephant is ___ than a mouse.', 'bigger', 'big', 'biggest'), GAP('This is the ___ day of my life.', 'best', 'good', 'better'),
    GAP('A cheetah is ___ than a tortoise.', 'faster', 'fast', 'fastest'), GAP('She is the ___ girl in the class.', 'tallest', 'tall', 'taller'),
    GAP('My bag is ___ than yours.', 'heavier', 'heavy', 'heaviest'), GAP('How ___ apples do you want?', 'many', 'much', 'more'),
    GAP('How ___ milk is left?', 'much', 'many', 'more'), GAP('___ is your name?', 'What', 'Who', 'Where'), GAP('___ do you live?', 'Where', 'What', 'Who'),
    GAP('___ is that boy? He is my brother.', 'Who', 'What', 'When'), GAP('___ does school start? At eight.', 'When', 'Who', 'What'),
    GAP('___ are you sad? Because I fell.', 'Why', 'Who', 'Where'), GAP('This soup is ___ than that one.', 'better', 'good', 'best'),
    GAP('Today is ___ than yesterday.', 'colder', 'cold', 'coldest'),
  ],
};

export const GAP_MARK = '___';

/** The sentence as it is when the gap has been filled. */
export function gapFilled(g: Gap): string {
  return g.text.replace(GAP_MARK, g.answer);
}

/** The sentence as the voice reads it while the word is still missing: with a pause. */
export function gapSpoken(g: Gap): string {
  return g.text.replace(GAP_MARK, '...');
}

/** The words of a sentence, as they go on the tiles: no full stop, no capital at the start (but "I" stays "I"). */
export function sentenceWords(text: string): string[] {
  const words = text.replace(/[.?!]$/, '').split(' ');
  const first = words[0];
  if (first !== 'I' && !/^I'/.test(first)) words[0] = first.charAt(0).toLowerCase() + first.slice(1);
  return words.map((w) => w.replace(/,$/, ''));
}

/** Every extra clip English Island needs from the voice of a language. */
export function englishClips(lang: Lang): string[] {
  const out: string[] = [];
  for (const p of [...OPPOSITES.flat(), ...VERBS]) out.push(p[lang]);
  for (const list of Object.values(SENTENCES)) for (const s of list) out.push(s[lang]);
  if (lang === 'en') {
    for (const family of RHYMES) out.push(...family);
    for (const list of Object.values(GAPS)) for (const g of list) out.push(gapFilled(g), gapSpoken(g));
  }
  return [...new Set(out)];
}
