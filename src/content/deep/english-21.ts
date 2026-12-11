// Deep course "english" (English Home Language, CAPS Gr 1-3), units 21-31, ages 6-8 only:
// the phonics units: letter sounds, blending, word families, blends, digraphs, double endings,
// vowel pairs, r-controlled vowels, silent e, one sound many spellings, tricky patterns.
// The lesson language is English only, so the same English text fills both the `af` and `en` fields.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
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

// ───────────────────────── Unit 21: letters and their sounds ─────────────────────────

const U21: Unit = {
  id: 'english-g-letter-sounds',
  title: B('Letters en hul klanke', 'Letters and their sounds'),
  blurb: B('Elke letter het ŉ klank. Ken jy die klinkers?', 'Every letter has a sound. Do you know the vowels?'),
  pic: 'input-latin-lowercase',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Phonics: Letter-sound knowledge of single letters' }, { grade: 1, term: 2, subject: 'English Home Language', topic: 'Phonics: Remaining single letters (vowels and consonants)' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Same letter, different sounds (hard and soft c and g)' }],
  pages: [
    pg('Letters make sounds', 'Every letter has a sound. The letter m says mmm, like moon. The letter s says sss, like sun. Say the sound, not the name.', { pic: 'full-moon', fun: 'The alphabet has 26 letters.' }),
    pg('Vowels', 'The letters a, e, i, o and u are called vowels. All the other letters are consonants. Every word has at least one vowel.', { pic: 'egg', fun: 'Egg starts with a vowel.' }),
    pg('Two sounds', 'Some letters have two sounds. The letter c is hard in cat and soft in city. The letter g is hard in gate and soft in giant.', { pic: 'giraffe' }),
  ],
  asks: [
    k(1, 'Which letter is a vowel?', 'e', ['b', 'm', 't'], 'The vowels are a, e, i, o and u.'),
    k(1, 'Which letter is a vowel?', 'o', ['l', 'h', 'c'], 'The vowels are a, e, i, o and u.'),
    k(1, 'Which letter does "hat" start with?', 'h', ['b', 't', 'a'], 'Hat starts with h.'),
    k(1, 'Which letter does "ball" start with?', 'b', ['d', 'p', 'h'], 'Ball starts with b.', 'soccer-ball'),
    k(2, 'Which word starts like "moon"?', 'mat', ['hat', 'cat', 'bat'], 'Moon and mat both start with m.', 'full-moon'),
    k(2, 'Which word starts like "sun"?', 'sock', ['hat', 'dog', 'map'], 'Sun and sock both start with s.', 'sun'),
    k(2, 'Which letter comes after b?', 'c', ['a', 'd', 'e'], 'The order is a, b, c, d.'),
    k(2, 'Which letter comes before m?', 'l', ['n', 'k', 'o'], 'The order is k, l, m, n.'),
    k(2, 'Which letter is a consonant?', 't', ['a', 'e', 'o'], 'Only a, e, i, o and u are vowels.'),
    k(2, 'How many vowels are there?', 'five', ['three', 'four', 'six'], 'a, e, i, o and u make five.'),
    k(2, 'Which word starts with a vowel?', 'egg', ['hat', 'pig', 'bus'], 'Egg starts with e, a vowel.', 'egg'),
    k(2, 'Which letter starts "octopus"?', 'o', ['a', 'u', 'c'], 'Octopus starts with o.', 'octopus'),
    k(3, 'Which word has a hard c, like "cat"?', 'cow', ['city', 'circle', 'cent'], 'Cow starts with the hard c sound.'),
    k(3, 'Which word has a soft c, like "city"?', 'cent', ['cap', 'cup', 'cut'], 'Cent starts with the soft c sound, like s.'),
    k(3, 'Which word has a soft g, like "giant"?', 'gem', ['gate', 'goat', 'game'], 'Gem starts with the soft g sound, like j.'),
    k(3, 'Which word has a hard g, like "gate"?', 'goat', ['giant', 'gem', 'giraffe'], 'Goat starts with the hard g sound.', 'goat'),
    k(3, 'Which letter has two sounds?', 'c', ['m', 'b', 't'], 'C is hard in cat and soft in city.'),
    k(4, 'Which word starts differently? cat, cup, city, cow', 'city', ['cat', 'cup', 'cow'], 'City starts with s. The others start with k.'),
    k(4, 'Which word starts with a vowel and ends with t?', 'ant', ['cat', 'egg', 'sun'], 'Ant starts with a and ends with t.', 'ant'),
    k(5, 'Which word starts with a soft g and ends with a vowel?', 'giraffe', ['goat', 'gem', 'gate'], 'Giraffe starts with soft g and ends with e.'),
  ],
};

// ───────────────────────── Unit 22: blend, break up and swap sounds ─────────────────────────

const U22: Unit = {
  id: 'english-g-blend-segment',
  title: B('Klanke saamvoeg en verwissel', 'Blend, break up and swap sounds'),
  blurb: B('Voeg klanke saam, breek woorde op en maak nuwe woorde.', 'Join sounds, break words up and make new words.'),
  pic: 'link',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Phonics: Blending, segmenting and substituting sounds' }, { grade: 1, term: 2, subject: 'English Home Language', topic: 'Phonics: Beginning and ending sounds; onset and rime' }],
  pages: [
    pg('Blend the sounds', 'Say the sounds c, a, t. Now say them fast, together. They make the word cat. This is called blending.', { pic: 'cat-face' }),
    pg('Break a word up', 'You can also go the other way. The word dog has three sounds: d, o, g. Break the word up to hear each sound.', { pic: 'dog-face' }),
    pg('Swap a sound', 'Change one sound and you get a new word. Take the h in hat and put b in its place. Now it says bat.', { pic: 'baseball', fun: 'Swapping one sound can turn a hop into a mop.' }),
  ],
  asks: [
    k(1, 'What word do c, a, t make?', 'cat', ['cut', 'cot', 'cap'], 'The sounds c, a, t blend to cat.', 'cat-face'),
    k(1, 'What word do d, o, g make?', 'dog', ['dig', 'dot', 'log'], 'The sounds d, o, g blend to dog.', 'dog-face'),
    k(1, 'What word do m, a, p make?', 'map', ['mat', 'mop', 'man'], 'The sounds m, a, p blend to map.'),
    k(1, 'What word do b, e, d make?', 'bed', ['bad', 'bud', 'bid'], 'The sounds b, e, d blend to bed.', 'bed'),
    k(2, 'How many sounds are in "sun"?', 'three', ['two', 'four', 'five'], 'Sun is s, u, n.', 'sun'),
    k(2, 'How many sounds are in "at"?', 'two', ['one', 'three', 'four'], 'At is a, t.'),
    k(2, 'What is the first sound of "fish"?', 'f', ['s', 'h', 'b'], 'Fish starts with f.', 'fish'),
    k(2, 'What is the last sound of "bus"?', 's', ['b', 'u', 'p'], 'Bus ends with s.', 'bus'),
    k(2, 'Join h and en. What word?', 'hen', ['hat', 'ten', 'hem'], 'h and en make hen.', 'chicken'),
    k(2, 'Join t and in. What word?', 'tin', ['ten', 'tan', 'pin'], 't and in make tin.'),
    k(2, 'Join p and an. What word?', 'pan', ['ban', 'pen', 'pin'], 'p and an make pan.'),
    k(3, 'Change the h in "hat" to b. What word?', 'bat', ['bit', 'bag', 'hit'], 'Hat becomes bat.'),
    k(3, 'Change the h in "hop" to m. What word?', 'mop', ['top', 'map', 'mob'], 'Hop becomes mop.'),
    k(3, 'Change the c in "cat" to r. What word?', 'rat', ['rot', 'cap', 'rut'], 'Cat becomes rat.', 'rat'),
    k(3, 'Take the s off "stop". What is left?', 'top', ['tip', 'pot', 'op'], 'Stop without s is top.'),
    k(3, 'Take the s off "spin". What is left?', 'pin', ['pan', 'sin', 'in'], 'Spin without s is pin.'),
    k(3, 'Change the last sound of "cap" to t.', 'cat', ['cut', 'cot', 'tap'], 'Cap becomes cat.'),
    k(3, 'Swap the a in "pan" for i.', 'pin', ['pen', 'pun', 'pit'], 'Pan becomes pin.'),
    k(4, 'Which word has four sounds?', 'stop', ['cat', 'hen', 'sun'], 'Stop is s, t, o, p.'),
    k(5, 'Change the m in "mop" to h, then the p to t.', 'hot', ['hop', 'mat', 'top'], 'Mop becomes hop, then hot.'),
  ],
};

// ───────────────────────── Unit 23: word families ─────────────────────────

const HOUSE = `
<polygon points="50,115 200,25 350,115" fill="#f6c6d4" ${S}/>
<rect x="75" y="115" width="250" height="150" fill="#ffe3a3" ${S}/>
<rect x="100" y="160" width="55" height="105" rx="6" fill="#cfe8f7" ${S}/>
<rect x="172" y="160" width="55" height="105" rx="6" fill="#d5ecc2" ${S}/>
<rect x="245" y="160" width="55" height="105" rx="6" fill="#e3d6f7" ${S}/>
<g fill="#333"><circle cx="146" cy="215" r="4"/><circle cx="218" cy="215" r="4"/><circle cx="291" cy="215" r="4"/></g>
<rect x="30" y="265" width="340" height="8" fill="#d5ecc2" ${S}/>
`;

const U23: Unit = {
  id: 'english-g-word-families',
  title: B('Woordfamilies', 'Word families'),
  blurb: B('Woorde wat eindig soos mekaar, soos cat, hat en mat.', 'Words that end the same: cat, hat and mat.'),
  pic: 'house',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'English Home Language', topic: 'Phonics: Word families (-at, -en, -ig, -og, -ug ...)' }],
  pages: [
    pg('The -at house', 'Words that end the same live in one word family. In the -at house live cat, hat, mat, bat and rat. They rhyme.', { diagram: dg(HOUSE, [['roof', 200, 78, 'The -at house', 'Every door is a word that ends in -at.'], ['d1', 128, 215, 'cat', 'c and at make cat.'], ['d2', 200, 215, 'hat', 'h and at make hat.'], ['d3', 272, 215, 'mat', 'm and at make mat.']]) }),
    pg('Make new words', 'Put a new first sound in front of the ending. Add f to -an and you get fan. Add r and you get ran. Add p and you get pan.', { pic: 'hand-with-fingers-splayed' }),
    pg('More families', 'The -am family has ham and jam. The -ag family has bag and rag. The -et family has pet and wet. The -ug family has bug and rug.', { pic: 'bug', fun: 'Words in a family always rhyme.' }),
  ],
  asks: [
    k(1, 'Which word is in the -at family?', 'hat', ['hot', 'hit', 'ham'], 'Hat ends in -at.'),
    k(1, 'Which word is in the -an family?', 'pan', ['pen', 'pin', 'pad'], 'Pan ends in -an.'),
    k(1, 'Which word is in the -am family?', 'ham', ['hum', 'him', 'hat'], 'Ham ends in -am.'),
    k(1, 'Which word is in the -ag family?', 'bag', ['big', 'bug', 'beg'], 'Bag ends in -ag.'),
    k(2, 'Add h to -at. What word?', 'hat', ['hot', 'hit', 'ham'], 'h and at make hat.'),
    k(2, 'Add f to -an. What word?', 'fan', ['fin', 'fun', 'fat'], 'f and an make fan.'),
    k(2, 'Add j to -am. What word?', 'jam', ['jab', 'jug', 'jet'], 'j and am make jam.'),
    k(2, 'Add r to -ag. What word?', 'rag', ['rug', 'rat', 'rig'], 'r and ag make rag.'),
    k(2, 'Which word rhymes with "cat"?', 'mat', ['cap', 'cut', 'can'], 'Cat and mat both end in -at.'),
    k(2, 'Which word rhymes with "man"?', 'fan', ['men', 'mat', 'map'], 'Man and fan both end in -an.'),
    k(2, 'The cat sat on the ...', 'mat', ['map', 'man', 'mad'], 'A cat can sit on a mat.', 'cat-face'),
    k(3, 'Which word rhymes with "bag"?', 'tag', ['bug', 'big', 'bat'], 'Bag and tag both end in -ag.'),
    k(3, 'Which word rhymes with "ram"?', 'ham', ['rim', 'run', 'rag'], 'Ram and ham both end in -am.'),
    k(3, 'Which word is in the -et family?', 'net', ['nut', 'not', 'nit'], 'Net ends in -et.'),
    k(3, 'Which word is in the -ot family?', 'pot', ['pet', 'pat', 'pit'], 'Pot ends in -ot.'),
    k(3, 'Which word is in the -ug family?', 'bug', ['bag', 'big', 'beg'], 'Bug ends in -ug.', 'bug'),
    k(3, 'Which word does not rhyme with "pan"?', 'pen', ['can', 'man', 'fan'], 'Pen ends in -en, not -an.'),
    k(4, 'Which word is not in the -at family?', 'cap', ['hat', 'mat', 'rat'], 'Cap ends in -ap.'),
    k(4, 'Which word names something you wear and is in the -at family?', 'hat', ['cap', 'cat', 'hen'], 'Hat is worn and ends in -at. Cap is not in the family.', 'top-hat'),
    k(5, 'Change cat to mat, then change the t to n. What word?', 'man', ['mat', 'can', 'men'], 'Cat becomes mat, then man.'),
  ],
};

// ───────────────────────── Unit 24: consonant blends ─────────────────────────

const TRAIN = `
<rect x="25" y="105" width="22" height="40" fill="#e3d6f7" ${S}/>
<rect x="20" y="140" width="105" height="65" rx="8" fill="#f6c6d4" ${S}/>
<rect x="85" y="100" width="50" height="105" rx="6" fill="#f6c6d4" ${S}/>
<rect x="95" y="112" width="30" height="28" fill="#cfe8f7" ${S}/>
<rect x="145" y="140" width="70" height="65" rx="6" fill="#cfe8f7" ${S}/>
<rect x="222" y="140" width="70" height="65" rx="6" fill="#d5ecc2" ${S}/>
<rect x="299" y="140" width="70" height="65" rx="6" fill="#ffe3a3" ${S}/>
<path d="M135 190 H145 M215 190 H222 M292 190 H299" fill="none" ${S}/>
<g fill="#e8e8e8" ${S}><circle cx="45" cy="218" r="16"/><circle cx="105" cy="218" r="16"/><circle cx="165" cy="218" r="14"/><circle cx="195" cy="218" r="14"/><circle cx="242" cy="218" r="14"/><circle cx="272" cy="218" r="14"/><circle cx="319" cy="218" r="14"/><circle cx="349" cy="218" r="14"/></g>
<path d="M10 236 H390" fill="none" ${S}/>
`;

const U24: Unit = {
  id: 'english-g-blends',
  title: B('Konsonantklanke saam', 'Consonant blends'),
  blurb: B('Twee klanke wat saamgevoeg word, soos fr in frog.', 'Two sounds joined together, like fr in frog.'),
  pic: 'locomotive',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Phonics: Consonant blends (l and r blends)' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Phonics: New blends at the start and end of words' }, { grade: 2, term: 1, subject: 'English Home Language', topic: 'Phonics: Initial and final blends' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Phonics: Three-letter blends' }],
  pages: [
    pg('The blend train', 'A blend is two letters whose sounds are joined, like train carriages. You can still hear both sounds. In frog, f and r are joined.', { diagram: dg(TRAIN, [['eng', 70, 170, 'The blend train', 'Blends are sounds joined together.'], ['c1', 180, 172, 'fl', 'fl-ag, fl-ip, fl-op.'], ['c2', 257, 172, 'st', 'st-op, st-ick, st-ar.'], ['c3', 334, 172, 'fr', 'fr-og, fr-esh.']]) }),
    pg('Blends at the start', 'Some blends start words. L blends: bl in black, fl in flag, sl in slip. R blends: dr in drum, tr in tree. S blends: sp in spot, st in stick.', { pic: 'deciduous-tree' }),
    pg('Blends at the end', 'Blends can end words too. Hand ends with nd. Jump ends with mp. Nest ends with st. Ring ends with ng.', { pic: 'ring', fun: 'The word strap starts with three joined sounds.' }),
  ],
  asks: [
    k(1, 'Which blend starts "frog"?', 'fr', ['fl', 'br', 'gr'], 'Frog starts with fr.', 'frog'),
    k(1, 'Which blend starts "flag"?', 'fl', ['fr', 'sl', 'bl'], 'Flag starts with fl.'),
    k(1, 'Which blend starts "drum"?', 'dr', ['tr', 'br', 'gr'], 'Drum starts with dr.', 'drum'),
    k(1, 'Which blend starts "stop"?', 'st', ['sp', 'sn', 'sk'], 'Stop starts with st.'),
    k(2, 'Which blend starts "spot"?', 'sp', ['st', 'sn', 'sl'], 'Spot starts with sp.'),
    k(2, 'Which blend starts "snail"?', 'sn', ['sl', 'sm', 'sp'], 'Snail starts with sn.', 'snail'),
    k(2, 'Which word starts with bl?', 'blue', ['bed', 'bus', 'bat'], 'Blue starts with bl.', 'blue-circle'),
    k(2, 'Which word starts with tr?', 'tree', ['toe', 'tea', 'ten'], 'Tree starts with tr.', 'deciduous-tree'),
    k(2, 'Which word starts with st?', 'star', ['sun', 'sat', 'sit'], 'Star starts with st.', 'star'),
    k(2, 'Which word does not start with a blend?', 'hat', ['frog', 'flag', 'drum'], 'Hat starts with h alone.'),
    k(3, 'Which word ends with nd?', 'hand', ['hat', 'ham', 'hen'], 'Hand ends with nd.'),
    k(3, 'Which word ends with mp?', 'jump', ['jug', 'jam', 'jab'], 'Jump ends with mp.'),
    k(3, 'Which word ends with st?', 'nest', ['net', 'nap', 'nod'], 'Nest ends with st.', 'nest-with-eggs'),
    k(3, 'Which word ends with ng?', 'ring', ['rib', 'rip', 'rid'], 'Ring ends with ng.', 'ring'),
    k(3, 'Join fl and op. What word?', 'flop', ['flip', 'plop', 'flap'], 'fl and op make flop.'),
    k(3, 'Join sl and ip. What word?', 'slip', ['sip', 'lip', 'flip'], 'sl and ip make slip.'),
    k(3, 'How many sounds are in "frog"?', 'four', ['two', 'three', 'five'], 'Frog is f, r, o, g.', 'frog'),
    k(4, 'Which word starts with three joined sounds?', 'string', ['stop', 'spot', 'swim'], 'String starts with str.'),
    k(4, 'Which word rhymes with "flop" and starts with a blend?', 'stop', ['top', 'mop', 'hop'], 'Stop rhymes with flop and starts with st.'),
    k(5, 'Which word has a blend at the start and at the end?', 'stamp', ['stop', 'hand', 'jump'], 'Stamp has st at the start and mp at the end.'),
  ],
};

// ───────────────────────── Unit 25: digraphs ─────────────────────────

const U25: Unit = {
  id: 'english-g-digraphs',
  title: B('Twee letters, een klank', 'Two letters, one sound'),
  blurb: B('sh, ch, th en wh: twee letters wat een klank maak.', 'sh, ch, th and wh: two letters that make one sound.'),
  pic: 'fish',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Phonics: Consonant digraphs sh, ch, th at the start' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Phonics: Consonant digraphs at the end' }, { grade: 2, term: 1, subject: 'English Home Language', topic: 'Phonics: Digraph wh' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Consonant digraphs in both positions' }],
  pages: [
    pg('sh and ch', 'Two letters can make one new sound. This is called a digraph. The letters s and h make sh, like in ship. The letters c and h make ch, like in chair.', { pic: 'ship' }),
    pg('th and wh', 'The letters t and h make th, like in thumb. The letters w and h make wh, like in whale.', { pic: 'whale', fun: 'Digraph means two letters, one sound.' }),
    pg('At the end too', 'Digraphs can come at the end. Fish ends with sh. Much ends with ch. Bath ends with th.', { pic: 'fish' }),
  ],
  asks: [
    k(1, 'Which digraph starts "ship"?', 'sh', ['ch', 'th', 'wh'], 'Ship starts with sh.', 'ship'),
    k(1, 'Which digraph starts "chair"?', 'ch', ['sh', 'th', 'wh'], 'Chair starts with ch.', 'chair'),
    k(1, 'Which digraph starts "thumb"?', 'th', ['sh', 'ch', 'wh'], 'Thumb starts with th.'),
    k(1, 'Which digraph starts "whale"?', 'wh', ['sh', 'ch', 'th'], 'Whale starts with wh.', 'whale'),
    k(2, 'Which digraph ends "fish"?', 'sh', ['ch', 'th', 'ng'], 'Fish ends with sh.', 'fish'),
    k(2, 'Which digraph ends "bath"?', 'th', ['sh', 'ch', 'ng'], 'Bath ends with th.'),
    k(2, 'Which word starts with sh?', 'shop', ['stop', 'chop', 'top'], 'Shop starts with sh.'),
    k(2, 'Which word starts with ch?', 'chip', ['ship', 'thin', 'whip'], 'Chip starts with ch.'),
    k(2, 'Which word starts with th?', 'thin', ['tin', 'sin', 'chin'], 'Thin starts with th.'),
    k(2, 'Which word ends with sh?', 'dish', ['did', 'dig', 'dip'], 'Dish ends with sh.'),
    k(2, 'Which pair is two letters, one sound?', 'sh', ['st', 'sl', 'sp'], 'S and h make the one sound sh.'),
    k(3, 'Which word ends with ch?', 'much', ['must', 'mud', 'mug'], 'Much ends with ch.'),
    k(3, 'Which word ends with th?', 'with', ['wit', 'win', 'wig'], 'With ends with th.'),
    k(3, 'Which word has a digraph?', 'shell', ['sun', 'stop', 'frog'], 'Shell starts with sh.', 'spiral-shell'),
    k(3, 'How many sounds are in "ship"?', 'three', ['two', 'four', 'five'], 'Ship is sh, i, p.', 'ship'),
    k(3, 'Change the sh in "ship" to ch.', 'chip', ['chop', 'sip', 'slip'], 'Ship becomes chip.'),
    k(3, 'Which word ends like "dish"?', 'wish', ['wit', 'with', 'win'], 'Dish and wish both end in -ish.'),
    k(4, 'Which one is not a digraph?', 'st', ['sh', 'ch', 'th'], 'St is a blend: you hear both sounds.'),
    k(4, 'Change the ch in "chin" to th.', 'thin', ['then', 'tin', 'shin'], 'Chin becomes thin.'),
    k(5, 'Which word has a digraph at the start and at the end?', 'church', ['chin', 'dish', 'path'], 'Church starts and ends with ch.'),
  ],
};

// ───────────────────────── Unit 26: double letters at the end ─────────────────────────

const U26: Unit = {
  id: 'english-g-double-endings',
  title: B('Dubbelletters aan die einde', 'Double letters at the end'),
  blurb: B('Bell, kiss en buzz eindig met twee dieselfde letters.', 'Bell, kiss and buzz end with two of the same letter.'),
  pic: 'bell',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'English Home Language', topic: 'Phonics: Double consonants ll, ss, zz at the end of words' }],
  pages: [
    pg('Double l', 'Some short words end in two l letters. A bell rings. A doll is a toy. A hill is a little mountain. Hear one l sound, but write two.', { pic: 'bell' }),
    pg('Double s and double z', 'Some words end in ss. Kiss and moss end in ss. Some end in zz. A bee goes buzz. Fizz is the sound of a cold drink.', { pic: 'honeybee', fun: 'A few little words, like bus and is, have just one s.' }),
    pg('Check the end', 'Say bell, kiss and buzz. You hear one sound at the end, but you write two letters. Always check the end of a word when you spell it.', { pic: 'writing-hand' }),
  ],
  asks: [
    k(1, 'Which is the right spelling?', 'bell', ['bel', 'bele', 'belll'], 'Bell ends with two l letters.', 'bell'),
    k(1, 'Which is the right spelling?', 'doll', ['dol', 'doal', 'dolle'], 'Doll ends with two l letters.'),
    k(1, 'Which is the right spelling?', 'hill', ['hil', 'hile', 'hille'], 'Hill ends with two l letters.'),
    k(1, 'Which is the right spelling?', 'buzz', ['buz', 'buzs', 'buzzz'], 'Buzz ends with two z letters.', 'honeybee'),
    k(2, 'Which is the right spelling?', 'kiss', ['kis', 'kise', 'kisss'], 'Kiss ends with two s letters.', 'kiss-mark'),
    k(2, 'Which word ends with ll?', 'doll', ['dog', 'dot', 'doe'], 'Doll ends with ll.'),
    k(2, 'Which word ends with ss?', 'moss', ['mop', 'most', 'mob'], 'Moss ends with ss.'),
    k(2, 'Which word ends with zz?', 'fizz', ['fist', 'fix', 'fig'], 'Fizz ends with zz.'),
    k(2, 'Which letters finish "bu_ _" (a bee sound)?', 'zz', ['ll', 'ss', 'tt'], 'Bu and zz make buzz.', 'honeybee'),
    k(2, 'Which letters finish "ba_ _" (you kick it)?', 'll', ['ss', 'zz', 'ff'], 'Ba and ll make ball.', 'soccer-ball'),
    k(2, 'Which letters finish "gra_ _"?', 'ss', ['zz', 'll', 'tt'], 'Gra and ss make grass.'),
    k(3, 'Which word rhymes with "bell"?', 'tell', ['ten', 'tent', 'tend'], 'Bell and tell both end in -ell.'),
    k(3, 'Which word rhymes with "miss"?', 'kiss', ['mist', 'mitt', 'mix'], 'Miss and kiss both end in -iss.'),
    k(3, 'Which word rhymes with "fuzz"?', 'buzz', ['bus', 'bug', 'fun'], 'Fuzz and buzz both end in -uzz.'),
    k(3, 'Which word is spelt wrongly?', 'kis', ['hill', 'doll', 'buzz'], 'Kiss needs two s letters.'),
    k(3, 'How many l letters end "well"?', 'two', ['one', 'three', 'four'], 'Well ends with ll.'),
    k(4, 'Which word does not end with a double letter?', 'bus', ['kiss', 'bell', 'buzz'], 'Bus has only one s.', 'bus'),
    k(4, 'Which word ends in ll and is something you can ring?', 'bell', ['doll', 'hill', 'fizz'], 'You ring a bell.', 'bell'),
    k(4, 'Which word ends with a double letter and is a toy?', 'doll', ['bell', 'kiss', 'buzz'], 'A doll is a toy.'),
    k(5, 'Which word ends with a double letter?', 'hill', ['cat', 'hot', 'sun'], 'Only hill ends with ll.'),
  ],
};

// ───────────────────────── Unit 27: vowel pairs ─────────────────────────

const U27: Unit = {
  id: 'english-g-vowel-pairs',
  title: B('Klinkerpare', 'Vowel pairs'),
  blurb: B('ee, oo, ea, ai, oa en ay: twee letters wat saam een klank maak.', 'ee, oo, ea, ai, oa and ay: two letters that say one sound together.'),
  pic: 'sailboat',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'English Home Language', topic: 'Phonics: Vowel digraphs oo, ee' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Phonics: Vowel digraphs oa, ea, ai, short oo' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Vowel digraphs oo, ee, ea, ai, oa, ay' }],
  pages: [
    pg('ee and ea', 'Two vowels can work together. The pair ee says eee, like in tree and feet. The pair ea says the same in eat and seal.', { pic: 'deciduous-tree' }),
    pg('ai and ay', 'The pair ai says ay, like in rain and snail. The pair ay says the same sound, like in day and play.', { pic: 'cloud-with-rain' }),
    pg('oa and oo', 'The pair oa says oh, like in boat and goat. The pair oo says ooo, like in moon and spoon. Short oo is in book and foot.', { pic: 'sailboat', fun: 'Moon and book both have oo, but they sound different.' }),
  ],
  asks: [
    k(1, 'Which pair has the sound in "boat"?', 'oa', ['ee', 'oo', 'ai'], 'Boat is spelt with oa.', 'sailboat'),
    k(1, 'Which pair has the sound in "tree"?', 'ee', ['oa', 'ai', 'oo'], 'Tree is spelt with ee.', 'deciduous-tree'),
    k(1, 'Which pair has the sound in "moon"?', 'oo', ['oa', 'ee', 'ai'], 'Moon is spelt with oo.', 'full-moon'),
    k(1, 'Which pair has the sound in "rain"?', 'ai', ['oa', 'ee', 'oo'], 'Rain is spelt with ai.', 'cloud-with-rain'),
    k(2, 'Which pair has the sound in "play"?', 'ay', ['oa', 'oo', 'ee'], 'Play is spelt with ay.'),
    k(2, 'Which pair has the sound in "eat"?', 'ea', ['oa', 'oo', 'ai'], 'Eat is spelt with ea.'),
    k(2, 'Which word has ee?', 'feet', ['foot', 'fit', 'fat'], 'Feet has ee.'),
    k(2, 'Which word has oa?', 'goat', ['got', 'gate', 'gut'], 'Goat has oa.', 'goat'),
    k(2, 'Which word has ai?', 'snail', ['snap', 'snip', 'snob'], 'Snail has ai.', 'snail'),
    k(2, 'Which word has ay?', 'day', ['dig', 'dog', 'dad'], 'Day has ay.'),
    k(2, 'Which word has a vowel pair?', 'rain', ['ran', 'run', 'rat'], 'Rain has the pair ai.'),
    k(3, 'Which word has ea?', 'seal', ['sell', 'sail', 'soil'], 'Seal has ea.'),
    k(3, 'Which word has oo, like "moon"?', 'spoon', ['spin', 'span', 'spun'], 'Spoon has oo.'),
    k(3, 'Which is the right spelling?', 'rain', ['rane', 'rayn', 'reen'], 'Rain is spelt with ai.', 'cloud-with-rain'),
    k(3, 'Which is the right spelling?', 'boat', ['bote', 'bowt', 'boet'], 'Boat is spelt with oa.', 'sailboat'),
    k(3, 'Which word rhymes with "rain"?', 'train', ['trap', 'trick', 'trot'], 'Rain and train both end in -ain.'),
    k(3, 'Which word rhymes with "boat"?', 'coat', ['cat', 'cot', 'cut'], 'Boat and coat both end in -oat.'),
    k(4, 'Which word has the same oo sound as "book"?', 'foot', ['moon', 'spoon', 'food'], 'Book and foot have the short oo.'),
    k(4, 'Which word has the same oo sound as "moon"?', 'food', ['book', 'foot', 'cook'], 'Moon and food have the long oo.'),
    k(5, 'Which word has two vowel pairs?', 'seaweed', ['seat', 'weed', 'sweet'], 'Seaweed has ea and ee.'),
  ],
};

// ───────────────────────── Unit 28: ar, er, ir, or, ur ─────────────────────────

const U28: Unit = {
  id: 'english-g-ar-er-ir-or-ur',
  title: B('ar, er, ir, or en ur', 'ar, er, ir, or and ur'),
  blurb: B('Die letter r verander die klinker: car, fern, shirt, fork.', 'The letter r changes the vowel: car, fern, shirt, fork.'),
  pic: 'automobile',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'English Home Language', topic: 'Phonics: ar, er, ir, or, ur' }],
  pages: [
    pg('ar and or', 'When r comes after a vowel, the sound changes. The pair ar says ar, like in car and farm. The pair or says or, like in fork and short.', { pic: 'automobile' }),
    pg('er, ir and ur', 'Three pairs say the same sound: er in fern, ir in shirt, and ur in church. They sound the same but are spelt differently.', { pic: 't-shirt', fun: 'Bird, fern and turn all have the same vowel sound.' }),
    pg('The r changes the vowel', 'Cat has an a that says a. Add r and car says ar. The letter r changes the vowel sound. Listen for it when you read.', { pic: 'ear' }),
  ],
  asks: [
    k(1, 'Which pair has the sound in "car"?', 'ar', ['er', 'or', 'ir'], 'Car is spelt with ar.', 'automobile'),
    k(1, 'Which pair has the sound in "fork"?', 'or', ['ar', 'ir', 'ur'], 'Fork is spelt with or.', 'fork-and-knife'),
    k(1, 'Which pair spells the sound in "shirt"?', 'ir', ['ar', 'or', 'oo'], 'Shirt is spelt with ir.', 't-shirt'),
    k(1, 'Which pair spells the sound in "church"?', 'ur', ['ar', 'or', 'oo'], 'Church is spelt with ur.'),
    k(2, 'Which pair spells the sound in "fern"?', 'er', ['ar', 'or', 'oo'], 'Fern is spelt with er.'),
    k(2, 'Which word has ar?', 'farm', ['form', 'firm', 'fern'], 'Farm has ar.'),
    k(2, 'Which word has or?', 'corn', ['cart', 'curl', 'card'], 'Corn has or.'),
    k(2, 'Which word has ur?', 'burn', ['barn', 'born', 'bone'], 'Burn has ur.'),
    k(2, 'Which word has ir?', 'bird', ['bard', 'bold', 'bud'], 'Bird has ir.', 'bird'),
    k(2, 'Which word has er?', 'her', ['hat', 'hair', 'hot'], 'Her has er.'),
    k(3, 'Which word rhymes with "star"?', 'car', ['cat', 'corn', 'can'], 'Star and car both end in -ar.', 'star'),
    k(3, 'Which word rhymes with "corn"?', 'horn', ['barn', 'burn', 'hen'], 'Corn and horn both end in -orn.'),
    k(3, 'Which word rhymes with "burn"?', 'turn', ['torn', 'barn', 'tin'], 'Burn and turn both end in -urn.'),
    k(3, 'Which is the right spelling?', 'fork', ['fok', 'fark', 'forke'], 'Fork is spelt with or.', 'fork-and-knife'),
    k(3, 'Which is the right spelling?', 'farm', ['fam', 'ferm', 'farme'], 'Farm is spelt with ar.'),
    k(3, 'We play in the p_ _k. Which letters fit?', 'ar', ['or', 'ir', 'ur'], 'Park is spelt with ar.'),
    k(4, 'Which word has the same vowel sound as "her"?', 'girl', ['gate', 'gold', 'goat'], 'Her and girl have the same sound.'),
    k(4, 'Which word has a different vowel sound? bird, girl, fern, farm', 'farm', ['bird', 'girl', 'fern'], 'Farm says ar. The others say er.'),
    k(4, 'Which pair says the same sound as ur?', 'ir', ['ar', 'or', 'ow'], 'Er, ir and ur sound the same.'),
    k(5, 'Which word has two of ar, er, ir, or or ur?', 'farmer', ['farm', 'shirt', 'corn'], 'Farmer has ar and er.'),
  ],
};

// ───────────────────────── Unit 29: silent e ─────────────────────────

const U29: Unit = {
  id: 'english-g-silent-e',
  title: B('Die stil e', 'The silent e'),
  blurb: B('Een e aan die einde maak die klinker lank: cap word cape.', 'One e at the end makes the vowel long: cap becomes cape.'),
  pic: 'magic-wand',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'English Home Language', topic: 'Phonics: Silent e (split digraphs)' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Phonics: Silent e (split digraphs)' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Split digraphs' }],
  pages: [
    pg('The magic e', 'Look at cap. Add an e and you get cape. The e at the end is silent, but it is magic. It makes the vowel say its own name.', { pic: 'magic-wand' }),
    pg('Short and long', 'Without the e the vowel is short: tap, kit, hop. With the e it is long: tape, kite, hope. Cube and tube have the same trick.', { pic: 'kite', fun: 'Cake, bike, note and cute all have a silent e.' }),
    pg('A few tricky ones', 'A few words break the rule. Give and have have a silent e, but the vowel stays short.', { pic: 'wrapped-gift' }),
  ],
  asks: [
    k(1, 'Add e to "cap". What word?', 'cape', ['cop', 'cup', 'cab'], 'Cap plus e makes cape.'),
    k(1, 'Add e to "tap". What word?', 'tape', ['tip', 'top', 'tab'], 'Tap plus e makes tape.'),
    k(1, 'Add e to "kit". What word?', 'kite', ['kick', 'kiss', 'kid'], 'Kit plus e makes kite.', 'kite'),
    k(1, 'Add e to "hop". What word?', 'hope', ['hip', 'hug', 'hot'], 'Hop plus e makes hope.'),
    k(2, 'Add e to "not". What word?', 'note', ['nut', 'net', 'nod'], 'Not plus e makes note.'),
    k(2, 'Add e to "tub". What word?', 'tube', ['tab', 'tip', 'top'], 'Tub plus e makes tube.'),
    k(2, 'Add e to "pin". What word?', 'pine', ['pan', 'pen', 'pun'], 'Pin plus e makes pine.'),
    k(2, 'Which word has the long a sound?', 'cake', ['cat', 'cap', 'can'], 'The silent e makes the a long.', 'birthday-cake'),
    k(2, 'Which word has the long i sound?', 'bike', ['bit', 'big', 'bin'], 'The silent e makes the i long.'),
    k(2, 'Which word has the long o sound?', 'bone', ['box', 'bog', 'bob'], 'The silent e makes the o long.', 'bone'),
    k(2, 'Which word does not have a silent e?', 'cat', ['cake', 'bike', 'home'], 'Cat has no e at the end.'),
    k(3, 'What does the silent e do?', 'Makes the vowel long', ['Makes the vowel short', 'Says eh aloud', 'Is never needed'], 'The silent e makes the vowel say its name.'),
    k(3, 'Take the e off "tape". What word?', 'tap', ['top', 'tip', 'tab'], 'Tape without e is tap.'),
    k(3, 'Take the e off "hide". What word?', 'hid', ['had', 'hit', 'hip'], 'Hide without e is hid.'),
    k(3, 'Which word has a short vowel?', 'hop', ['hope', 'home', 'hole'], 'Hop has no silent e.'),
    k(3, 'Which is the right spelling?', 'snake', ['snak', 'snaik', 'snayk'], 'Snake has a silent e.', 'snake'),
    k(4, 'Which word rhymes with "cake"?', 'lake', ['lack', 'like', 'look'], 'Cake and lake both end in -ake.'),
    k(4, 'Which word rhymes with "hope"?', 'rope', ['rob', 'hop', 'hip'], 'Hope and rope both end in -ope.'),
    k(4, 'Which word has the long o sound and a silent e?', 'rose', ['rod', 'rob', 'rock'], 'Rose has a silent e and a long o.', 'rose'),
    k(5, 'Which silent e word has a SHORT vowel?', 'give', ['five', 'cake', 'bone'], 'Give is a tricky word: the i stays short.'),
  ],
};

// ───────────────────────── Unit 30: one sound, many spellings ─────────────────────────

const U30: Unit = {
  id: 'english-g-sound-spellings',
  title: B('Een klank, baie spellings', 'One sound, many spellings'),
  blurb: B('Dieselfde klank kan op verskillende maniere gespel word.', 'The same sound can be spelt in different ways.'),
  pic: 'puzzle-piece',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Several spellings for one sound' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Phonics: ow/ou, aw/au, ph and gh for f' }],
  pages: [
    pg('Long a and long e', 'The long a sound can be spelt ay, ai or a-e: play, pain, plate. The long e sound can be spelt ee, ea or ey: feet, eat, key.', { pic: 'key' }),
    pg('Long o and long i', 'The long o sound can be spelt oa, ow or o-e: boat, blow, note. The long i sound can be spelt igh, i-e, y or ie: night, like, sky, tie.', { pic: 'necktie' }),
    pg('ow, ou, aw and au', 'The sound in cow can be spelt ow or ou: cow, found. The sound in draw can be spelt aw or au: draw, autumn.', { pic: 'owl' }),
    pg('The sound f', 'The sound f can be spelt f, ph or gh. Elephant has ph. Laugh has gh. The sound oo can be spelt ue or ew: blue, few.', { pic: 'elephant', fun: 'Phone starts with ph, not f.' }),
  ],
  asks: [
    k(1, 'Which word has the same sound as "play"?', 'rain', ['ran', 'run', 'ring'], 'Play and rain both have the long a.'),
    k(1, 'Which word has the long a spelt a-e?', 'plate', ['play', 'rain', 'plant'], 'Plate has a-e.'),
    k(1, 'Which word has the long e spelt ea?', 'seat', ['set', 'sent', 'sat'], 'Seat has ea.'),
    k(1, 'Which word has the long e spelt ey?', 'key', ['kit', 'kite', 'keg'], 'Key has ey.', 'key'),
    k(2, 'Which word has the long o spelt ow?', 'snow', ['snap', 'snip', 'snob'], 'Snow has ow.'),
    k(2, 'Which word has the long o spelt oa?', 'soap', ['sock', 'sip', 'sap'], 'Soap has oa.', 'soap'),
    k(2, 'Which word has the long i spelt igh?', 'night', ['nit', 'nest', 'nut'], 'Night has igh.', 'crescent-moon'),
    k(2, 'Which word has the long i spelt y?', 'sky', ['sun', 'sip', 'sit'], 'Sky has y.'),
    k(2, 'Which word has the long i spelt ie?', 'tie', ['tip', 'tin', 'toe'], 'Tie has ie.', 'necktie'),
    k(2, 'Which word has the long i sound?', 'fly', ['fox', 'fan', 'fog'], 'Fly says long i.'),
    k(3, 'Which word has the sound in "cow"?', 'owl', ['old', 'own', 'oval'], 'Owl and cow have the same sound.', 'owl'),
    k(3, 'Which word has ou, like "found"?', 'house', ['hose', 'hiss', 'has'], 'House has ou.'),
    k(3, 'Which word has aw, like "draw"?', 'paw', ['pea', 'pay', 'pie'], 'Paw has aw.', 'paw-prints'),
    k(3, 'Which word has the oo sound spelt ue?', 'blue', ['blob', 'blot', 'blur'], 'Blue has ue.'),
    k(3, 'Which word has the oo sound spelt ew?', 'few', ['fan', 'fun', 'fin'], 'Few has ew.'),
    k(3, 'Which word has ph making the sound f?', 'elephant', ['egg', 'ant', 'ear'], 'Elephant has ph.', 'elephant'),
    k(4, 'Which word has gh making the sound f?', 'laugh', ['light', 'night', 'high'], 'Laugh has gh saying f.'),
    k(4, 'Which word has a different sound? day, rain, cake, cat', 'cat', ['day', 'rain', 'cake'], 'The others have the long a.'),
    k(4, 'Which word has the same sound as "boat" but a different spelling?', 'snow', ['bait', 'beat', 'bat'], 'Boat and snow both have the long o.'),
    k(5, 'Which word has ay at the end and the long a sound?', 'stay', ['state', 'stain', 'stop'], 'Stay ends in ay. State has a-e and stain has ai.'),
  ],
};

// ───────────────────────── Unit 31: tricky letter patterns ─────────────────────────

const U31: Unit = {
  id: 'english-g-tricky-patterns',
  title: B('Lastige letterpatrone', 'Tricky letter patterns'),
  blurb: B('Stil letters, sagte c en g, en lastige eindes soos -ough.', 'Silent letters, soft c and g, and tricky endings like -ough.'),
  pic: 'ghost',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'English Home Language', topic: 'Phonics: Silent letters' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Phonics: Hard and soft c and g; tricky endings' }],
  pages: [
    pg('Silent letters', 'Some letters are written but not heard. In knife, the k is silent. In write, the w is silent. In comb, the b is silent. In half, the l is silent.', { pic: 'ghost' }),
    pg('Soft c and soft g', 'The letters c and g are soft before e, i or y. City and cent start with s. Giant and gem start with j. Before a, o or u they are hard.', { pic: 'giraffe' }),
    pg('Tricky endings', 'The sound air can be spelt air, are or ere: hair, square, there. The ending -ough can say uff, like in tough. The ending -augh can say aw, like in caught.', { pic: 'chair', fun: 'The word hour starts with a silent h.' }),
  ],
  asks: [
    k(1, 'Which letter is silent in "knife"?', 'k', ['n', 'i', 'f'], 'The k in knife is silent.', 'kitchen-knife'),
    k(1, 'Which letter is silent in "write"?', 'w', ['r', 'i', 't'], 'The w in write is silent.'),
    k(1, 'Which letter is silent in "comb"?', 'b', ['c', 'o', 'm'], 'The b in comb is silent.'),
    k(1, 'Which letter is silent in "half"?', 'l', ['h', 'a', 'f'], 'The l in half is silent.'),
    k(2, 'Which letter is silent in "hour"?', 'h', ['o', 'u', 'r'], 'The h in hour is silent.', 'hourglass-done'),
    k(2, 'Which word has a silent k?', 'knot', ['cot', 'pot', 'dot'], 'The k in knot is silent.'),
    k(2, 'Which word has a silent w?', 'wrap', ['wet', 'web', 'wig'], 'The w in wrap is silent.'),
    k(2, 'Which word has a silent letter at the start?', 'knock', ['sock', 'lock', 'dock'], 'The k in knock is silent.'),
    k(2, 'Which word has a soft c, like "cent"?', 'circle', ['cap', 'cow', 'cup'], 'Circle starts with s.'),
    k(2, 'Which word has a soft g, like "giant"?', 'giraffe', ['goat', 'gate', 'gap'], 'Giraffe starts with j.', 'giraffe'),
    k(3, 'Which word has a hard g, like "goat"?', 'gap', ['gem', 'giant', 'gym'], 'Gap starts with the hard g.'),
    k(3, 'Which word has air spelt are?', 'square', ['star', 'sand', 'sure'], 'Square has are.'),
    k(3, 'Which word has air spelt air?', 'hair', ['hear', 'heat', 'hurt'], 'Hair has air.'),
    k(3, 'Which word rhymes with "hair"?', 'chair', ['chin', 'cheer', 'church'], 'Hair and chair both end in -air.', 'chair'),
    k(3, 'Which word has igh, like "night"?', 'light', ['lit', 'lot', 'lap'], 'Light has igh.'),
    k(3, 'Which word is spelt right?', 'night', ['nite', 'nyt', 'nigt'], 'Night is spelt with igh.', 'crescent-moon'),
    k(4, 'Which word rhymes with "tough"?', 'enough', ['though', 'through', 'thought'], 'Tough and enough both say uff.'),
    k(4, 'Which word rhymes with "caught"?', 'taught', ['tough', 'cat', 'cot'], 'Caught and taught both end in -aught.'),
    k(4, 'Which letters make c or g soft?', 'e, i or y', ['a, o or u', 'b, d or t', 'm, n or p'], 'C and g are soft before e, i or y.'),
    k(5, 'Which word does not rhyme with "tough"?', 'cough', ['enough', 'rough', 'puff'], 'Cough says off, not uff.'),
  ],
};

export const UNITS_ENGLISH21: Unit[] = [U21, U22, U23, U24, U25, U26, U27, U28, U29, U30, U31];
