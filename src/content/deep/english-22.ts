// Deep course "english", ages 6–8 (Foundation Phase, Grades 1–3), units 12–21 of the FP outline: word parts,
// sight words (Gr 1, 2, 3), spelling lists (Gr 1, 2, 3), word themes, same and opposite meanings, sound-alike words.
// The lesson language is English only: both fields hold the same text.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const E = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why, picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: E(q),
  a: E(a),
  wrong: [E(w[0]), E(w[1]), E(w[2])],
  why: E(why),
  ...(pic ? { pic } : {}),
});
const pg = (title: string, text: string, pic: string, fun?: string, diagram?: Diagram): Page => ({
  title: E(title),
  text: E(text),
  pic,
  ...(fun ? { fun: E(fun) } : {}),
  ...(diagram ? { diagram } : {}),
});

// ───────────────────────── Unit 12: word parts ─────────────────────────

const BRICKS: Diagram = {
  svg: `
<rect x="20" y="110" width="100" height="80" rx="10" fill="#f8c8d4" stroke="#333" stroke-width="2"/>
<rect x="126" y="110" width="150" height="80" rx="10" fill="#fff1b8" stroke="#333" stroke-width="2"/>
<rect x="282" y="110" width="100" height="80" rx="10" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="70" cy="150" r="16" fill="#fff" stroke="#333" stroke-width="2"/><path d="M62 156 q8 -10 16 0" fill="none" stroke="#333" stroke-width="2.5"/>
<circle cx="201" cy="150" r="24" fill="#fff" stroke="#333" stroke-width="2"/><path d="M188 152 q13 14 26 0" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="193" cy="143" r="2.5" fill="#333"/><circle cx="209" cy="143" r="2.5" fill="#333"/>
<path d="M310 150 h44 M332 128 v44" stroke="#333" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
<path d="M70 210 v22 M201 210 v22 M332 210 v22 M70 232 h262" fill="none" stroke="#333" stroke-width="2.5"/>
`,
  parts: [
    { id: 'un', x: 70, y: 126, name: E('un-'), info: E('A beginning bit. It means not.') },
    { id: 'happy', x: 201, y: 126, name: E('happy'), info: E('The main word. It stays the same.') },
    { id: 'ness', x: 332, y: 126, name: E('-ness'), info: E('An ending bit. It makes a naming word.') },
  ],
};

const U12: Unit = {
  id: 'english-g-word-parts',
  title: B('Woorddele', 'Word parts'),
  blurb: B('Bou nuwe woorde met klein stukkies', 'Build new words with small bits: un-, re-, -ful, -ing'),
  pic: 'brick',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'English Home Language', topic: 'Phonics: Word endings -ing and -ed' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Phonics: Prefixes and suffixes; syllables' }],
  pages: [
    pg('Word endings -ing and -ed', 'Words can grow. Play and ing make playing. It is happening now. Play and ed make played. It is finished.', 'basketball'),
    pg('Word beginnings un- and re-', 'un- means not. Happy and un make unhappy: not happy. re- means again. Do and re make redo: do it again.', 'brick', 'Unhappiness has three parts: un, happy and ness.', BRICKS),
    pg('More endings', '-ful means full of. Care and ful make careful. -ness makes a naming word: kind and ness make kindness. -ly tells how: slow and ly make slowly.', 'smiling-face-with-smiling-eyes'),
    pg('Clap the beats', 'Every word has beats. We call them parts. Clap them out. Re-mem-ber has three parts. Baby has two.', 'baby', 'Clap and count: it helps you spell long words.'),
  ],
  asks: [
    k(1, 'Add ing to play. Which word?', 'playing', ['played', 'plays', 'plaing'], 'Play and ing make playing.', 'basketball'),
    k(1, 'What does un- mean?', 'not', ['again', 'full of', 'many'], 'un- means not.'),
    k(1, 'What does re- mean?', 'again', ['not', 'full of', 'small'], 're- means again.'),
    k(1, 'Add ed to jump. Which word?', 'jumped', ['jumping', 'jumpt', 'jumpd'], 'Jump and ed make jumped.'),
    k(2, 'Which word means not happy?', 'unhappy', ['rehappy', 'happyful', 'happyly'], 'un- means not.'),
    k(2, 'Which word means do again?', 'redo', ['unto', 'doful', 'doing'], 're- means again.'),
    k(2, 'Care and ful make which word?', 'careful', ['carely', 'careness', 'recare'], 'Care and ful make careful.'),
    k(2, 'Kind and ness make which word?', 'kindness', ['kindful', 'unkind', 'kinded'], 'Kind and ness make kindness.'),
    k(2, 'Slow and ly make which word?', 'slowly', ['slowful', 'reslow', 'unslow'], 'Slow and ly make slowly.'),
    k(3, 'How many parts in re-mem-ber?', 'three', ['two', 'four', 'one'], 'Clap it: re, mem, ber.', 'hand-with-fingers-splayed'),
    k(3, 'How many claps in baby?', 'two', ['one', 'three', 'four'], 'Ba-by has two parts.', 'baby'),
    k(3, 'Which word has two parts?', 'apple', ['sun', 'banana', 'elephant'], 'Ap-ple has two parts.'),
    k(3, 'What does careful mean?', 'full of care', ['without care', 'care again', 'a little care'], '-ful means full of.'),
    k(3, 'Which word means not kind?', 'unkind', ['kindly', 'kindness', 'rekind'], 'un- means not.'),
    k(4, 'How many claps in unhappy?', 'three', ['two', 'four', 'one'], 'Un-hap-py has three parts.'),
    k(4, 'Which word means wrap again?', 'rewrap', ['unwrap', 'wrapful', 'wrapness'], 're- means again.'),
    k(4, 'Which word has a beginning bit and an ending bit?', 'unhelpful', ['helpful', 'unhappy', 'replay'], 'Un, help and ful: a bit at each side.'),
    k(5, 'What does unhelpful mean?', 'not helpful', ['helpful again', 'very helpful', 'full of help'], 'un- means not, so not full of help.'),
  ],
};

// ───────────────────────── Unit 13: sight words, Grade 1 ─────────────────────────

const U13: Unit = {
  id: 'english-g-sight-1',
  title: B('Kykwoorde, Graad 1', 'Sight words, Grade 1'),
  blurb: B('Woorde wat jy sommer net ken', 'Little words you can know at a glance'),
  pic: 'open-book',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }],
  pages: [
    pg('Sight words', 'Some words we see again and again. We learn to know them at a glance. They are called sight words.', 'eyes'),
    pg('Words to know', 'The, a, and, to, I, is, it, in. Say each word. Look at each word. Find them in a book.', 'open-book', 'The word the is the most used word in English.'),
    pg('More words to know', 'He, she, we, you, was, said, like, see, look, go, my, me. Said does not sound the way it looks. Learn it by heart.', 'books'),
  ],
  asks: [
    k(1, 'Which word says the?', 'the', ['he', 'they', 'then'], 'T, h, e: the.'),
    k(1, 'Which word says and?', 'and', ['end', 'an', 'add'], 'A, n, d: and.'),
    k(1, 'Which word says said?', 'said', ['sad', 'say', 'sand'], 'S, a, i, d: said.'),
    k(1, 'Which word says look?', 'look', ['lock', 'book', 'took'], 'L, o, o, k: look.'),
    k(2, 'Mia is a girl. ___ is kind.', 'She', ['He', 'We', 'It'], 'We say she for a girl.'),
    k(2, 'I ___ my gran.', 'like', ['the', 'and', 'in'], 'I like my gran.'),
    k(2, 'I can ___ a bird.', 'see', ['the', 'and', 'is'], 'I can see a bird.', 'bird'),
    k(2, 'The cat ___ on the mat.', 'was', ['we', 'me', 'my'], 'The cat was on the mat.', 'cat-face'),
    k(2, 'Which word says my?', 'my', ['me', 'may', 'by'], 'M, y: my.'),
    k(3, 'Put the words in order: dog the is big.', 'The dog is big.', ['Dog the big is.', 'Big the is dog.', 'Is big dog the.'], 'A sentence starts with The.', 'dog-face'),
    k(3, 'Which sentence is right?', 'She said hello.', ['She sed hello.', 'Shee said hello.', 'She sayed hello.'], 'Said is spelt s, a, i, d.'),
    k(3, 'Which word has two letters?', 'me', ['the', 'said', 'like'], 'M and e: two letters.'),
    k(3, 'Which word has four letters?', 'like', ['the', 'go', 'me'], 'L, i, k, e: four letters.'),
    k(3, 'Which word joins cat and dog?', 'and', ['the', 'is', 'to'], 'Cat and dog.', 'cat-face'),
    k(4, 'Which sentence is right?', 'We like to see the dog.', ['We lik to se the dog.', 'We like too see the dog.', 'We like to see da dog.'], 'All the sight words are spelt right.'),
    k(4, 'Which word is spelt wrong?', 'sed', ['said', 'look', 'like'], 'Said has an i in it.'),
    k(4, 'You and I go to the park. ___ go.', 'We', ['He', 'She', 'It'], 'We means you and me.'),
    k(5, 'Which sentence is spelt right?', 'I said she was in.', ['I sed she was in.', 'I said she wass in.', 'I said shee was in.'], 'Every word is spelt right.'),
  ],
};

// ───────────────────────── Unit 14: sight words, Grade 2 ─────────────────────────

const U14: Unit = {
  id: 'english-g-sight-2',
  title: B('Kykwoorde, Graad 2', 'Sight words, Grade 2'),
  blurb: B('Meer woorde wat jy op sig moet ken', 'More words to know at a glance: were, they, because'),
  pic: 'books',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }],
  pages: [
    pg('New sight words', 'Here are some more. They, were, was, are, have, from, what, when, there, their. Say them. Spell them.', 'speaking-head'),
    pg('More tricky ones', 'One, two, would, could, been, because, again. Some are spelt in a strange way. Look at the letters.', 'books', 'Said and again are not spelt the way they sound.'),
    pg('Was and were', 'One thing: it was. Many things: they were. The dog was happy. The dogs were happy.', 'dog-face'),
  ],
  asks: [
    k(1, 'Which word says they?', 'they', ['them', 'then', 'the'], 'T, h, e, y: they.'),
    k(1, 'Which word says were?', 'were', ['where', 'wire', 'was'], 'W, e, r, e: were.'),
    k(1, 'Which word says because?', 'because', ['becuase', 'becase', 'becose'], 'B, e, c, a, u, s, e.'),
    k(1, 'Which word says again?', 'again', ['agin', 'againe', 'agane'], 'A, g, a, i, n: again.'),
    k(2, 'They ___ happy.', 'were', ['was', 'is', 'am'], 'We say were for many.'),
    k(2, 'The dog ___ happy.', 'was', ['were', 'are', 'they'], 'We say was for one.', 'dog-face'),
    k(2, 'I ___ a red ball.', 'have', ['from', 'what', 'there'], 'I have a red ball.'),
    k(2, 'I got a gift ___ my gran.', 'from', ['are', 'been', 'were'], 'A gift from my gran.'),
    k(2, '___ is your name?', 'What', ['When', 'There', 'Their'], 'What is your name?'),
    k(3, 'Which sentence is right?', 'They were at home.', ['They was at home.', 'They is at home.', 'Them were at home.'], 'They goes with were.', 'house'),
    k(3, 'I have ___ eyes.', 'two', ['one', 'from', 'there'], 'We have two eyes.', 'eye'),
    k(3, '___ are two cats.', 'There', ['Their', 'Then', 'The'], 'There are: how many are there.', 'cat-face'),
    k(3, 'The children took ___ bags.', 'their', ['there', 'then', 'they'], 'Their means it belongs to them.', 'backpack'),
    k(3, 'Please say it ___.', 'again', ['are', 'been', 'from'], 'Say it again.'),
    k(4, 'Which sentence is right?', 'I would like a drink.', ['I wood like a drink.', 'I would lik a drink.', 'I wuld like a drink.'], 'Would has an l in it.', 'water-wave'),
    k(4, 'Have you ___ to the shop?', 'been', ['bin', 'bean', 'be'], 'Been: b, e, e, n.'),
    k(4, 'Which pair is right?', 'they are', ['they is', 'they am', 'they be'], 'They goes with are.'),
    k(5, 'Which sentence is right?', 'We were there when the bus came.', ['We was there when the bus came.', 'We were their when the bus came.', 'We were there wen the bus came.'], 'Every word is right.', 'bus'),
  ],
};

// ───────────────────────── Unit 15: sight words, Grade 3 ─────────────────────────

const U15: Unit = {
  id: 'english-g-sight-3',
  title: B('Kykwoorde, Graad 3', 'Sight words, Grade 3'),
  blurb: B('Moeilike woorde soos friend, people en through', 'Tricky words like friend, people and through'),
  pic: 'star',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Reading: Sight vocabulary (high-frequency words)' }],
  pages: [
    pg('Tricky words', 'Some words are spelt in odd ways. Friend. People. Laugh. Look at the letters. Say them slowly.', 'face-with-tears-of-joy'),
    pg('More tricky words', 'Always, another, around, together, answer, whole. Which part is hard? Learn that part by heart.', 'star', 'The gh in laugh sounds like f.'),
    pg('Look, say, cover, write', 'Look at the word. Say it. Cover it up. Write it. Check it. Do this for each word.', 'writing-hand'),
  ],
  asks: [
    k(1, 'Which word says friend?', 'friend', ['freind', 'frend', 'fiend'], 'F, r, i, e, n, d.'),
    k(1, 'Which word says people?', 'people', ['peple', 'peeple', 'pepole'], 'P, e, o, p, l, e.'),
    k(1, 'Which word says laugh?', 'laugh', ['laf', 'lauf', 'larf'], 'L, a, u, g, h.'),
    k(1, 'Which word says always?', 'always', ['allways', 'alwayz', 'olways'], 'A, l, w, a, y, s.'),
    k(2, 'Ha ha! I like to ___.', 'laugh', ['answer', 'whole', 'around'], 'We laugh when it is funny.', 'face-with-tears-of-joy'),
    k(2, 'A ___ plays with you.', 'friend', ['through', 'enough', 'which'], 'A friend plays with you.'),
    k(2, 'Many ___ live in our town.', 'people', ['thought', 'always', 'though'], 'Many people.', 'family-man-woman-girl-boy'),
    k(2, 'We went ___ the tunnel.', 'through', ['thought', 'though', 'enough'], 'Through: in one side, out the other.'),
    k(2, 'I know the ___ to the question.', 'answer', ['around', 'another', 'people'], 'An answer to a question.'),
    k(3, 'Which sentence is right?', 'We play together.', ['We play togeather.', 'We play togethar.', 'We play toghether.'], 'To, get, her.'),
    k(3, 'I have eaten ___.', 'enough', ['enuf', 'enogh', 'inough'], 'Enough ends in ough.'),
    k(3, 'Can I have ___ sweet?', 'another', ['anuther', 'a nother', 'anothr'], 'Another is one word.', 'candy'),
    k(3, 'Which word means all of it?', 'whole', ['which', 'through', 'though'], 'The whole pie is all of it.', 'pie'),
    k(3, 'Which word has gh in it?', 'laugh', ['people', 'friend', 'always'], 'Laugh ends in gh.'),
    k(4, 'Which word begins with th and ends with ought?', 'thought', ['though', 'through', 'tough'], 'Th, ought.', 'thinking-face'),
    k(4, 'Which sentence is right?', 'I always read with my friend.', ['I allways read with my friend.', 'I always read with my freind.', 'I always red with my friend.'], 'Always and friend are spelt right.', 'books'),
    k(4, 'Which word has the letters ie?', 'friend', ['people', 'around', 'whole'], 'Fr-ie-nd.'),
    k(5, 'Which sentence is right?', 'Which people came through the door?', ['Wich people came through the door?', 'Which peeple came through the door?', 'Which people came thru the door?'], 'All the words are spelt right.'),
  ],
};

// ───────────────────────── Unit 16: spelling, Grade 1 ─────────────────────────

const U16: Unit = {
  id: 'english-g-spelling-1',
  title: B('Spelling, Graad 1', 'Spelling, Grade 1'),
  blurb: B('Sê die klanke en skryf die woord', 'Say the sounds, then write the word'),
  pic: 'writing-hand',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'English Home Language', topic: 'Spelling: ten words a week from phonics' }],
  pages: [
    pg('Say the sounds', 'Say a word slowly. c, a, t. Write a letter for each sound. That spells cat.', 'cat-face'),
    pg('Word families', 'Words in a family end the same. cat, hat, mat. hen, pen, ten. We change only the first sound.', 'books', 'Cat, hat and mat are in the same family.'),
    pg('Check it', 'Read your word. Does it look right? Does it sound right? Fix it if not.', 'magnifying-glass-tilted-left'),
  ],
  asks: [
    k(1, 'Which is the right spelling?', 'cat', ['kat', 'cet', 'cta'], 'c, a, t: cat.', 'cat-face'),
    k(1, 'Which is the right spelling?', 'dog', ['dug', 'dok', 'gdo'], 'd, o, g: dog.', 'dog-face'),
    k(1, 'Which is the right spelling?', 'sun', ['son', 'sunn', 'zun'], 's, u, n: sun.', 'sun'),
    k(1, 'Which is the right spelling?', 'fish', ['fich', 'fis', 'fsih'], 'f, i, sh: fish.', 'fish'),
    k(2, 'Which is the right spelling?', 'pig', ['peg', 'pug', 'big'], 'p, i, g: pig.', 'pig-face'),
    k(2, 'Which is the right spelling?', 'hen', ['han', 'hin', 'hun'], 'h, e, n: hen.', 'chicken'),
    k(2, 'Which is the right spelling?', 'bed', ['bad', 'bid', 'bud'], 'b, e, d: bed.', 'bed'),
    k(2, 'Which is the right spelling?', 'ship', ['chip', 'sip', 'shep'], 'sh, i, p: ship.', 'ship'),
    k(2, 'Which is the right spelling?', 'frog', ['fog', 'frag', 'frok'], 'fr, o, g: frog.', 'frog'),
    k(3, 'Which word is in the at family?', 'bat', ['ben', 'bit', 'bun'], 'Bat ends in at.'),
    k(3, 'Which word rhymes with pen?', 'ten', ['pan', 'pin', 'pun'], 'Pen and ten end the same.'),
    k(3, 'Which word rhymes with hot?', 'pot', ['hat', 'hit', 'hut'], 'Hot and pot end the same.'),
    k(3, 'Change the h in hat to c. New word?', 'cat', ['hot', 'cot', 'cap'], 'Hat becomes cat.'),
    k(3, 'Which word ends with sh?', 'fish', ['fan', 'frog', 'thin'], 'Fi-sh ends with sh.'),
    k(4, 'Which word is spelt wrong?', 'stik', ['stick', 'spot', 'plum'], 'Stick ends with ck.'),
    k(4, 'Which word has the ch sound?', 'chip', ['ship', 'thin', 'fish'], 'ch, i, p: chip.'),
    k(4, 'Which word begins with fr?', 'frog', ['flag', 'drip', 'stop'], 'fr, o, g.'),
    k(5, 'Which sentence is spelt right?', 'I see a big dog.', ['I se a big dog.', 'I see a bigg dog.', 'I see a big dug.'], 'Every word is spelt right.', 'dog-face'),
  ],
};

// ───────────────────────── Unit 17: spelling, Grade 2 ─────────────────────────

const U17: Unit = {
  id: 'english-g-spelling-2',
  title: B('Spelling, Graad 2', 'Spelling, Grade 2'),
  blurb: B('Letterpatrone soos wh, tch, silent e en ar', 'Letter patterns: wh, tch, silent e, ai, oy, ar, or'),
  pic: 'memo',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'English Home Language', topic: 'Spelling: ten words a week from phonics and sight words' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Spelling: ten words a week from phonics and sight words' }],
  pages: [
    pg('Patterns in words', 'Words with the same sound often share letters. when, why, what, wheel all start with wh.', 'memo'),
    pg('Silent e and pairs', 'Silent e: cake, tape, time, note, hope, bike. Pairs: rain, tail, boat, goat, boy, toy, coin, play, day.', 'birthday-cake', 'Silent e makes the vowel say its name.'),
    pg('Endings to know', 'catch, fetch, itch. doll, fuss, buzz. car, farm. fern, shirt. short. church.', 'church'),
  ],
  asks: [
    k(1, 'Which is the right spelling?', 'boat', ['bote', 'boet', 'bowt'], 'b, oa, t: boat.', 'sailboat'),
    k(1, 'Which is the right spelling?', 'cake', ['kake', 'caik', 'cak'], 'c, a, k, e: cake.', 'birthday-cake'),
    k(1, 'Which is the right spelling?', 'rain', ['rane', 'rayn', 'rian'], 'r, ai, n: rain.', 'cloud-with-rain'),
    k(1, 'Which is the right spelling?', 'car', ['kar', 'cer', 'cur'], 'c, ar: car.', 'automobile'),
    k(2, 'Which is the right spelling?', 'bell', ['bel', 'bele', 'belll'], 'Bell ends with ll.', 'bell'),
    k(2, 'A bee goes ___.', 'buzz', ['bus', 'buz', 'buss'], 'Buzz ends with zz.', 'honeybee'),
    k(2, 'Which is the right spelling?', 'shirt', ['shurt', 'sheart', 'shert'], 'sh, ir, t: shirt.', 't-shirt'),
    k(2, 'Which is the right spelling?', 'toy', ['toi', 'tloy', 'tou'], 't, oy: toy.', 'teddy-bear'),
    k(2, 'Which is the right spelling?', 'church', ['chirch', 'chorch', 'churhc'], 'ch, ur, ch: church.', 'church'),
    k(3, 'Which word has a silent e?', 'cake', ['cat', 'cup', 'car'], 'Cake ends with a silent e.'),
    k(3, 'Which word starts with wh?', 'when', ['went', 'then', 'wet'], 'wh, e, n: when.'),
    k(3, 'Which word ends with tch?', 'catch', ['cat', 'cap', 'cash'], 'Ca-tch ends with tch.'),
    k(3, 'Add e to hop. New word?', 'hope', ['hops', 'hoep', 'hopp'], 'Hop and e make hope.'),
    k(3, 'Which word has the letters oi?', 'coin', ['boat', 'boy', 'goat'], 'c, oi, n: coin.', 'coin'),
    k(4, 'Which word has the ar sound?', 'farm', ['fern', 'fur', 'for'], 'f, ar, m: farm.'),
    k(4, 'Which word has the or sound?', 'short', ['shirt', 'farm', 'church'], 'sh, or, t: short.'),
    k(4, 'Which word sounds like fern in the middle?', 'shirt', ['farm', 'short', 'coin'], 'er, ir and ur sound the same.'),
    k(5, 'Which sentence is spelt right?', 'I will catch the ball when you throw it.', ['I will cach the ball when you throw it.', 'I will catch the ball wen you throw it.', 'I will catch the bal when you throw it.'], 'Every word is spelt right.', 'basketball'),
  ],
};

// ───────────────────────── Unit 18: spelling, Grade 3 ─────────────────────────

const U18: Unit = {
  id: 'english-g-spelling-3',
  title: B('Spelling, Graad 3', 'Spelling, Grade 3'),
  blurb: B('Stilletters, ph, gh en harde en sagte c en g', 'Silent letters, ph, gh, and hard and soft c and g'),
  pic: 'sparkles',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'English Home Language', topic: 'Spelling: formal spelling programme' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Spelling: formal spelling programme' }],
  pages: [
    pg('Silent letters', 'Some letters make no sound. knee, knit, write, comb, half, hour. The k, w, b, l and h are quiet.', 'see-no-evil-monkey', 'The k in knee was once said out loud.'),
    pg('Different spellings', 'ph says f in phone and elephant. gh says f in laugh. igh says eye in high and night. aw is in draw. ow is in cow and ou is in found.', 'elephant'),
    pg('Soft and hard', 'c and g can be soft: city, cent, giant, gem. They say s and j. They can be hard: cat, goat.', 'gem-stone'),
    pg('Beginnings and endings', 'unhappy, redo, careful, kindness. Look for the small bits. Say them and spell them.', 'brick'),
  ],
  asks: [
    k(1, 'Which is the right spelling?', 'elephant', ['elefant', 'elephent', 'elephnat'], 'Ele-ph-ant: ph says f.', 'elephant'),
    k(1, 'Which is the right spelling?', 'phone', ['fone', 'foan', 'phon'], 'ph, o, n, e: phone.', 'telephone'),
    k(1, 'Which is the right spelling?', 'night', ['nite', 'nigt', 'niht'], 'n, igh, t: night.', 'crescent-moon'),
    k(1, 'An ___ has sixty minutes.', 'hour', ['our', 'owr', 'hoor'], 'Hour starts with a silent h.', 'hourglass-done'),
    k(2, 'Which letter is silent in write?', 'w', ['r', 'i', 't'], 'We do not say the w.'),
    k(2, 'Which letter is silent in comb?', 'b', ['c', 'o', 'm'], 'We do not say the b.'),
    k(2, 'Which letter is silent in knit?', 'k', ['n', 'i', 't'], 'We do not say the k.'),
    k(2, 'Which word starts like sit?', 'city', ['cat', 'cow', 'cup'], 'Soft c says s.'),
    k(2, 'Add un to happy. New word?', 'unhappy', ['rehappy', 'happyun', 'unhapy'], 'Un and happy make unhappy.'),
    k(3, 'Which word has ph saying f?', 'elephant', ['people', 'hippo', 'hello'], 'Ele-ph-ant.', 'elephant'),
    k(3, 'Which word rhymes with light?', 'night', ['neat', 'lot', 'late'], 'Light and night end the same.'),
    k(3, 'Which word has the aw spelling?', 'draw', ['day', 'cow', 'dew'], 'dr, aw: draw.'),
    k(3, 'Which word starts like jam?', 'giant', ['goat', 'gate', 'gum'], 'Soft g says j.'),
    k(3, 'Add ful to care. New word?', 'careful', ['careness', 'carely', 'carful'], 'Care and ful make careful.'),
    k(4, 'Which word has no silent letter?', 'cat', ['know', 'half', 'hour'], 'We say every letter in cat.', 'cat-face'),
    k(4, 'A horse makes a loud ___.', 'neigh', ['nay', 'nae', 'naigh'], 'Neigh is the sound of a horse.', 'horse'),
    k(4, 'Which word has the same ow sound as cow?', 'found', ['show', 'boat', 'saw'], 'Found and cow say ow.'),
    k(5, 'Which sentence is spelt right?', 'He caught the ball.', ['He cort the ball.', 'He caut the ball.', 'He cawght the ball.'], 'Caught has augh in it.', 'basketball'),
  ],
};

// ───────────────────────── Unit 19: word themes ─────────────────────────

const U19: Unit = {
  id: 'english-g-word-themes',
  title: B('Woordtemas', 'Word themes'),
  blurb: B('Groepeer woorde: kos, diere, klere, weer en meer', 'Sort words into sets: food, animals, clothes, weather and more'),
  pic: 'shopping-bags',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'English Home Language', topic: 'Writing: Word lists and word banks by theme' }, { grade: 2, term: 1, subject: 'English Home Language', topic: 'Writing: Personal dictionary and word lists' }],
  pages: [
    pg('Words in sets', 'Words about the same thing make a theme. Food is a theme. Animals is a theme. We can make a list for each theme.', 'shopping-bags'),
    pg('Food and animals', 'Food: bread, mango, carrot, milk. Animals: lion, zebra, goat, frog. Which theme is each word in?', 'mango', 'The word braai comes from Afrikaans.'),
    pg('Clothes and weather', 'Clothes: shirt, sock, hat, jersey. Weather: sun, rain, wind, cloud. Things we wear. Things we see in the sky.', 'umbrella-with-rain-drops'),
    pg('Jobs and travel', 'Jobs: teacher, doctor, farmer. Travel: taxi, bus, train, bike. Which words are in your list?', 'taxi'),
  ],
  asks: [
    k(1, 'Which word is a food?', 'bread', ['shoe', 'chair', 'bus'], 'We eat bread.', 'bread'),
    k(1, 'Which word is an animal?', 'lion', ['spoon', 'hat', 'pencil'], 'A lion is an animal.', 'lion'),
    k(1, 'Which word is clothing?', 'jersey', ['carrot', 'taxi', 'rain'], 'We wear a jersey.', 't-shirt'),
    k(1, 'Which word is about weather?', 'rain', ['sock', 'goat', 'table'], 'Rain falls from clouds.', 'cloud-with-rain'),
    k(2, 'Which word is a way to travel?', 'taxi', ['tomato', 'teacher', 'towel'], 'A taxi takes us places.', 'taxi'),
    k(2, 'Which word is a job?', 'teacher', ['table', 'tooth', 'tea'], 'A teacher teaches.', 'teacher'),
    k(2, 'Which word is a place in town?', 'shop', ['shoe', 'sheep', 'shirt'], 'We buy things at a shop.', 'shopping-bags'),
    k(2, 'Which word is part of the body?', 'arm', ['bag', 'ant', 'apple'], 'An arm is part of you.', 'flexed-biceps'),
    k(2, 'Which word is a family member?', 'gran', ['goat', 'glass', 'grass'], 'A gran is in a family.', 'family-man-woman-girl-boy'),
    k(3, 'Which does not belong: apple, banana, mango, sock?', 'sock', ['apple', 'banana', 'mango'], 'A sock is not a food.', 'banana'),
    k(3, 'Which does not belong: lion, zebra, giraffe, bus?', 'bus', ['lion', 'zebra', 'giraffe'], 'A bus is not an animal.', 'lion'),
    k(3, 'Which does not belong: rain, wind, sun, shoe?', 'shoe', ['rain', 'wind', 'sun'], 'A shoe is not weather.', 'sun'),
    k(3, 'Which does not belong: doctor, nurse, farmer, ball?', 'ball', ['doctor', 'nurse', 'farmer'], 'A ball is not a job.', 'man-farmer'),
    k(3, 'Which does not belong: pencil, ruler, book, cow?', 'cow', ['pencil', 'ruler', 'book'], 'A cow is not a school thing.', 'pencil'),
    k(4, 'Which three are clothes?', 'shirt, sock, hat', ['shirt, plate, hat', 'sock, bed, hat', 'cap, bus, shirt'], 'We wear all three.', 'socks'),
    k(4, 'Bus, taxi, train and bike. Which theme?', 'travel', ['food', 'weather', 'body'], 'We use them to travel.', 'bus'),
    k(4, 'Hot, cold, windy and cloudy. Which theme?', 'weather', ['clothes', 'body', 'jobs'], 'They tell us about the weather.', 'thermometer'),
    k(5, 'Spoon, fork, plate and cup. Which name fits best?', 'things we eat with', ['things we wear', 'places in town', 'animals'], 'We use them when we eat.', 'fork-and-knife'),
  ],
};

// ───────────────────────── Unit 20: same and opposite ─────────────────────────

const U20: Unit = {
  id: 'english-g-same-opposite',
  title: B('Dieselfde en teenoorgestelde', 'Same and opposite words'),
  blurb: B('Woorde met dieselfde of teenoorgestelde betekenis', 'Words that mean the same, and words that mean the opposite'),
  pic: 'link',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'English Home Language', topic: 'Language Structure and Use: Synonyms and antonyms' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Phonics: Synonyms and antonyms' }],
  pages: [
    pg('Same meaning', 'Some words mean the same. Big and large. Happy and glad. They are called synonyms.', 'smiling-face-with-smiling-eyes'),
    pg('Opposites', 'Some words mean the opposite. Hot and cold. Up and down. They are called antonyms.', 'snowflake', 'Big has many friends: large, huge, giant.'),
    pg('Choose the right one', 'Ask: same or opposite? Quick means fast, the same. Slow is the opposite of quick.', 'thinking-face'),
  ],
  asks: [
    k(1, 'Which word means the same as big?', 'large', ['small', 'tiny', 'short'], 'Big and large mean the same.'),
    k(1, 'Which word means the same as glad?', 'happy', ['sad', 'angry', 'tired'], 'Glad and happy mean the same.', 'smiling-face-with-smiling-eyes'),
    k(1, 'What is the opposite of hot?', 'cold', ['wet', 'red', 'big'], 'Hot and cold are opposites.', 'snowflake'),
    k(1, 'What is the opposite of up?', 'down', ['over', 'in', 'on'], 'Up and down are opposites.'),
    k(2, 'Which word means the same as little?', 'small', ['tall', 'loud', 'fast'], 'Little and small mean the same.'),
    k(2, 'What is the opposite of early?', 'late', ['soon', 'first', 'quick'], 'Early and late are opposites.', 'alarm-clock'),
    k(2, 'What is the opposite of good?', 'bad', ['nice', 'kind', 'fine'], 'Good and bad are opposites.'),
    k(2, 'Which word means the same as quick?', 'fast', ['slow', 'soft', 'loud'], 'Quick and fast mean the same.', 'rocket'),
    k(2, 'What is the opposite of open?', 'shut', ['wide', 'door', 'broken'], 'Open and shut are opposites.'),
    k(3, 'Which pair means the same?', 'begin, start', ['hot, cold', 'up, down', 'big, small'], 'Begin and start mean the same.'),
    k(3, 'Which pair are opposites?', 'day, night', ['big, large', 'glad, happy', 'fast, quick'], 'Day and night are opposites.', 'sun'),
    k(3, 'Which is the odd one out: big, large, huge, tiny?', 'tiny', ['big', 'large', 'huge'], 'Tiny is the opposite of the others.'),
    k(3, 'Which is the odd one out: happy, glad, sad, cheerful?', 'sad', ['happy', 'glad', 'cheerful'], 'Sad is the opposite of the others.'),
    k(3, 'Which word means the same as enormous?', 'huge', ['tiny', 'thin', 'soft'], 'Enormous and huge mean very big.', 'elephant'),
    k(4, 'The bag was not heavy. It was ___.', 'light', ['dark', 'long', 'round'], 'Light is the opposite of heavy.', 'backpack'),
    k(4, 'What is the opposite of whisper?', 'shout', ['talk', 'sing', 'hum'], 'We whisper softly and shout loudly.', 'loudspeaker'),
    k(4, 'Which pair does NOT mean the same?', 'tall, short', ['small, little', 'fast, quick', 'glad, happy'], 'Tall and short are opposites.'),
    k(5, 'Begin and start mean the same. What is the opposite of both?', 'finish', ['first', 'middle', 'open'], 'We finish what we start.'),
  ],
};

// ───────────────────────── Unit 21: sound-alike words ─────────────────────────

const U21: Unit = {
  id: 'english-g-sound-alikes',
  title: B('Woorde wat dieselfde klink', 'Words that sound alike'),
  blurb: B('Pair of pear? Hair of hare? Kies die regte woord', 'Pair or pear? Hair or hare? Pick the right word'),
  pic: 'pear',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'English Home Language', topic: 'Phonics: Homophones and words spelt the same' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Phonics: Words that sound the same but are spelt differently' }],
  pages: [
    pg('Same sound, new meaning', 'Some words sound the same but are spelt differently. A pear is a fruit. A pair is two things.', 'pear', 'Hare and hair sound the same, but one hops.'),
    pg('More pairs', 'Hair grows on your head. A hare is an animal. Sun is in the sky. Son is a boy in a family. See with your eyes. The sea is water.', 'rabbit'),
    pg('Same spelling', 'Some words are spelt the same, but mean two things. A fly can be an insect. Birds can fly. Read: now we say reed. Yesterday we say red.', 'bird'),
  ],
  asks: [
    k(1, 'Which word is the fruit?', 'pear', ['pair', 'pour', 'peer'], 'A pear is a fruit.', 'pear'),
    k(1, 'Which word is the animal?', 'hare', ['hair', 'her', 'hear'], 'A hare is an animal.', 'rabbit'),
    k(1, 'Which word sounds the same as sea?', 'see', ['sit', 'say', 'sew'], 'Sea and see sound the same.', 'water-wave'),
    k(1, 'Which word sounds the same as son?', 'sun', ['sin', 'sand', 'soon'], 'Son and sun sound the same.'),
    k(2, 'I have long brown ___.', 'hair', ['hare', 'here', 'heir'], 'Hair grows on your head.', 'girl'),
    k(2, 'The ___ hopped across the Karoo.', 'hare', ['hair', 'hear', 'her'], 'A hare is an animal.', 'rabbit'),
    k(2, 'I can ___ the sea.', 'see', ['sea', 'sew', 'saw'], 'We see with our eyes.', 'eye'),
    k(2, 'A ___ of shoes.', 'pair', ['pear', 'peer', 'pour'], 'A pair is two.', 'running-shoe'),
    k(2, 'The ___ is hot today.', 'sun', ['son', 'sin', 'sand'], 'The sun is in the sky.', 'sun'),
    k(3, 'She ___ a pear.', 'ate', ['eight', 'at', 'add'], 'Ate is the past of eat.', 'pear'),
    k(3, 'The sky is ___.', 'blue', ['blew', 'blow', 'bloom'], 'Blue is a colour.', 'blue-circle'),
    k(3, 'Which two words sound the same?', 'pair, pear', ['pair, pea', 'hare, hat', 'sea, say'], 'Pair and pear sound the same.'),
    k(3, 'Which two words sound the same?', 'sun, son', ['sun, sin', 'see, say', 'hair, hat'], 'Sun and son sound the same.'),
    k(3, 'Which sentence is right?', 'The hare ran fast.', ['The hair ran fast.', 'The hear ran fast.', 'The her ran fast.'], 'A hare can run. Hair cannot.', 'rabbit'),
    k(4, 'In Birds can fly, what does fly mean?', 'move in the air', ['an insect', 'a place', 'a colour'], 'Here fly is a doing word.', 'bird'),
    k(4, 'I read a book yesterday. How do we say read?', 'like red', ['like reed', 'like road', 'like rad'], 'The past read sounds like red.', 'open-book'),
    k(4, 'Which sentence is right?', 'She wore a pair of shoes.', ['She wore a pear of shoes.', 'She wore a pair of shoos.', 'She wore a pare of shoes.'], 'A pair is two.', 'running-shoe'),
    k(5, 'Which sentence has all the right words?', 'I can see the sea and a pair of pears.', ['I can sea the see and a pear of pairs.', 'I can see the see and a pair of pairs.', 'I can sea the sea and a pear of pears.'], 'See is for eyes, sea is water, pair is two, pear is fruit.', 'pear'),
  ],
};

export const UNITS_ENGLISH22: Unit[] = [U12, U13, U14, U15, U16, U17, U18, U19, U20, U21];
