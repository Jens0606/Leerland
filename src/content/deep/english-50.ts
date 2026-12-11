// Deep course "english" (English Home Language, CAPS Gr 1-3), units 50+, ages 6-8 only: coverage gap-fill.
// Word study: syllables, short vowels, beginning and end sounds, oi/ow/aw, word building, compound words.
import { B, type Ask, type Both, type CapsRef, type Diagram, type Page, type Unit } from './kit';

// The lesson language is English only: the same English text fills both the `af` and `en` fields.
const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why, picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
/** a diagram: svg and parts [id, x, y, name, info] */
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: T(name), info: T(info) })),
});
const S = 'stroke="#333" stroke-width="2"';
const EN = 'English Home Language';
const cap = (grade: number, term: CapsRef['term'], topic: string): CapsRef => ({ grade, term, subject: EN, topic });

// ───────────────────────── syllables ─────────────────────────

const BEATS: Diagram = dg(
  `
<rect x="20" y="110" width="110" height="90" rx="12" fill="#ffd9d9" ${S}/>
<rect x="145" y="110" width="110" height="90" rx="12" fill="#fff1b8" ${S}/>
<rect x="270" y="110" width="110" height="90" rx="12" fill="#cfe8f7" ${S}/>
<g fill="#ffcf9f" ${S}>
<ellipse cx="66" cy="80" rx="9" ry="16" transform="rotate(-25 66 80)"/><ellipse cx="84" cy="80" rx="9" ry="16" transform="rotate(25 84 80)"/>
<ellipse cx="191" cy="80" rx="9" ry="16" transform="rotate(-25 191 80)"/><ellipse cx="209" cy="80" rx="9" ry="16" transform="rotate(25 209 80)"/>
<ellipse cx="316" cy="80" rx="9" ry="16" transform="rotate(-25 316 80)"/><ellipse cx="334" cy="80" rx="9" ry="16" transform="rotate(25 334 80)"/>
</g>
<path d="M75 52 v-12 M55 58 l-9 -8 M95 58 l9 -8 M200 52 v-12 M180 58 l-9 -8 M220 58 l9 -8 M325 52 v-12 M305 58 l-9 -8 M345 58 l9 -8" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<circle cx="75" cy="170" r="16" fill="#e8743b" ${S}/><circle cx="200" cy="170" r="16" fill="#e8743b" ${S}/><circle cx="325" cy="170" r="16" fill="#e8743b" ${S}/>
<path d="M75 230 v-12 M200 230 v-12 M325 230 v-12" stroke="#333" stroke-width="3"/>
<path d="M75 232 h250" fill="none" stroke="#333" stroke-width="3"/>`,
  [
    ['but', 75, 135, 'but', 'The first beat. One clap.'],
    ['ter', 200, 135, 'ter', 'The second beat. Two claps.'],
    ['fly', 325, 135, 'fly', 'The third beat. Three claps in all.'],
  ],
);

const SYLLABLES: Unit = {
  id: 'english-g-syllables',
  title: B('Klap die lettergrepe', 'Clap the syllables'),
  blurb: B('Elke woord het klappe. Hoeveel hoor jy?', 'Every word has beats. How many can you hear?'),
  pic: 'clapping-hands',
  ages: ['6-8'],
  caps: [cap(0, 2, 'Phonological awareness: syllables by clapping'), cap(3, 1, 'Phonics: dividing words into syllables'), cap(3, 4, 'Phonics: syllables (re-mem-ber)')],
  pages: [
    pg('Clap a word', 'Say a word and clap. Each clap is a syllable. Cat has one clap. Ta-ble has two claps.', { pic: 'clapping-hands', fun: 'Your chin drops once for each syllable.' }),
    pg('More claps', 'Ba-na-na has three claps. El-e-phant has three claps. Wa-ter-mel-on has four claps.', { pic: 'banana' }),
    pg('Butterfly', 'Tap the three beats in but-ter-fly. One clap for each beat.', { diagram: BEATS }),
    pg('Double letters', 'Split a word with a double letter in the middle. Cut between the two letters. Rab-bit. But-ter.', { pic: 'rabbit' }),
  ],
  asks: [
    k(1, 'How many claps in cat?', '1', ['2', '3', '4'], 'Cat has one beat.', 'cat'),
    k(1, 'How many claps in table?', '2', ['1', '3', '4'], 'Ta-ble has two beats.'),
    k(1, 'How many claps in banana?', '3', ['1', '2', '4'], 'Ba-na-na has three beats.', 'banana'),
    k(1, 'What do we call one beat in a word?', 'syllable', ['sentence', 'paragraph', 'capital letter'], 'One beat is a syllable.'),
    k(2, 'Which word has one syllable?', 'frog', ['monkey', 'rabbit', 'zebra'], 'Frog has one beat.', 'frog'),
    k(2, 'Which word has two syllables?', 'rabbit', ['dog', 'sun', 'tree'], 'Rab-bit has two beats.', 'rabbit'),
    k(2, 'How many claps in elephant?', '3', ['1', '2', '4'], 'El-e-phant has three beats.', 'elephant'),
    k(2, 'How many claps in butterfly?', '3', ['2', '4', '1'], 'But-ter-fly has three beats.', 'butterfly'),
    k(2, 'Which word has three syllables?', 'banana', ['table', 'apple', 'pencil'], 'Ba-na-na has three beats.'),
    k(3, 'How many claps in watermelon?', '4', ['2', '3', '5'], 'Wa-ter-mel-on has four beats.', 'watermelon'),
    k(3, 'How do we split rabbit?', 'rab-bit', ['ra-bbit', 'rabb-it', 'r-abbit'], 'Cut between the double letters.'),
    k(3, 'How do we split butter?', 'but-ter', ['bu-tter', 'butt-er', 'b-utter'], 'Cut between the double letters.'),
    k(3, 'Every syllable has at least one ...', 'vowel', ['capital', 'number', 'full stop'], 'Each beat has a vowel sound.'),
    k(3, 'Which word has the same number of claps as window?', 'garden', ['tree', 'banana', 'elephant'], 'Win-dow and gar-den both have two.'),
    k(4, 'Which has more claps than butterfly?', 'watermelon', ['banana', 'strawberry', 'table'], 'Watermelon has four. Butterfly has three.'),
    k(4, 'Which pair has the same number of claps?', 'tiger and zebra', ['cat and rabbit', 'sun and flower', 'monkey and banana'], 'Ti-ger and ze-bra both have two.'),
    k(4, 'How many syllables in hippopotamus?', '5', ['3', '4', '6'], 'Hip-po-pot-a-mus has five beats.', 'hippopotamus'),
    k(5, 'Which word has four syllables?', 'television', ['strawberry', 'butterfly', 'elephant'], 'Tel-e-vi-sion has four beats.'),
  ],
};

// ───────────────────────── short vowels ─────────────────────────

const SHORT_VOWELS: Unit = {
  id: 'english-g-short-vowels',
  title: B('Kort klinkers in die middel', 'Short vowels in the middle'),
  blurb: B('Hoor die klinker in die middel van die woord.', 'Hear the vowel in the middle of the word.'),
  pic: 'pig',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Phonics: building short words with vowels'), cap(1, 2, 'Phonics: sound families (hot, hop, hob)'), cap(1, 3, 'Phonics: building three-letter words')],
  pages: [
    pg('Five short vowels', 'The vowels are a, e, i, o and u. Each has a short sound. a is in cat. e is in bed. i is in pig. o is in dog. u is in sun.', { pic: 'pig' }),
    pg('The middle sound', 'In a short word the vowel sits in the middle. Hat, hit, hot, hut. Only the middle changes. The word changes too.', { pic: 'hammer' }),
    pg('Listen for it', 'Say bed slowly. b, e, d. The middle says e. Say bug. b, u, g. The middle says u.', { pic: 'bug', fun: 'Every word has a vowel sound.' }),
  ],
  asks: [
    k(1, 'Which vowel is in the middle of cat?', 'a', ['e', 'i', 'o'], 'C-a-t has an a in the middle.', 'cat'),
    k(1, 'Which vowel is in the middle of pig?', 'i', ['a', 'o', 'u'], 'P-i-g has an i in the middle.', 'pig'),
    k(1, 'Which vowel is in the middle of dog?', 'o', ['a', 'e', 'u'], 'D-o-g has an o in the middle.', 'dog'),
    k(1, 'Which vowel is in the middle of sun?', 'u', ['a', 'e', 'i'], 'S-u-n has a u in the middle.', 'sun'),
    k(2, 'Which word has an e in the middle?', 'bed', ['bag', 'big', 'bug'], 'B-e-d has an e.', 'bed'),
    k(2, 'Which word has an o in the middle?', 'hot', ['hat', 'hit', 'hut'], 'H-o-t has an o.'),
    k(2, 'Which word has a u in the middle?', 'bus', ['bag', 'bit', 'box'], 'B-u-s has a u.', 'bus'),
    k(2, 'Change the a in cat to u. What word?', 'cut', ['cot', 'cit', 'cet'], 'C, u, t says cut.'),
    k(2, 'Change the i in pin to a. What word?', 'pan', ['pen', 'pun', 'pon'], 'P, a, n says pan.'),
    k(3, 'Which word has the same middle sound as bed?', 'red', ['rid', 'rod', 'rud'], 'Bed and red both have e.'),
    k(3, 'Which word has the same middle sound as sun?', 'cup', ['cap', 'cop', 'cat'], 'Sun and cup both have u.', 'sun'),
    k(3, 'Which word has the same middle sound as pig?', 'lid', ['lad', 'led', 'lot'], 'Pig and lid both have i.'),
    k(3, 'Which word is a small insect?', 'bug', ['bag', 'big', 'bog'], 'A bug has u in the middle.', 'bug'),
    k(3, 'Fill the vowel: p_t, a pet you keep.', 'e', ['a', 'i', 'u'], 'P, e, t says pet.'),
    k(4, 'Which word has a different middle sound?', 'dig', ['pot', 'hop', 'top'], 'Dig has i. The others have o.'),
    k(4, 'Which word does NOT have an a in the middle?', 'pen', ['map', 'fan', 'sad'], 'Pen has an e.'),
    k(4, 'Which word does NOT have a short u?', 'cap', ['bus', 'cup', 'mug'], 'Cap has an a.'),
    k(5, 'Which three words have the same middle sound?', 'hot, pot, dog', ['hot, pit, dog', 'hat, pot, dog', 'hot, pot, dig'], 'Hot, pot and dog all have o.'),
  ],
};

// ───────────────────────── first and last sounds ─────────────────────────

const FIRST_LAST: Unit = {
  id: 'english-g-first-last-sounds',
  title: B('Eerste en laaste klank', 'Beginning and ending sounds'),
  blurb: B('Waar begin die woord en waar eindig dit?', 'Where does the word start and where does it end?'),
  pic: 'ear',
  ages: ['6-8'],
  caps: [cap(1, 2, 'Phonics: beginning and end sounds'), cap(1, 4, 'Phonics: digraphs and blends at the end of words')],
  pages: [
    pg('The first sound', 'Every word begins with a sound. Fish begins with f. Sun begins with s. Say the word. Listen to the start.', { pic: 'fish' }),
    pg('The last sound', 'Every word ends with a sound too. Bus ends with s. Cat ends with t. Say the word. Listen to the end.', { pic: 'bus' }),
    pg('Same ending', 'Words with the same ending sound can rhyme. Cat and hat. Dog and log. Pen and ten.', { pic: 'cat', fun: 'Hat starts with h. Cat starts with c. Both end with at.' }),
  ],
  asks: [
    k(1, 'What is the first sound of fish?', 'f', ['s', 'm', 'b'], 'Fish begins with f.', 'fish'),
    k(1, 'What is the first sound of sun?', 's', ['f', 'm', 'n'], 'Sun begins with s.', 'sun'),
    k(1, 'What is the last sound of bus?', 's', ['b', 'u', 'z'], 'Bus ends with s.', 'bus'),
    k(1, 'What is the last sound of cat?', 't', ['c', 'a', 'p'], 'Cat ends with t.', 'cat'),
    k(2, 'What is the first sound of moon?', 'm', ['n', 'w', 'b'], 'Moon begins with m.', 'full-moon'),
    k(2, 'What is the last sound of dog?', 'g', ['d', 'o', 'b'], 'Dog ends with g.', 'dog'),
    k(2, 'Which word starts like pig?', 'pen', ['bed', 'tin', 'dog'], 'Pig and pen both start with p.', 'pig'),
    k(2, 'Which word ends like pot?', 'cat', ['pig', 'pen', 'pan'], 'Pot and cat both end with t.'),
    k(2, 'What is the first sound of ship?', 'sh', ['th', 'ch', 'st'], 'Sh is two letters, one sound.', 'ship'),
    k(3, 'Which word starts like chair?', 'chin', ['shop', 'ship', 'thin'], 'Chair and chin both start with ch.', 'chair'),
    k(3, 'Which word ends like fish?', 'dish', ['fist', 'fill', 'five'], 'Fish and dish both end with sh.'),
    k(3, 'Which word ends like hat?', 'bat', ['bag', 'bad', 'ban'], 'Hat and bat both end with t.'),
    k(3, 'Which word starts like frog?', 'fry', ['fog', 'fan', 'flag'], 'Frog and fry both start with fr.', 'frog'),
    k(3, 'Which word starts with the same sound as it ends?', 'dad', ['dog', 'mum', 'tin'], 'Dad starts with d and ends with d.'),
    k(4, 'Which word ends with the sound ng?', 'ring', ['rink', 'rind', 'rip'], 'Ring ends with ng.'),
    k(4, 'Which word begins with a blend?', 'drum', ['duck', 'dust', 'door'], 'Drum begins with dr.', 'drum'),
    k(4, 'Which word ends with a blend?', 'jump', ['jam', 'jet', 'jug'], 'Jump ends with mp.'),
    k(5, 'The first sound of ___ is the same as the last sound of bus.', 'sock', ['book', 'pig', 'ball'], 'Sock begins with s. Bus ends with s.'),
  ],
};

// ───────────────────────── oi, oy, ow, ou, aw, au ─────────────────────────

const DIPHTHONGS: Unit = {
  id: 'english-g-oi-ow-aw',
  title: B('oi, oy, ow, ou, aw en au', 'oi, oy, ow, ou, aw and au'),
  blurb: B('Watter letters maak die klank in koei en munt?', 'Which letters make the sound in cow and coin?'),
  pic: 'coin',
  ages: ['6-8'],
  caps: [cap(2, 2, 'Phonics: vowel digraphs'), cap(3, 2, 'Phonics: ow/ou and aw/au')],
  pages: [
    pg('oi and oy', 'The sound in coin and boy has two spellings. oi is in the middle: coin, oil. oy is at the end: boy, toy.', { pic: 'coin' }),
    pg('ow and ou', 'The sound in cow and house has two spellings. ow is often at the end: cow, now. ou is often in the middle: house, out.', { pic: 'cow' }),
    pg('aw and au', 'The sound in paw and sauce has two spellings. aw is often at the end: paw, saw. au is often in the middle: sauce, haul.', { pic: 'paw-prints' }),
  ],
  asks: [
    k(1, 'Which letters spell the sound in coin?', 'oi', ['ow', 'aw', 'ee'], 'Coin has oi.', 'coin'),
    k(1, 'Which letters spell the sound in cow?', 'ow', ['oi', 'aw', 'ai'], 'Cow has ow.', 'cow'),
    k(1, 'Which letters spell the sound in paw?', 'aw', ['ow', 'oy', 'ou'], 'Paw has aw.', 'paw-prints'),
    k(1, 'Which word has oy?', 'boy', ['bow', 'bay', 'bee'], 'B-oy says boy.', 'boy'),
    k(2, 'Which word has oi?', 'oil', ['owl', 'out', 'all'], 'O-i-l has oi.'),
    k(2, 'Which word has ou?', 'house', ['horse', 'hose', 'hoist'], 'House has ou.', 'house'),
    k(2, 'Which word has aw?', 'saw', ['say', 'sew', 'sat'], 'S-aw says saw.'),
    k(2, 'Which word has au?', 'sauce', ['sack', 'seat', 'soap'], 'S-au-ce has au.'),
    k(2, 'Which word has ow, like cow?', 'now', ['no', 'new', 'nap'], 'N-ow says now.'),
    k(3, 'Which spelling is right?', 'toy', ['toi', 'tou', 'taw'], 'Oy comes at the end.', 'teddy-bear'),
    k(3, 'Which spelling is right?', 'coin', ['coyn', 'cown', 'cawn'], 'Oi comes in the middle.', 'coin'),
    k(3, 'Which spelling is right for the dog\'s foot?', 'paw', ['pau', 'pow', 'poy'], 'Aw comes at the end.', 'paw-prints'),
    k(3, 'Which word rhymes with cow?', 'how', ['hot', 'hoe', 'hay'], 'Cow and how both end with ow.'),
    k(3, 'Which word rhymes with boy?', 'toy', ['two', 'tow', 'tie'], 'Boy and toy both end with oy.'),
    k(4, 'Which word does NOT have the sound in coin?', 'cow', ['boy', 'oil', 'toy'], 'Cow has ow, not oi or oy.'),
    k(4, 'Which word has the same sound as cow, but a different spelling?', 'out', ['oil', 'saw', 'toy'], 'Out has ou. Cow has ow.'),
    k(4, 'Which word has the same vowel pair as cloud?', 'mouth', ['moon', 'coat', 'cool'], 'Cloud and mouth both have ou.'),
    k(5, 'Which word needs au in the middle? s_ce (you put it on pasta)', 'sauce', ['sawce', 'soyce', 'souce'], 'Au comes in the middle of sauce.'),
  ],
};

// ───────────────────────── adding -ing and -ed ─────────────────────────

const WORD_BUILDING: Unit = {
  id: 'english-g-word-building',
  title: B('Voeg -ing en -ed by', 'Adding -ing and -ed'),
  blurb: B('Wanneer verdubbel ons die letter?', 'When do we double the letter?'),
  pic: 'building-construction',
  ages: ['6-8'],
  caps: [cap(2, 3, 'Phonics: -ing and -ed'), cap(3, 4, 'Phonics: suffixes and word-building techniques')],
  pages: [
    pg('Just add', 'Add ing for now. Add ed for the past. Jump, jumping, jumped. Walk, walking, walked.', { pic: 'running-shoe' }),
    pg('The silent e goes', 'If a word ends in e, drop the e for ing. Make, making. Bake, baking. For ed add just d. Bake, baked.', { pic: 'cupcake' }),
    pg('Double it', 'One vowel and one last letter? Double the last letter. Hop, hopping, hopped. Sit, sitting. Run, running.', { pic: 'rabbit' }),
    pg('y to i', 'If a word ends in a consonant and y, change y to i for ed. Cry, cried. Try, tried. Play stays: played.', { pic: 'crying-face' }),
  ],
  asks: [
    k(1, 'Add ing to jump. Which word?', 'jumping', ['jumpping', 'jumpeing', 'jumpin'], 'Just add ing.'),
    k(1, 'Add ed to walk. Which word?', 'walked', ['walkd', 'walkked', 'walkeed'], 'Just add ed.'),
    k(1, 'Add ing to play. Which word?', 'playing', ['playying', 'plaing', 'plaiing'], 'Just add ing.'),
    k(1, 'Which word is about now?', 'jumping', ['jumped', 'walked', 'played'], 'Ing words are about now.'),
    k(2, 'Add ing to make. Which word?', 'making', ['makeing', 'makking', 'makin'], 'Drop the e, add ing.'),
    k(2, 'Add ing to bake. Which word?', 'baking', ['bakeing', 'bakking', 'bakin'], 'Drop the e, add ing.'),
    k(2, 'Add ed to bake. Which word?', 'baked', ['bakeed', 'bakked', 'bakd'], 'The word has e. Add only d.'),
    k(2, 'Add ing to hop. Which word?', 'hopping', ['hoping', 'hopeing', 'hopin'], 'Double the p, then add ing.'),
    k(2, 'Add ed to hop. Which word?', 'hopped', ['hoped', 'hopd', 'hopeed'], 'Double the p, then add ed.'),
    k(3, 'Add ing to sit. Which word?', 'sitting', ['siting', 'siteing', 'sittin'], 'Sit has one vowel and one last letter. Double the t.'),
    k(3, 'Add ing to run. Which word?', 'running', ['runing', 'runeing', 'runnin'], 'Double the n, then add ing.'),
    k(3, 'Add ed to cry. Which word?', 'cried', ['cryed', 'cryd', 'criyed'], 'Change y to i, then add ed.', 'crying-face'),
    k(3, 'Add ed to try. Which word?', 'tried', ['tryed', 'trid', 'triied'], 'Change y to i, then add ed.'),
    k(3, 'Add ed to play. Which word?', 'played', ['plaied', 'plaed', 'plad'], 'A vowel comes before y. Keep the y.'),
    k(4, 'Which word is spelt right?', 'smiling', ['smileing', 'smilling', 'smilin'], 'Drop the silent e.'),
    k(4, 'Which word is spelt right?', 'stopped', ['stoped', 'stopd', 'stopeed'], 'Double the p, then add ed.'),
    k(4, 'Which word means wishing for something?', 'hoping', ['hopping', 'hopped', 'hopeing'], 'Hoping has one p. Hopping has two.'),
    k(5, 'Which word means he was jumping like a rabbit?', 'hopping', ['hoping', 'hopeing', 'hopen'], 'Hopping has two p letters.', 'rabbit'),
  ],
};

// ───────────────────────── compound words ─────────────────────────

const COMPOUNDS: Unit = {
  id: 'english-g-compound-words',
  title: B('Twee woorde in een', 'Two words in one'),
  blurb: B('Son plus blom is sonneblom!', 'Sun plus flower makes sunflower!'),
  pic: 'sunflower',
  ages: ['6-8'],
  caps: [cap(2, 4, 'Phonics: word-building (compound words)'), cap(3, 4, 'Phonics: prefixes, suffixes and word-building')],
  pages: [
    pg('Two words make one', 'Sun and flower make sunflower. Rain and bow make rainbow. A word made of two words is a compound word.', { pic: 'sunflower' }),
    pg('Split it up', 'We can split a compound word. Football is foot and ball. Toothbrush is tooth and brush. Look for two small words.', { pic: 'toothbrush' }),
    pg('What does it mean?', 'The new word often tells what it is. A bedroom is a room with a bed. A classroom is a room for a class.', { pic: 'house', fun: 'Butterfly is not butter that flies!' }),
  ],
  asks: [
    k(1, 'Sun and flower make which word?', 'sunflower', ['sunshine', 'flowerpot', 'sundown'], 'Sun + flower = sunflower.', 'sunflower'),
    k(1, 'Rain and bow make which word?', 'rainbow', ['raincoat', 'bowtie', 'rainfall'], 'Rain + bow = rainbow.', 'rainbow'),
    k(1, 'Foot and ball make which word?', 'football', ['footprint', 'ballgame', 'foothill'], 'Foot + ball = football.', 'soccer-ball'),
    k(1, 'A word made of two small words is a ...', 'compound word', ['plural word', 'silent letter', 'rhyming pair'], 'It is called a compound word.'),
    k(2, 'Tooth and brush make which word?', 'toothbrush', ['toothpaste', 'brushwood', 'toothache'], 'Tooth + brush = toothbrush.', 'toothbrush'),
    k(2, 'Which two words make bedroom?', 'bed and room', ['bad and rum', 'be and droom', 'bed and rim'], 'Bedroom = bed + room.', 'bed'),
    k(2, 'Which two words make cupboard?', 'cup and board', ['cap and bord', 'cu and pboard', 'cup and bored'], 'Cupboard = cup + board.'),
    k(2, 'Which word is a compound word?', 'sandpit', ['sandal', 'sandwich', 'sandy'], 'Sandpit = sand + pit.'),
    k(2, 'Which word is a compound word?', 'playground', ['player', 'playful', 'played'], 'Playground = play + ground.'),
    k(3, 'Home and work make which word?', 'homework', ['workhome', 'housework', 'homeless'], 'Home + work = homework.', 'books'),
    k(3, 'Which word is NOT a compound word?', 'rabbit', ['cupcake', 'pancake', 'snowman'], 'Rabbit is not two words.', 'rabbit'),
    k(3, 'Which two words make snowman?', 'snow and man', ['snap and men', 'sun and man', 'snow and mine'], 'Snowman = snow + man.', 'snowman'),
    k(3, 'A classroom is ...', 'a room for a class', ['a class in a room', 'a room with chairs only', 'a class of rooms'], 'The first word tells what the room is for.'),
    k(3, 'Which word is a compound word?', 'butterfly', ['beautiful', 'umbrella', 'dinosaur'], 'Butter + fly = butterfly.', 'butterfly'),
    k(4, 'Which pair makes a new word?', 'day + light', ['day + fly', 'light + the', 'sun + sun'], 'Daylight is a compound word.'),
    k(4, 'Take out the second word of airport. What is left?', 'air', ['port', 'ai', 'ort'], 'Airport = air + port.'),
    k(4, 'Which word has TWO small words, and one of them is an animal?', 'catfish', ['bedroom', 'cartwheel', 'dishcloth'], 'Catfish has cat and fish.'),
    k(5, 'Which compound word is a place to play?', 'playground', ['playmate', 'playtime', 'ballpoint'], 'Playground is a place where children play.'),
  ],
};

export const UNITS_ENGLISH50: Unit[] = [SYLLABLES, SHORT_VOWELS, FIRST_LAST, DIPHTHONGS, WORD_BUILDING, COMPOUNDS];
