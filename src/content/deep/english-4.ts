// Deep course "english" (English Home Language, CAPS Gr 4-6), units 31-40: active and passive, connectives,
// pronoun types, gerunds and infinitives, sound devices, homophones, phrases and sentence types,
// conditionals, visual texts, summarising. Language course: the same English text is in the af and en fields.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';
import { cap } from './english-helpers';

const E = (s: string): Both => B(s, s);
type W3 = [string, string, string];
const k = (hard: Ask['hard'], q: string, a: string, w: W3, why: string, pic?: string): Ask => ({
  hard,
  q: E(q),
  a: E(a),
  wrong: [E(w[0]), E(w[1]), E(w[2])],
  why: E(why),
  ...(pic ? { pic } : {}),
});
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: E(title),
  text: E(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: E(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
const part = (id: string, x: number, y: number, name: string, info: string) => ({ id, x, y, name: E(name), info: E(info) });
const ARROW = (d: string) => `<path d="${d}" fill="none" stroke="#333" stroke-width="2"/>`;

// ───────────────────────── Unit 31: active and passive ─────────────────────────

const FLIP = `
<rect x="15" y="30" width="110" height="60" rx="12" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="145" y="30" width="110" height="60" rx="12" fill="#ffe9a8" stroke="#333" stroke-width="2"/>
<rect x="275" y="30" width="110" height="60" rx="12" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
${ARROW('M127 60 H143 M137 54 L143 60 L137 66')}${ARROW('M257 60 H273 M267 54 L273 60 L267 66')}
<path d="M70 95 C70 150 330 140 330 195" fill="none" stroke="#888" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M330 95 C330 150 70 140 70 195" fill="none" stroke="#888" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M322 186 L330 198 L338 186Z M62 186 L70 198 L78 186Z" fill="#888"/>
<rect x="15" y="205" width="110" height="60" rx="12" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="145" y="205" width="110" height="60" rx="12" fill="#ffe9a8" stroke="#333" stroke-width="2"/>
<rect x="275" y="205" width="110" height="60" rx="12" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
${ARROW('M127 235 H143 M137 229 L143 235 L137 241')}${ARROW('M257 235 H273 M267 229 L273 235 L267 241')}
`;

const U31: Unit = {
  id: 'english-active-passive',
  title: B('Aktief en passief', 'Active and passive voice'),
  blurb: B('Wie doen dit, of wat gebeur daarmee? Draai die sin om!', 'Who does it, or what happens to it? Turn the sentence around!'),
  pic: 'counterclockwise-arrows-button',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 2, 'Active and passive voice'),
    cap('L', 6, 3, 'Active and passive voice'),
  ],
  pages: [
    pg('Who comes first?', `Read these two sentences.\n\nThe dog chased the cat.\nThe cat was chased by the dog.\n\nBoth tell the same story. In the first sentence the doer (the dog) comes first. This is the active voice. In the second sentence the receiver (the cat) comes first. This is the passive voice. The verb is the same, but the sentence is turned around.`, { pic: 'dog-face', diagram: { svg: FLIP, parts: [
      part('d1', 70, 60, 'The doer', 'In an active sentence the doer comes first: The dog ...'),
      part('v1', 200, 60, 'Active verb', 'chased: one simple verb in the past tense.'),
      part('r1', 330, 60, 'The receiver', '... the cat. The receiver is the one the action happens to.'),
      part('r2', 70, 235, 'The receiver first', 'In the passive the receiver is moved to the front: The cat ...'),
      part('v2', 200, 235, 'Passive verb', 'was chased: a form of "be" plus the past participle.'),
      part('d2', 330, 235, 'The doer at the end', '... by the dog. The by-part names the doer. It can also be left out.'),
    ] } }),
    pg('Building the passive', `To change an active sentence into a passive one:\n\n1. Move the receiver to the front.\n2. Use a form of the verb "be" (is, was, were, has been ...) plus the past participle of the main verb (chased, written, eaten, broken).\n3. If you want to name the doer, put it at the end after "by".\n\nOnly a sentence with a receiver can be turned around. "Mandla opened the gate" can, because the gate is the receiver. "Mandla slept" cannot, because nothing receives the action.`, { fun: 'The word "passive" comes from a Latin word meaning "to suffer" or "to be acted upon". The subject of a passive sentence has something done to it.' }),
    pg('Why use the passive?', `We usually choose the passive when the doer is unknown, unimportant or obvious. Then the receiver is the important part. News reports use it a lot.\n\nThe N2 near Grabouw was closed on Tuesday morning after a lorry was overturned by strong winds. Traffic was diverted through the town, and two lanes were reopened at noon. No one was injured.\n\nWe do not know who closed the road, and it hardly matters. What happened to the road is the news.`, { pic: 'construction' }),
    pg('The passive in other tenses', `The verb "be" shows the tense. The past participle stays the same.\n\nPresent: The door is locked at six.\nPast: The door was locked at six.\nPresent perfect: The door has been locked.\nFuture: The door will be locked.\nPresent continuous: The door is being locked.\nPast continuous: The door was being locked.\n\nKeep the tense of the original sentence. "The farmer is feeding the sheep" becomes "The sheep are being fed by the farmer". Also check that "is" or "are" agrees with the receiver.`),
  ],
  asks: [
    k(1, 'Which sentence is in the passive voice?', 'The cat was chased by the dog.', ['The dog chased the cat down the road.', 'The dog is chasing the cat right now.', 'The dog will chase the cat tomorrow.'], 'In a passive sentence the receiver (the cat) comes first and the verb is "was chased".'),
    k(1, 'In the sentence "Thandi baked the cake", who is the doer?', 'Thandi', ['The cake', 'Baked', 'There is no doer'], 'The doer is the one who does the action. Thandi did the baking.'),
    k(1, 'Which verb pattern makes the passive voice?', 'a form of "be" + past participle', ['a form of "have" + the -ing form', '"will" + the plain form of the verb', '"to" + the plain form of the verb'], 'The passive is always made with "be" and the past participle, such as "was broken".'),
    k(1, 'Choose the correct word: "The window ___ by the ball."', 'was broken', ['broke', 'was breaking', 'were broken'], '"The window" is singular and the sentence is in the past, so "was broken".'),
    k(2, 'Which is the passive form of "Sipho kicked the ball"?', 'The ball was kicked by Sipho.', ['The ball kicked Sipho.', 'Sipho was kicked by the ball.', 'The ball is kicked by Sipho.'], 'The ball is the receiver, so it goes first. The tense stays past: "was kicked".'),
    k(2, 'Which sentence is in the active voice?', 'The ranger fed the lions.', ['The lions were fed by the ranger.', 'The lions were fed at six.', 'The lions had been fed by the ranger.'], 'The doer (the ranger) comes first and the verb is a simple "fed".'),
    k(2, 'Why is the passive a good choice in "The bridge was closed"?', 'The doer is unknown or not important.', ['Because the bridge itself did the closing.', 'Because every passive sentence needs a by-part.', 'Because it tells us what will happen later.'], 'The passive lets us leave out the doer when it is unknown or unimportant.'),
    k(2, 'Which sentence leaves out the doer?', 'The windows were cleaned.', ['The windows were cleaned by Mr Dube.', 'Mr Dube cleaned the windows yesterday.', 'The windows were cleaned by the rain.'], 'There is no "by ..." part, so the reader is not told who cleaned the windows.'),
    k(2, 'Which sentence is the present-tense passive of "The shop locks the door at six"?', 'The door is locked at six.', ['The door was locked at six.', 'The door is locking at six.', 'The door has locked at six.'], 'Present tense: "is" + past participle "locked".'),
    k(2, 'In "The letter was written by Lerato", which word is the past participle?', 'written', ['letter', 'Lerato', 'writing'], '"Written" is the past participle of "write". "Was" is the helping verb "be".'),
    k(3, 'What tense is "The road has been closed"?', 'present perfect passive', ['simple past passive', 'present continuous passive', 'future passive'], '"has been" + past participle is the present perfect passive.'),
    k(3, 'Which is the passive of "They will announce the winners"?', 'The winners will be announced.', ['The winners will announce.', 'The winners are announcing.', 'The winners will been announced.'], 'Future passive: will + be + past participle.'),
    k(3, 'Which is the passive of "The workers were repairing the road"?', 'The road was being repaired by the workers.', ['The road was repaired by the workers yesterday.', 'The road is being repaired by the workers.', 'The road had been repaired by the workers.'], 'The original is past continuous, so the passive must be "was being repaired".'),
    k(3, 'Which sentence is passive AND tells us the doer?', 'The match was won by the Sharks.', ['The match was exciting.', 'The Sharks won the match.', 'The match was long and the Sharks won.'], '"was won by the Sharks" has "be" + past participle and a by-part. "The match was exciting" has no action.'),
    k(3, 'Which sentence is NOT passive?', 'The soup was hot.', ['The soup was stirred by Gran.', 'The soup was served at noon.', 'The soup had been eaten.'], '"Hot" is a describing word. Nothing is done to the soup, so there is no passive.'),
    k(3, 'Which sentence uses the passive because the doer is not important?', 'Tickets are sold at the gate.', ['The clerk sells tickets at the gate.', 'Mr Naidoo is selling tickets at the gate.', 'We sold tickets at the gate.'], 'The reader only needs to know where tickets can be bought, not who sells them.'),
    k(4, 'Which sentence means the same as "The principal had signed the letters"?', 'The letters had been signed by the principal.', ['The letters were signed by the principal.', 'The letters have been signed by the principal.', 'The letters had signed the principal.'], 'The original is past perfect ("had signed"), so the passive is "had been signed".'),
    k(4, 'Which passive sentence is in the present continuous?', 'The field is being mowed.', ['The field is mowed.', 'The field has been mowed.', 'The field was being mowed.'], '"is being" + past participle makes the present continuous passive.'),
    k(4, 'Which is the active form of "Zinhle\'s mother was driven to the clinic by her neighbour"?', 'Her neighbour drove Zinhle\'s mother to the clinic.', ['Zinhle\'s mother drove her neighbour to the clinic.', 'Her neighbour has driven Zinhle\'s mother to the clinic.', 'Her neighbour was driving Zinhle\'s mother to the clinic.'], 'The doer (the neighbour) goes first and the tense stays simple past: "drove".'),
    k(4, 'Which sentence is correct?', 'The trophies were won by our school.', ['The trophies was won by our school.', 'The trophies were win by our school.', 'The trophies are been won by our school.'], '"Trophies" is plural so we need "were", and the main verb is the past participle "won".'),
    k(4, 'Which sentence can be turned into the passive voice?', 'Mandla opened the gate.', ['Mandla slept soundly all night.', 'Mandla arrived late at school.', 'Mandla smiled at his friend.'], 'Only "opened the gate" has a receiver. Sleeping, arriving and smiling do not act on anything.'),
    k(5, 'What is the passive of "Someone has stolen my bicycle"?', 'My bicycle has been stolen.', ['My bicycle was stolen.', 'My bicycle had been stolen.', 'My bicycle is stolen.'], 'The tense is present perfect, so we need "has been" + past participle.'),
    k(5, 'Which sentence is the correct passive of "The farmer is feeding the sheep"?', 'The sheep are being fed by the farmer.', ['The sheep were being fed by the farmer.', 'The sheep are fed by the farmer.', 'The sheep is being fed by the farmer.'], 'Present continuous passive is "am/is/are being + participle", and "sheep" is plural here, so "are being fed".'),
    k(5, 'Read: "The goal was scored by Lebo. The crowd cheered loudly. The match was stopped by the referee." How many sentences are passive?', 'Two', ['One', 'Three', 'None'], 'Sentences 1 and 3 have "be" + past participle with a receiver in front. Sentence 2 is active.'),
  ],
};

// ───────────────────────── Unit 32: connectives ─────────────────────────

const SIGN = `
<rect x="190" y="20" width="20" height="270" rx="4" fill="#c9a27a" stroke="#333" stroke-width="2"/>
<path d="M60 35 H300 L325 55 L300 75 H60Z" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<path d="M340 95 H100 L75 115 L100 135 H340Z" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<path d="M60 155 H300 L325 175 L300 195 H60Z" fill="#e6ddf8" stroke="#333" stroke-width="2"/>
<path d="M340 215 H100 L75 235 L100 255 H340Z" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="150" y="285" width="100" height="10" rx="4" fill="#9b7b55" stroke="#333" stroke-width="2"/>
`;

const U32: Unit = {
  id: 'english-connectives',
  title: B('Skakelwoorde', 'Connectives and transition words'),
  blurb: B('Klein woordjies wat idees aanmekaar skakel.', 'Small words that join ideas and show how they fit together.'),
  pic: 'link',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 4, 'Conjunctions'),
    cap('L', 5, 2, 'Connectives and transition words'),
    cap('L', 5, 4, 'Conjunctions'),
    cap('L', 6, 1, 'Conjunctions'),
  ],
  pages: [
    pg('Words that join', `A connective is a word or phrase that joins words, sentences or whole paragraphs and shows how the ideas are linked. Without connectives, writing sounds jerky: "I was tired. I went to bed."\n\nWith a connective it flows: "I was tired, so I went to bed."\n\nConnectives are like road signs. Each one points the reader in a direction. Some show order, some show a reason, some show a difference. Choosing the right sign is the whole trick.`, { diagram: { svg: SIGN, parts: [
      part('seq', 180, 55, 'Sequence', 'first, next, then, afterwards, finally: they show the order of events.'),
      part('cause', 220, 115, 'Cause and effect', 'because, so, therefore, as a result: they show why something happened.'),
      part('contrast', 180, 175, 'Contrast', 'but, however, although, whereas: they show a difference or a surprise.'),
      part('sum', 220, 235, 'Concluding', 'in conclusion, to sum up, finally: they close the argument.'),
    ] } }),
    pg('Order and adding', `Sequence connectives show the order: first, next, then, after that, afterwards, finally. They are perfect for instructions and stories.\n\nFirst, plant the bean in damp soil. Next, put the pot in a sunny spot. After a week, a shoot appears. Finally, the plant grows leaves.\n\nAddition connectives add one more idea: also, and, moreover, in addition, as well as. "Lesego plays soccer. In addition, she is the school's best goalkeeper."\n\nTo give an example we use for example or for instance.`, { pic: 'seedling' }),
    pg('Reasons and results', `Cause connectives give the reason: because, since. Effect connectives give the result: so, therefore, as a result, consequently.\n\nThe taxi broke down, so we walked to school. (result)\nWe walked to school because the taxi broke down. (reason)\nThe taxi broke down. As a result, we were late.\n\nCareful: "because" introduces the reason, "so" introduces the result. Swapping them changes the meaning completely.`),
    pg('Difference and likeness', `Contrast connectives show a difference: but, however, although, whereas, on the other hand.\n\nOur dog loves water. However, our cat hates it.\nAlthough it was raining, we played outside.\n\nComparison connectives show a likeness: similarly, likewise, in the same way.\n\nTo finish a piece of writing we use: in conclusion, to sum up, in short. To give an opinion: in my opinion, I believe that. To say where: above, below, beside, next to.`),
    pg('Two pets compared', `Dogs and cats are both popular pets. Dogs need walks every day. Cats can look after themselves more. Dogs are loyal and eager to please. Cats are independent.\n\nNow the same text with connectives: Dogs and cats are both popular pets. Dogs need walks every day, whereas cats can look after themselves more. Dogs are loyal and eager to please. Cats, on the other hand, are independent. In conclusion, the best pet depends on the family.`, { fun: 'Good writers read their work aloud. If it sounds jerky, there is usually a missing connective.' }),
  ],
  asks: [
    k(1, 'Which connective shows the ORDER of steps in a recipe?', 'first', ['because', 'however', 'whereas'], '"First", "next" and "then" put steps in order.'),
    k(1, 'Choose the best word: "I took an umbrella ___ it was raining."', 'because', ['however', 'therefore', 'meanwhile'], '"Because" gives the reason for taking the umbrella.'),
    k(1, 'Which connective shows a difference?', 'but', ['so', 'then', 'also'], '"But" joins two ideas that go against each other.'),
    k(1, 'Which word usually comes at the very END of a list of steps?', 'finally', ['first', 'next', 'however'], '"Finally" signals the last step.'),
    k(2, 'Choose the best word: "The shop was closed, ___ we went home."', 'so', ['because', 'although', 'whereas'], 'Going home is the result of the shop being closed, so we need a result word.'),
    k(2, 'Which connective means the same as "as a result"?', 'therefore', ['moreover', 'similarly', 'however'], '"Therefore" also shows that something is a result of what came before.'),
    k(2, 'Which pair of words shows ADDITION?', 'also, moreover', ['so, therefore', 'but, however', 'first, finally'], '"Also" and "moreover" add another idea.'),
    k(2, 'Choose the best word: "Sipho loves maths. ___, his sister prefers art."', 'However', ['Therefore', 'Moreover', 'Finally'], 'The two children have different tastes, so we need a contrast word.'),
    k(2, 'Which connective shows that the writer is giving a personal view?', 'In my opinion', ['As a result', 'At the same time', 'In the same way'], '"In my opinion" tells the reader that what follows is the writer\'s view, not a fact.'),
    k(2, 'Which sentence uses "because" correctly?', 'We were late because the bus broke down.', ['We were late because we missed the bus, so.', 'The bus broke down because we were late.', 'Because we were late, but the bus broke down.'], 'The breakdown is the reason for being late. "Because" must go before the reason.'),
    k(3, 'Which connective best fills the gap? "It was very cold. ___, we still went swimming."', 'However', ['Therefore', 'In addition', 'First'], 'Swimming in the cold is surprising, so we need a word of contrast.'),
    k(3, 'Which sentence has the cause and effect in the wrong order for its meaning?', 'We were hungry, because we ate a big lunch.', ['We ate a big lunch, so we were not hungry.', 'We were not hungry because we ate a big lunch.', 'We ate a big lunch. As a result, we were not hungry.'], 'Eating a big lunch cannot be the reason for being hungry. It is the reason for NOT being hungry.'),
    k(3, 'Which connective belongs in the group: "whereas, although, however"?', 'on the other hand', ['in addition to this', 'as a result of this', 'to give an example'], 'All of these show contrast. "On the other hand" is a contrast phrase too.'),
    k(3, 'Which group of connectives could be used in a set of instructions?', 'first, next, after that, finally', ['however, whereas, although, yet', 'because, since, so, therefore', 'in my opinion, I believe, I think, personally'], 'Instructions need sequence connectives to put the steps in order.'),
    k(3, 'Which connective best joins these ideas? "Lerato practised every day. ___, she won the race."', 'As a result', ['On the other hand', 'In the same way', 'Meanwhile'], 'Winning is the result of practising.'),
    k(3, 'Which word signals a concluding sentence?', 'To sum up', ['Moreover', 'Beside', 'Meanwhile'], '"To sum up" and "in conclusion" tell the reader that the writer is finishing.'),
    k(4, 'Which sentence joins the two ideas best? "Cape Town is windy. Johannesburg is calm."', 'Cape Town is windy, whereas Johannesburg is calm.', ['Cape Town is windy, so Johannesburg is calm.', 'Cape Town is windy, because Johannesburg is calm.', 'Cape Town is windy, therefore Johannesburg is calm.'], 'The two ideas are in contrast. Neither is the reason for or result of the other.'),
    k(4, 'Which pair of sentences uses "similarly" correctly?', 'Zebras eat grass. Similarly, wildebeest graze.', ['Zebras eat grass. Similarly, lions hunt at night.', 'Zebras eat grass. Similarly, they are fast.', 'Zebras eat grass. Similarly, because lions hunt them.'], '"Similarly" links two ideas that are alike: both animals eat grass.'),
    k(4, 'Read: "The river was low. ___ the farmers had little water for their crops." Which connective fits best?', 'As a result,', ['Whereas', 'Although', 'In my opinion,'], 'The low river led to the farmers having little water. That is cause and effect.'),
    k(4, 'In which sentence is the connective in the right place?', 'Although it was hot, we wore our jerseys.', ['We wore our jerseys although it was hot, however.', 'It was hot, because we wore our jerseys.', 'Therefore it was hot we wore our jerseys.'], '"Although" starts a dependent part that is in contrast with the main idea.'),
    k(4, 'Which connective would a writer use to give a reason and then an example?', 'For instance', ['Meanwhile', 'Nevertheless', 'Finally'], '"For instance" and "for example" introduce examples.'),
    k(5, 'The two sentences below are in the wrong order. Which connective shows it? "Finally, we mixed the batter. First, we turned on the oven."', 'It is wrong: "first" must come before "finally".', ['"Finally" and "first" are both contrast words.', 'The order is right because "finally" comes first.', 'There is no problem because the order does not matter.'], '"First" starts a sequence and "finally" ends it, so "Finally" cannot come before "First".'),
    k(5, 'Which sentence uses a contrast connective where a cause connective is needed?', 'The match was cancelled, however it was raining.', ['The match was cancelled because it was raining.', 'It was raining, so the match was cancelled.', 'The match was cancelled. The reason was the rain.'], 'The rain is the reason, so "however" (contrast) is wrong. "Because" or "so" is needed.'),
    k(5, 'A learner writes: "I like soup. I like bread. I like cheese." Which rewrite is the smoothest and still correct?', 'I like soup, and I also like bread and cheese.', ['I like soup, but I also like bread and cheese.', 'I like soup, so I also like bread and cheese.', 'I like soup because I also like bread and cheese.'], 'All three ideas are alike (things the writer likes), so we need addition words, not contrast or cause.'),
  ],
};


// ───────────────────────── Unit 33: pronoun types ─────────────────────────

const PRO_TREE = `
<g stroke="#333" stroke-width="2" fill="none"><path d="M200 70 L40 170M200 70 L108 170M200 70 L178 170M200 70 L250 170M200 70 L318 170M200 70 L370 170"/></g>
<circle cx="200" cy="48" r="30" fill="#ffe9a8" stroke="#333" stroke-width="2"/>
<circle cx="40" cy="190" r="26" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="108" cy="190" r="26" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<circle cx="178" cy="190" r="26" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<circle cx="250" cy="190" r="26" fill="#e6ddf8" stroke="#333" stroke-width="2"/>
<circle cx="318" cy="190" r="26" fill="#f9d6e6" stroke="#333" stroke-width="2"/>
<circle cx="370" cy="190" r="22" fill="#d2f0ee" stroke="#333" stroke-width="2"/>
`;

const U33: Unit = {
  id: 'english-pronouns-types',
  title: B('Voornaamwoorde van alle soorte', 'Relative, interrogative and indefinite pronouns'),
  blurb: B('Who, which, whose, someone: die hele voornaamwoordfamilie.', 'Who, which, whose, someone: meet the whole pronoun family.'),
  pic: 'busts-in-silhouette',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 3, 'Relative pronouns'),
    cap('L', 6, 1, 'Interrogative pronouns'),
    cap('L', 6, 3, 'Interrogative, demonstrative and indefinite pronouns'),
  ],
  pages: [
    pg('The pronoun family', `A pronoun takes the place of a noun so that we do not repeat it. "Thandi lost Thandi's lunch box" sounds odd. "Thandi lost her lunch box" sounds right.\n\nYou already know personal pronouns (I, you, she, they) and possessive pronouns (mine, hers, ours). In this unit we add four more kinds: relative, interrogative, demonstrative and indefinite pronouns. Each kind does a different job in a sentence.`, { diagram: { svg: PRO_TREE, parts: [
      part('root', 200, 48, 'Pronouns', 'Words that stand in for nouns.'),
      part('pers', 40, 190, 'Personal', 'I, you, he, she, it, we, they, me, him, her, us, them.'),
      part('poss', 108, 190, 'Possessive', 'mine, yours, his, hers, ours, theirs: no apostrophe!'),
      part('rel', 178, 190, 'Relative', 'who, whom, whose, which, that, where: they join a describing part to a noun.'),
      part('int', 250, 190, 'Interrogative', 'who, whom, whose, what, which: they ask questions.'),
      part('dem', 318, 190, 'Demonstrative', 'this, that, these, those: they point at things.'),
      part('ind', 370, 190, 'Indefinite', 'someone, anyone, everyone, nobody, anything: no particular person or thing.'),
    ] } }),
    pg('Relative pronouns', `A relative pronoun joins a describing part to a noun and avoids repeating it.\n\nwho: for people (The girl who won the race is my cousin.)\nwhich: for things and animals (The book, which is on the desk, is mine.)\nthat: for people or things (The tree that fell was old.)\nwhose: for ownership (The boy whose bike was stolen reported it.)\nwhere: for places (This is the town where my gran was born.)\n\nUse a comma before "which" when the extra detail could be left out. We do not use a comma before "that".`),
    pg('Questions and pointing words', `Interrogative pronouns ask questions: Who took my pen? What is in the box? Which one is yours? Whose is this?\n\n"Who" asks about the subject: Who saw the thief? "Whom" asks about the object, and is common after a preposition: To whom did you give the key?\n\nDemonstrative pronouns point to things and stand alone: this and these (near), that and those (far). "I like that." (pronoun) but "I like that cake." (here "that" describes the cake, so it is not a pronoun).`),
    pg('Someone, anyone, nobody', `Indefinite pronouns do not name a particular person or thing: someone, anyone, everyone, nobody, something, anything, everything, nothing, anywhere.\n\nThey take singular verbs: Everyone is here. Nobody has seen it.\n\nThe missing lunch box: Lwazi's blue lunch box was missing. "Anyone who was in the classroom could have taken it," said Mrs Pillay. Nobody had seen anything. Then Lwazi remembered something: he had left it on the bus.`, { pic: 'backpack' }),
  ],
  asks: [
    k(1, 'Which word is a relative pronoun? "The girl who won the race is my cousin."', 'who', ['girl', 'race', 'cousin'], '"Who" joins the describing part "won the race" to the noun "girl".'),
    k(1, 'Which pronoun do we use to join a describing part to a PERSON? "The man ___ fixed our roof is Mr Khoza."', 'who', ['which', 'where', 'whose'], '"Who" is for people.'),
    k(1, 'Which of these is an indefinite pronoun?', 'someone', ['themselves', 'ourselves', 'whom'], '"Someone" does not name a particular person.'),
    k(1, 'Choose the word: "The boy ___ bicycle was stolen reported it."', 'whose', ['who', 'which', 'that'], '"Whose" shows ownership: the bicycle belongs to the boy.'),
    k(2, 'Choose the word: "The soup, ___ was very hot, burnt my tongue."', 'which', ['who', 'whose', 'where'], '"Which" is for things, and the comma shows it is extra detail.'),
    k(2, 'Choose the word: "This is the town ___ my gran was born."', 'where', ['who', 'whose', 'whom'], '"Where" is the relative pronoun for places.'),
    k(2, 'Which sentence contains an interrogative pronoun?', 'What did you find under the bed?', ['I found the keys that were lost.', 'Nobody saw the thief.', 'Those are my shoes.'], '"What" asks a question. The others contain a relative, an indefinite and a demonstrative pronoun.'),
    k(2, 'What kind of pronoun is "those" in "Those are my shoes"?', 'demonstrative', ['relative', 'interrogative', 'indefinite'], '"Those" points at things far from the speaker and stands alone.'),
    k(2, 'Which sentence has an indefinite pronoun?', 'Someone left the gate open.', ['Whose gate is open this morning?', 'That gate is open again.', 'The man who left is gone now.'], '"Someone" is indefinite. "Whose" is interrogative, "that" demonstrative and "who" relative.'),
    k(2, 'Choose the correct verb: "Everyone ___ here."', 'is', ['are', 'were', 'have'], '"Everyone" is an indefinite pronoun and takes a singular verb.'),
    k(3, 'Which sentence joins "The girl won a prize. The girl lives next door." correctly?', 'The girl who lives next door won a prize.', ['The girl which lives next door won a prize.', 'The girl whose lives next door won a prize.', 'The girl where lives next door won a prize.'], '"Who" is the relative pronoun for a person that does something.'),
    k(3, 'Choose the word: "The dog ___ ears are floppy is a beagle."', 'whose', ['who', 'which', 'where'], 'The ears belong to the dog, so we need the ownership word "whose".'),
    k(3, 'In "Whose jacket is this?" which word is the interrogative pronoun?', 'Whose', ['jacket', 'is', 'this'], '"Whose" asks who owns the jacket. ("This" is a demonstrative pronoun, and "jacket" is a noun.)'),
    k(3, 'Which sentence contains a demonstrative pronoun standing alone?', 'I like that.', ['I like that cake.', 'I like the cake that you baked.', 'I like whoever came.'], 'In "I like that." the word "that" replaces a noun. In "that cake" it describes the noun.'),
    k(3, 'Which sentence is correct?', 'Nobody has seen my pencil case.', ['Nobody have seen my pencil case.', 'Nobody have not seen my pencil case.', 'Nobody are seeing my pencil case.'], '"Nobody" is singular, so the verb is "has".'),
    k(3, 'Choose the word: "Do you know ___ took my lunch box?"', 'who', ['whose', 'where', 'whom'], '"Who" asks about the person who did the action (the subject).'),
    k(4, 'Which sentence uses "whom" correctly?', 'To whom did you give the key?', ['Whom took the key?', 'Whom is at the door?', 'The girl whom won the race is tall.'], '"Whom" is used for the object, and often follows a preposition such as "to".'),
    k(4, 'In "The tree that fell was an old gum", what kind of pronoun is "that"?', 'relative', ['demonstrative', 'interrogative', 'indefinite'], '"That" joins "fell" to the noun "tree", so it is a relative pronoun.'),
    k(4, 'Which sentence uses "which" correctly?', 'The car, which is red, is Dad\'s.', ['The man, which is tall, is my uncle.', 'The girl which sang is my friend.', 'The woman which owns the shop is kind.'], '"Which" is for things and animals, never for people.'),
    k(4, 'In which sentence is "that" a RELATIVE pronoun?', 'The cake that Gran baked is gone.', ['That is a very big cake, Mandla.', 'I want that one on the shelf.', 'Who baked that cake for the party?'], 'Only in the first does "that" join "Gran baked" to the noun "cake".'),
    k(4, 'Which sentence contains both an indefinite and a relative pronoun?', 'Everyone who came enjoyed it.', ['Whose bag is this on the floor?', 'Someone took mine from the desk.', 'The girl who won the race is tall.'], '"Everyone" is indefinite and "who" is relative.'),
    k(5, 'Which sentence has no mistake?', 'Nobody knows whose bag this is.', ['Nobody know whose bag this is.', 'Nobody knows who\'s bag this is.', 'Nobody knows which bag whose this is.'], '"Nobody" takes "knows". "Whose" shows ownership; "who\'s" means "who is".'),
    k(5, 'Read: "Anyone who was in the classroom could have taken it." Which word is the relative pronoun?', 'who', ['Anyone', 'could', 'taken'], '"Anyone" is indefinite. "Who" joins "was in the classroom" to "anyone".'),
    k(5, 'Which statement about "who" is true?', 'It asks a question in "Who is it?" and joins in "the man who sang".', ['It is always an interrogative pronoun, in whatever sentence it is used.', 'It is relative in both "Who is it?" and "the man who sang".', 'It is indefinite in "Who is it?" and demonstrative in "the man who sang".'], 'The same word can do different jobs: asking a question, or joining a describing part to a noun.'),
    k(5, 'Which sentence uses the pronoun "that" correctly to join two ideas?', 'The bus that we missed was full.', ['The bus whom we missed was full.', 'The bus where we missed was full.', 'The bus whose we missed was full.'], '"That" can refer to things. "Whom" is for people, "where" for places and "whose" for ownership.'),
  ],
};

// ───────────────────────── Unit 34: gerunds and infinitives ─────────────────────────

const VERB_MACHINE = `
<rect x="20" y="115" width="70" height="50" rx="10" fill="#ffe9a8" stroke="#333" stroke-width="2"/>
${ARROW('M92 140 H128 M120 132 L128 140 L120 148')}
<rect x="130" y="40" width="110" height="220" rx="16" fill="#cfe8f7" stroke="#333" stroke-width="3"/>
<circle cx="185" cy="150" r="34" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M170 150 L185 135 L200 150 L185 165Z" fill="#ffb15e" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2" fill="none"><path d="M242 70 H270M242 120 H270M242 170 H270M242 220 H270"/></g>
<rect x="272" y="50" width="115" height="40" rx="8" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="272" y="100" width="115" height="40" rx="8" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<rect x="272" y="150" width="115" height="40" rx="8" fill="#e6ddf8" stroke="#333" stroke-width="2"/>
<rect x="272" y="200" width="115" height="40" rx="8" fill="#f9d6e6" stroke="#333" stroke-width="2"/>
`;

const U34: Unit = {
  id: 'english-gerunds-infinitives',
  title: B('Gerundium en infinitief', 'Gerunds, infinitives and finite verbs'),
  blurb: B('Een werkwoord, baie gedaantes: speel, om te speel, speel as selfstandige naamwoord.', 'One verb, many shapes: play, to play, playing, played.'),
  pic: 'gear',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Finite and infinite verbs'),
    cap('L', 5, 2, 'Gerunds and infinitives'),
    cap('L', 6, 2, 'Finite verbs and infinitives'),
    cap('L', 6, 3, 'Gerunds and participles'),
  ],
  pages: [
    pg('Finite or not?', `A finite verb is a verb that has a subject and shows tense. It changes to fit the subject and the time: Thabo plays. Thabo played. The children play.\n\nSome verb forms do not show tense or person. They are called non-finite. There are three kinds that we use all the time: the infinitive (to play), the gerund (playing, used as a noun) and the participle (playing or played, used to describe or to help make a tense).\n\nEvery full sentence needs at least one finite verb.`, { diagram: { svg: VERB_MACHINE, parts: [
      part('in', 55, 140, 'The verb "play"', 'The plain verb goes into the machine.'),
      part('mach', 185, 150, 'The verb machine', 'Same verb, four different shapes with four different jobs.'),
      part('inf', 330, 70, 'Infinitive', 'to play: to + the plain verb. "I want to play."'),
      part('ger', 330, 120, 'Gerund', 'playing used as a noun. "Playing is fun."'),
      part('pp1', 330, 170, 'Present participle', 'playing as part of a verb or as an adjective. "She is playing." "the playing children"'),
      part('pp2', 330, 220, 'Past participle', 'played in "have played" or as an adjective: "a played-out joke".'),
    ] } }),
    pg('The infinitive', `The infinitive is "to" + the plain verb: to swim, to read, to win. It names an action without saying who does it or when.\n\nShe wants to swim. (finite verb "wants", infinitive "to swim")\n\nVerbs that are followed by an infinitive: want, hope, decide, promise, refuse, plan, learn.\n\nHe decided to leave. They refused to answer. I hope to visit Kruger.\n\nThe infinitive can also be the subject: To win is not everything.`),
    pg('The gerund', `A gerund is the -ing form of a verb used as a noun. It can be the subject: Swimming is fun. It can be an object: She enjoys swimming. It can come after a preposition: He is good at drawing.\n\nVerbs followed by a gerund: enjoy, finish, avoid, practise, mind, suggest.\n\nShe practises dancing every day. He avoids speaking in public.\n\nNotice "look forward to meeting you". Here "to" is a preposition, so a gerund follows it.`, { fun: 'A gerund looks exactly like a present participle. You can only tell them apart by their job in the sentence.' }),
    pg('Participles', `A present participle is the -ing form used as part of a verb (She is swimming) or as an adjective (a running tap, a sleeping lion). A past participle is the form used in "have played" or "was broken", or as an adjective (broken glass, a closed door).\n\nHow do you tell a gerund from a present participle? A gerund works as a noun: Swimming is fun. A present participle describes, or helps make a verb: The swimming children laughed.\n\nA passage: Zanele enjoys swimming and hopes to join the school team. Reading is her second love, but running tires her out. She plans to train harder this year.`),
  ],
  asks: [
    k(1, 'Which of these is an infinitive?', 'to swim', ['swimming', 'swims', 'swam'], 'An infinitive is "to" + the plain verb.'),
    k(1, 'Which word is a gerund? "Reading is fun."', 'Reading', ['is', 'fun', 'There is no gerund.'], '"Reading" is an -ing form that works as a noun (the subject).'),
    k(1, 'Which word is the finite verb in "Thabo likes to play"?', 'likes', ['to play', 'Thabo', 'to'], '"Likes" has a subject (Thabo) and shows tense. "To play" is an infinitive.'),
    k(1, 'Choose the correct form: "She wants ___ a doctor."', 'to be', ['being', 'will be', 'been'], '"Want" is followed by an infinitive.'),
    k(2, 'Which sentence has a gerund as its subject?', 'Swimming keeps you fit.', ['She is swimming.', 'The swimming kids laughed.', 'We went to swim.'], 'In the first sentence "Swimming" is a noun doing the job of subject.'),
    k(2, 'Choose the correct form: "He enjoys ___."', 'playing', ['to play', 'play', 'played'], '"Enjoy" is followed by a gerund.'),
    k(2, 'Choose the correct form: "We decided ___ early."', 'to leave', ['leaving', 'leaves', 'will leave'], '"Decide" is followed by an infinitive.'),
    k(2, 'What is a finite verb?', 'A verb that has a subject and shows tense.', ['A verb that always ends in -ing, like running.', 'A verb that has "to" in front of it, like to run.', 'A verb that works as a noun, like swimming.'], 'Finite verbs change with the subject and the time of the action.'),
    k(2, 'In "The running tap wasted water", which word is a present participle used as an adjective?', 'running', ['wasted water', 'the tap', 'water'], '"Running" describes the noun "tap".'),
    k(2, 'In "The broken window was replaced", which word is a past participle used as an adjective?', 'broken', ['window', 'was', 'replaced'], '"Broken" describes the noun "window". (The word "replaced" is part of the verb.)'),
    k(3, 'Choose the correct form: "Lerato is good at ___."', 'drawing', ['to draw', 'will draw', 'drawn'], 'After a preposition ("at") we use a gerund.'),
    k(3, 'Which verb is followed by a gerund?', 'finish', ['want', 'hope', 'refuse'], 'We say "finish reading". The other three are followed by an infinitive.'),
    k(3, 'Which sentence is correct?', 'She refused to answer.', ['She refused answering.', 'She refused answer.', 'She refused answered.'], '"Refuse" is followed by an infinitive.'),
    k(3, 'In which sentence is "swimming" a gerund?', 'Swimming is good exercise.', ['She is swimming now.', 'The swimming boy waved.', 'Swimming across the river, he saw a crocodile.'], 'Only in the first is "swimming" a noun (the subject).'),
    k(3, 'Which sentence has exactly TWO non-finite verbs?', 'She enjoys swimming and hopes to win.', ['She swims and runs in the pool every day.', 'The team trains in the hall every day.', 'She wants to win the race on Saturday.'], '"Swimming" (gerund) and "to win" (infinitive) are non-finite. The finite verbs are "enjoys" and "hopes".'),
    k(3, 'Which of these forms of "swim" is finite?', 'swims', ['swimming', 'to swim', 'swum'], '"Swims" shows present tense and agrees with a singular subject.'),
    k(4, 'In "Playing in the sun makes me want to sleep", which two words are a gerund and an infinitive?', 'Playing, to sleep', ['makes, to sleep', 'Playing, makes me', 'want, to sleep'], '"Playing" works as a noun (subject) and "to sleep" is "to" + verb. "Makes" and "want" are finite.'),
    k(4, 'In "I saw a sleeping lion", what is "sleeping"?', 'a participle used as an adjective', ['a gerund working as the subject', 'an infinitive used after the verb "saw"', 'a finite verb that shows tense'], '"Sleeping" describes the lion. It does not work as a noun.'),
    k(4, 'Which sentence is correct?', 'I look forward to meeting you.', ['I look forward to meet you.', 'I look forward meeting you.', 'I look forward to be meeting you.'], 'In "look forward to", "to" is a preposition, so it must be followed by a gerund.'),
    k(4, 'In which sentence is a gerund the OBJECT of the verb?', 'Thabo hates cleaning his room.', ['Cleaning his room is very tiring.', 'He is cleaning his room now.', 'He wants to clean his room.'], 'In the first, "cleaning his room" is what Thabo hates. In the second it is the subject.'),
    k(4, 'Which of these is NOT a non-finite form of "sing"?', 'sings', ['to sing', 'singing', 'sung'], '"Sings" is finite: it shows present tense for a singular subject.'),
    k(5, 'Which sentence uses a gerund and an infinitive correctly?', 'Lindiwe practises dancing because she hopes to win.', ['Lindiwe practises to dance because she hopes winning.', 'Lindiwe practises dance because she hopes to winning.', 'Lindiwe practising dances because she hopes win.'], '"Practise" takes a gerund, and "hope" takes an infinitive.'),
    k(5, 'In "Running late, Sipho grabbed his bag", what is "running"?', 'a participle describing Sipho', ['a gerund used as the subject', 'an infinitive with "to" left out', 'a finite verb that shows tense'], '"Running late" describes Sipho. It is not a noun, so it is not a gerund.'),
    k(5, 'Which sentence has a mistake with the verb form?', 'He avoids to speak in public.', ['She enjoys singing in the shower.', 'They hope to visit Kruger.', 'Seeing is believing.'], '"Avoid" is followed by a gerund: "He avoids speaking in public."'),
  ],
};


// ───────────────────────── Unit 35: sound devices and interjections ─────────────────────────

const POEM_LINES = `
<rect x="20" y="20" width="360" height="260" rx="14" fill="#fffaf0" stroke="#333" stroke-width="2"/>
<g fill="#ddd" stroke="none">
<rect x="40" y="40" width="300" height="12" rx="6"/><rect x="40" y="70" width="270" height="12" rx="6"/><rect x="40" y="100" width="240" height="12" rx="6"/>
<rect x="40" y="130" width="250" height="12" rx="6"/><rect x="40" y="160" width="280" height="12" rx="6"/><rect x="40" y="190" width="220" height="12" rx="6"/>
<rect x="40" y="220" width="300" height="12" rx="6"/><rect x="40" y="250" width="260" height="12" rx="6"/></g>
<rect x="40" y="40" width="300" height="12" rx="6" fill="#ffd9a8" stroke="#333" stroke-width="2"/>
<rect x="40" y="70" width="150" height="12" rx="6" fill="#d9c9f6" stroke="#333" stroke-width="2"/>
<rect x="40" y="100" width="55" height="12" rx="6" fill="#f6b8b8" stroke="#333" stroke-width="2"/>
<rect x="40" y="130" width="180" height="12" rx="6" fill="#bfe3f7" stroke="#333" stroke-width="2"/>
<rect x="40" y="160" width="90" height="12" rx="6" fill="#bfe3f7" stroke="#333" stroke-width="2"/>
<rect x="150" y="160" width="130" height="12" rx="6" fill="#c9eab0" stroke="#333" stroke-width="2"/>
<rect x="40" y="190" width="60" height="12" rx="6" fill="#f9e08a" stroke="#333" stroke-width="2"/>
<rect x="40" y="220" width="300" height="12" rx="6" fill="#ffd9a8" stroke="#333" stroke-width="2"/>
`;

const U35: Unit = {
  id: 'english-sound-devices',
  title: B('Klankstyle en tussenwerpsels', 'Sound devices and interjections'),
  blurb: B('Laat jou woorde dreun, pluk en kraak.', 'Make your words rumble, plink and crash.'),
  pic: 'musical-note',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 3, 'Alliteration'),
    cap('L', 5, 1, 'Onomatopoeia'),
    cap('L', 5, 2, 'Alliteration, assonance, consonance and interjections'),
  ],
  pages: [
    pg('Playing with sounds', `Poets and storytellers choose words for how they sound, not only for what they mean. These are called sound devices.\n\nAlliteration is the repetition of the same starting sound: "big brown bear". It is the sound, not the letter, that counts: "knee" and "nest" alliterate, but "city" and "cat" do not.\n\nAssonance is the repetition of a vowel sound in nearby words: "The green leaves seem to dream."\n\nConsonance is the repetition of a consonant sound, often at the end or in the middle of words: "The black truck stuck in the thick muck."`),
    pg('Words that sound like what they mean', `Onomatopoeia (say it: on-o-mat-o-PEE-a) is a word that imitates a sound: buzz, hiss, crash, splash, sizzle, plink. When you read the word, you almost hear the thing.\n\nAn interjection is a short word that shows a sudden feeling: Wow! Ouch! Yuck! Hooray! It often stands alone and is followed by an exclamation mark.\n\nThe sausages sizzled on the braai. (onomatopoeia)\nOuch! I burnt my finger. (interjection)`, { pic: 'fire' }),
    pg('Repeating on purpose', `Repetition means using the same word or line again. A refrain is a line or group of lines repeated at regular places in a poem or song, often at the end of each verse.\n\nWhy repeat? To make the main idea stronger, to give the poem a rhythm, to build excitement, and to make it easy to remember. Think of the chorus of a song.\n\nWhen you analyse a poem, always ask: What is the effect of this device? Naming it is only half the job. Explain what it does for the reader.`),
    pg('Storm song', `The storm is coming, the storm is coming!\nThe sky grumbles, rumbles, tumbles,\nthen CRASH! The thunder cracks.\nRain drums on the roof of tin,\nplink, plonk, plink, plack.\nWhoosh! The wind whips washing wild.\nWow! The whole street waves.\nThe storm is going, the storm is going,\nand the sun dries up the day.\n\nSee how many devices you can spot: alliteration (whips washing wild), onomatopoeia (crash, plink, whoosh), an interjection (Wow!), and a refrain (the storm is coming).`, { pic: 'cloud-with-lightning-and-rain', diagram: { svg: POEM_LINES, parts: [
      part('refrain', 330, 46, 'Refrain', 'The first and last lines repeat "the storm is coming/going" to frame the poem and stress its main idea.'),
      part('rumble', 120, 76, 'Rhyme and assonance', 'grumbles, rumbles, tumbles repeat the same "um" sound, like rolling thunder.'),
      part('crash', 75, 106, 'Onomatopoeia', '"CRASH" sounds like the thunder it describes.'),
      part('plink', 150, 136, 'Onomatopoeia', 'plink, plonk, plink, plack imitate raindrops on a tin roof.'),
      part('whips', 215, 166, 'Alliteration', 'whips washing wild repeats the "w" sound, like the wind.'),
      part('wow', 85, 196, 'Interjection', '"Wow!" shows the sudden feeling of the speaker.'),
    ] } }),
  ],
  asks: [
    k(1, 'Which phrase has alliteration?', 'big brown bear', ['tall green tree', 'a very old house', 'a hot sunny day'], 'The words "big brown bear" all begin with the same sound, /b/.'),
    k(1, 'Which word is onomatopoeic?', 'buzz', ['bee', 'yellow', 'hive'], 'The word "buzz" imitates the sound of a bee.'),
    k(1, 'Which of these is an interjection?', 'Ouch!', ['Table', 'Slowly', 'Because'], 'An interjection shows a sudden feeling, such as pain.'),
    k(1, 'A line repeated at regular places in a poem is called a ___.', 'refrain', ['stanza', 'simile', 'interjection'], 'A refrain is repeated, like the chorus of a song.'),
    k(2, 'Which word imitates a sound?', 'splash', ['puddle', 'swimming', 'ocean'], '"Splash" sounds like water hitting something.'),
    k(2, 'Which line contains alliteration?', 'Thabo thumped the thick door.', ['The cat sat on the warm mat.', 'She opened the old gate slowly.', 'Rain fell on the roof all night.'], '"Thabo thumped the thick" all start with the "th" sound.'),
    k(2, 'What is assonance?', 'repeated vowel sounds in nearby words', ['the repetition of the starting sound of words', 'a word that sounds like the thing it names', 'a line repeated at the end of each verse'], '"The green leaves seem to dream" repeats the long "ee" vowel.'),
    k(2, 'What is consonance?', 'repeated consonant sounds in nearby words', ['the repetition of a vowel sound in nearby words', 'a word whose sound matches its meaning', 'a short word that shows a sudden feeling'], 'In "black truck stuck", the final "k" sound is repeated.'),
    k(2, 'Which sentence has an interjection?', 'Wow! That is a huge elephant.', ['That elephant is huge and grey.', 'Is that a huge elephant, Dad?', 'Look at the huge elephant there.'], '"Wow!" is the interjection: it shows surprise.'),
    k(2, 'Which word best imitates the sound of sausages frying on a braai?', 'sizzle', ['steam', 'warm', 'delicious'], '"Sizzle" is onomatopoeic.'),
    k(3, 'Which line repeats the same vowel sound in several words?', 'The green leaves seem to dream.', ['Big Bheki bounced the ball.', 'Crash! Bang! Boom!', 'The storm is coming, the storm is coming.'], 'The long "ee" sound appears in green, leaves, seem and dream: assonance.'),
    k(3, 'What is the effect of onomatopoeia such as "plink, plonk" in a poem?', 'It lets the reader hear the sound.', ['It makes every line of the poem rhyme.', 'It tells us what time of day it is.', 'It shows that the poem is very sad.'], 'Sound words make the description more lively and real.'),
    k(3, 'Which is the best example of consonance?', 'The black truck stuck in thick muck.', ['Brave Bongani bounced the big ball.', 'Crash! Boom! Bang! went the thunder.', 'The green leaves seem to dream softly.'], 'The final "k" sound repeats.'),
    k(3, 'A poet repeats "The storm is coming" at the start. What is the main effect?', 'It stresses the main idea and gives the poem a rhythm.', ['It makes the poem longer without adding any real meaning.', 'It hides the meaning from the reader so nobody understands.', 'It shows that the poet ran out of other ideas.'], 'A refrain stresses the main idea and helps the poem to be remembered.'),
    k(3, 'Which word is NOT onomatopoeic?', 'slowly', ['hiss', 'crash', 'sizzle'], '"Slowly" describes how something is done. It does not imitate a sound.'),
    k(3, 'Which interjection fits? Stepping on a thorn, Thabo shouted "___!"', 'Ouch', ['Wow', 'Hooray', 'Yum'], '"Ouch" shows sudden pain.'),
    k(4, 'Which pair of words alliterates?', 'knee, nest', ['city, cat', 'chef, chair', 'gem, goat'], '"Knee" and "nest" both start with the /n/ sound. Alliteration depends on sound, not spelling.'),
    k(4, 'Which sentence has alliteration AND onomatopoeia?', 'Wild wasps whizz and buzz.', ['Big bears bite berries.', 'Crash! Boom! Bang!', 'The green leaves seem to dream.'], '"Wild wasps whizz" repeats the /w/ sound, and "buzz" imitates a sound.'),
    k(4, 'Why might a poet use short, sharp words such as "crash", "crack" and "snap" in a storm poem?', 'Their sharp sounds suit a storm\'s sudden noises.', ['Short words are easier for children to spell.', 'All poems must be written in short, simple words.', 'Because they all rhyme with the word "storm".'], 'Good poets choose sounds that match the mood or action.'),
    k(4, 'Which sentence has alliteration of the "sh" sound?', 'She sells shiny shells by the shore.', ['Chip chose cheese and chips for lunch.', 'The cat sat still on the warm mat.', 'Many monkeys munch ripe mangoes daily.'], '"She sells shiny shells" all start with /sh/. "Many monkeys munch mangoes" alliterates, but with /m/.'),
    k(4, 'Which statement is true?', 'Alliteration depends on starting sounds, not spelling.', ['Alliteration repeats vowel sounds inside nearby words.', 'Alliteration only works with words that start with "s".', 'Alliteration is a word that imitates a sound or noise.'], '"Phone" and "fish" alliterate because both begin with /f/.'),
    k(5, 'Which sentence contains an interjection, alliteration AND onomatopoeia?', 'Wow! The wild wind went whoosh.', ['The wild wind blew hard all night.', 'Wow! The wind blew hard all night.', 'Crash! The thunder cracked loudly.'], '"Wow" is the interjection, "wild wind went" repeats the /w/ sound, and "whoosh" imitates the sound of wind.'),
    k(5, 'Read: "Drip, drip, drip. The tap is leaking. Drip, drip, drip. I cannot sleep." Which two devices work together?', 'onomatopoeia and repetition', ['alliteration and assonance', 'simile and metaphor', 'interjection and personification'], '"Drip" imitates a sound, and repeating it shows how annoying the sound is.'),
    k(5, 'Which statement is correct?', 'Alliteration and onomatopoeia can appear together.', ['A word can only ever use one sound device at a time.', 'Onomatopoeia is always an interjection in a poem.', 'Alliteration must always contain a sound word.'], '"Buzzing bees" repeats /b/ at the start and "buzzing" imitates a sound.'),
  ],
};

// ───────────────────────── Unit 36: homophones, homonyms, polysemes ─────────────────────────

const BAT_PIC = `
<rect x="10" y="10" width="185" height="280" rx="14" fill="#e8f0fb" stroke="#333" stroke-width="2"/>
<rect x="205" y="10" width="185" height="280" rx="14" fill="#fdf0d5" stroke="#333" stroke-width="2"/>
<path d="M102 130 C85 100 50 90 22 110 C40 118 45 135 50 150 C65 140 80 150 90 170 C96 152 102 145 102 130Z" fill="#8b7aa8" stroke="#333" stroke-width="2"/>
<path d="M102 130 C119 100 154 90 182 110 C164 118 159 135 154 150 C139 140 124 150 114 170 C108 152 102 145 102 130Z" fill="#8b7aa8" stroke="#333" stroke-width="2"/>
<ellipse cx="102" cy="165" rx="14" ry="28" fill="#6f5f8a" stroke="#333" stroke-width="2"/>
<circle cx="102" cy="132" r="14" fill="#6f5f8a" stroke="#333" stroke-width="2"/>
<path d="M92 122 L90 106 L100 116Z M112 122 L114 106 L104 116Z" fill="#6f5f8a" stroke="#333" stroke-width="2"/>
<circle cx="97" cy="132" r="2.5" fill="#fff"/><circle cx="107" cy="132" r="2.5" fill="#fff"/>
<rect x="293" y="35" width="14" height="70" rx="5" fill="#a0724a" stroke="#333" stroke-width="2"/>
<path d="M280 105 H320 L326 250 Q300 270 274 250Z" fill="#e8c27a" stroke="#333" stroke-width="2"/>
<path d="M300 120 V240" stroke="#c8a050" stroke-width="2"/>
<circle cx="300" cy="285" r="0" fill="none"/>
`;

const U36: Unit = {
  id: 'english-homophones',
  title: B('Homofone, homonieme en poliseme', 'Homophones, homonyms and words with many meanings'),
  blurb: B('Dieselfde klank, ander woord. Dieselfde woord, ander betekenis.', 'The same sound, a different word. The same word, a different meaning.'),
  pic: 'ear',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 5, 3, 'Homophones, homonyms and polysemy'),
    cap('L', 5, 4, 'Homophones, homonyms and polysemy'),
    cap('L', 6, 4, 'Multiple meaning and ambiguity'),
  ],
  pages: [
    pg('Homophones: same sound, different spelling', `Homophones are words that sound the same but have different spellings and different meanings.\n\nthere (place), their (belonging to them), they're (they are)\nto (towards), too (also, or more than enough), two (the number 2)\nwrite (put words on paper), right (correct, or the opposite of left)\nwhole (all of it), hole (an opening)\nhear (with your ears), here (in this place)\nweather (rain, sun, wind), whether (if)\n\nOnly the context (the other words in the sentence) tells you which spelling to choose.`),
    pg('Homonyms: same spelling, same sound', `A homonym is a word with the same spelling and the same sound as another word, but a completely different, unrelated meaning.\n\nbat: a flying animal / a stick for hitting a ball\nbark: the skin of a tree / the sound a dog makes\nbank: where you keep money / the side of a river\n\nTo choose the right meaning, look at the sentence: "The bat flew out of the cave" is about an animal. "He swung the bat" is about cricket.`, { diagram: { svg: BAT_PIC, parts: [
      part('animal', 102, 150, 'bat: a flying animal', 'A small flying mammal that sleeps upside down in caves and roofs.'),
      part('cricket', 300, 180, 'bat: a cricket bat', 'A flat wooden bat used to hit the ball. The word is spelt and sounds the same, but the meaning is unrelated.'),
      part('word', 200, 150, 'One word, two meanings', 'When two unrelated meanings share the same spelling and sound they are called homonyms.'),
    ] } }),
    pg('Polysemes and paronyms', `A polyseme is one word with several RELATED meanings.\n\nfoot: of a person, of a mountain (the bottom), of a bed (the end where your feet go)\nmouth: of a person, of a river (the opening where it meets the sea)\n\nThe meanings are connected: they share an idea. Homonyms are different: nothing connects a bat that flies with a bat for cricket.\n\nParonyms are words that look or sound similar but have different meanings: affect (to change something) and effect (the result), accept (to take) and except (leaving out), quiet (silent) and quite (rather).`),
    pg('Mandla\'s mixed-up note', `Mandla was in a hurry and wrote this note to his mother:\n\n"Their was a hole lot of rain, so I went too the shop right away. I want to by some bread. They're are two loaves left, and I will bring the change back."\n\nMandla made five mistakes. The note should read: "There was a whole lot of rain, so I went to the shop right away. I want to buy some bread. There are two loaves left, and I will bring the change back."`, { fun: 'Spellcheckers on computers cannot always find homophone mistakes, because each wrong word is still a real word. Careful readers still need to check.' }),
  ],
  asks: [
    k(1, 'Choose the word: "I can ___ the birds singing."', 'hear', ['here', 'hair', 'ear'], '"Hear" is what we do with our ears. "Here" means in this place.'),
    k(1, 'Choose the word: "Please ___ your name on the page."', 'write', ['right', 'rite', 'wrote'], '"Write" is to put words on paper.'),
    k(1, 'Which word means "also"?', 'too', ['to', 'two', 'tow'], '"Too" means "also" or "more than enough".'),
    k(1, 'Which word means "all of something"?', 'whole', ['hole', 'whale', 'hollow'], '"Whole" means all of it. A "hole" is an opening.'),
    k(2, 'Choose the word: "___ going to the park." (They are)', 'They\'re', ['Theirs', 'There\'s', 'Theyre'], '"They\'re" is short for "they are".'),
    k(2, 'Choose the word: "The learners put ___ bags on the shelf."', 'their', ['there', 'they\'re', 'thare'], '"Their" shows that the bags belong to the learners.'),
    k(2, 'What is a homophone?', 'a word that sounds like another but is spelt differently', ['a word with the same spelling as another but a different meaning', 'a word that means the same as another word, such as big and large', 'two words that rhyme with each other, such as cat and hat'], '"Write" and "right" sound the same but are spelt differently.'),
    k(2, 'What is a homonym?', 'a word spelt and said like another, but with another meaning', ['a word that sounds the same but is spelt differently, like pair and pear', 'a word that means the opposite of another word, like hot and cold', 'a word that was borrowed from another language long ago'], 'Bat (animal) and bat (cricket) are spelt and said the same way.'),
    k(2, 'Which word is a homonym?', 'bark', ['write', 'quick', 'tall'], '"Bark" can mean the skin of a tree or the sound a dog makes.'),
    k(2, 'Choose the word: "The ___ in Cape Town changes quickly."', 'weather', ['whether', 'wetter', 'whither'], '"Weather" is about rain, sun and wind. "Whether" means "if".'),
    k(3, 'Which sentence uses all three words correctly?', 'They\'re putting their bags over there.', ['Their putting there bags over they\'re.', 'There putting they\'re bags over their.', 'They\'re putting there bags over their.'], '"They\'re" = they are, "their" = belonging to them, "there" = in that place.'),
    k(3, '"He swung the bat" and "The bat flew out of the cave" show the word "bat" used as a pair of ___.', 'homonyms', ['homophones', 'paronyms', 'synonyms'], 'Same spelling and sound, unrelated meanings.'),
    k(3, 'Which pair of words are homophones?', 'right, write', ['bat, bat', 'affect, effect', 'foot, foot'], '"Right" and "write" sound the same but are spelt differently.'),
    k(3, 'Choose the word: "Too much sun can ___ your skin."', 'affect', ['effect', 'affects', 'effected'], '"Affect" is the verb meaning "to change or influence". "Effect" is usually the noun for the result.'),
    k(3, 'What is a polyseme?', 'one word with several related meanings', ['two words that sound exactly the same', 'two words with completely opposite meanings', 'a word that has no meaning at all'], 'The word "foot" has related meanings: part of a body, the bottom of a mountain.'),
    k(3, 'Which meaning of "foot" is used: "We camped at the foot of the mountain"?', 'the bottom part', ['the body part at the end of a leg', 'a unit of length', 'to pay a bill'], 'The foot of a mountain is its lowest part.'),
    k(3, 'Which pair of words are paronyms (similar but with different meanings)?', 'quiet, quite', ['write, right', 'bat, bat', 'mouth, mouth'], '"Quiet" and "quite" look and sound a bit alike but mean different things.'),
    k(4, 'Choose the word: "Everyone ___ Sipho came on time."', 'except', ['accept', 'expect', 'accepts'], '"Except" means "leaving out". "Accept" means "to take or agree to".'),
    k(4, 'Which sentence uses "accept" correctly?', 'I accept your kind invitation.', ['Everyone passed the test, accept Sipho.', 'Nobody was late, accept for Lebo.', 'Please accept the door to the hall.'], '"Accept" means to take or agree to something.'),
    k(4, 'Which sentence has a homophone mistake?', 'I have two sisters and a brother to.', ['Our whole class went to the zoo.', 'The weather was cold.', 'Whether it rains or not, we will go.'], 'The last word should be "too" (also). The other sentences are correct.'),
    k(4, 'The "mouth" of a river and the "mouth" of a person are connected by the idea of an opening. What is such a word called?', 'a polyseme', ['a homophone', 'a paronym', 'a homonym'], 'The meanings are related, so the word is a polyseme.'),
    k(4, 'Which pair are homonyms?', 'bank (for money) and bank (of a river)', ['knight (of old) and night (after dark)', 'foot of a person and foot of a mountain', 'quiet (not noisy) and quite (very much)'], 'Both "bank"s are spelt and said the same, but the meanings are unrelated.'),
    k(5, 'Which sentence has TWO homophone errors?', 'Their going to the shop to by bread.', ['They\'re going to the shop to buy bread.', 'There going to the shop to buy bread.', 'They\'re going to the shop to by bread.'], '"Their" should be "They\'re" and "by" should be "buy".'),
    k(5, 'Which is the correct version of "Their was a hole lot of rain, so I went to the shop right away"?', 'There was a whole lot of rain, so I went to the shop right away.', ['Their was a whole lot of rain, so I went to the shop right away.', 'There was a hole lot of rain, so I went to the shop right away.', 'They\'re was a whole lot of rain, so I went to the shop right away.'], '"There was" is correct, and "a whole lot" means "a great amount".'),
    k(5, 'Which sentence uses both "quiet" and "quite" correctly?', 'It was quite quiet in the library.', ['It was quiet quite in the library.', 'It was quite quite in the library.', 'It was quiet quiet in the library.'], '"Quite" means rather, and "quiet" means silent.'),
  ],
};


// ───────────────────────── Unit 37: phrases and sentence types ─────────────────────────

const BRICKS = `
<rect x="20" y="30" width="80" height="44" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="104" y="30" width="80" height="44" rx="6" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<rect x="20" y="125" width="80" height="44" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="104" y="125" width="90" height="44" rx="6" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<rect x="198" y="125" width="50" height="44" rx="6" fill="#ffe9a8" stroke="#333" stroke-width="2"/>
<rect x="252" y="125" width="130" height="44" rx="6" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="20" y="225" width="80" height="44" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="104" y="225" width="90" height="44" rx="6" fill="#ffd9c7" stroke="#333" stroke-width="2"/>
<rect x="198" y="225" width="70" height="44" rx="6" fill="#f6b8c6" stroke="#333" stroke-width="2"/>
<rect x="272" y="225" width="110" height="44" rx="6" fill="#e6ddf8" stroke="#333" stroke-width="2"/>
`;

const U37: Unit = {
  id: 'english-phrases-sentences',
  title: B('Frases en sinstipes', 'Phrases and sentence types: simple, compound, complex'),
  blurb: B('Bou sinne soos met boublokkies.', 'Build sentences like a tower of bricks.'),
  pic: 'brick',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 3, 'Simple and complex sentences'),
    cap('L', 5, 3, 'Simple and compound sentences'),
    cap('L', 5, 4, 'Noun, adjectival, adverbial and prepositional phrases'),
    cap('L', 6, 4, 'Compound and complex sentences; phrases and clauses'),
  ],
  pages: [
    pg('Phrase or clause?', `A phrase is a group of words that works together but does not have its own subject and verb: in the garden, the old red bus, after school.\n\nA clause is a group of words that has its own subject and its own verb: the bus waited, because it rained.\n\nA main clause can stand alone as a sentence: "The bus waited." A dependent clause cannot: "because it rained". It leaves us waiting for the rest.`),
    pg('Kinds of phrases', `We can name a phrase by what it is.\n\nNoun phrase: a noun with its describing words: the old red bus.\nVerb phrase: a main verb with its helping verbs: has been waiting.\nPrepositional phrase: starts with a preposition and ends with a noun: in the garden, at the gate.\n\nWe can also name a phrase by what it does. An adverbial phrase tells us when, where or how something happens: after school (when), in the garden (where), with great care (how). An adjectival phrase describes a noun: the house with the red roof.`),
    pg('Simple and compound sentences', `A simple sentence has one clause: one subject and its verb. It can still be long: "The tired children walked slowly home after a long day." It can even have two verbs for one subject: "Lerato opened the door and walked in."\n\nA compound sentence has two (or more) main clauses of equal importance, joined by and, but, or, so. Each part could stand alone.\n\nLerato opened the door, and Sipho walked in.\nI wanted to go, but it was raining.`),
    pg('Complex sentences', `A complex sentence has one main clause and at least one dependent clause. The dependent clause starts with a joining word such as because, when, although, if, while, after, until.\n\nWe stayed inside because it was raining.\nAlthough she was tired, Thandi finished the race.\n\nThe dependent clause cannot stand alone. "Because it was raining" is not a full sentence.\n\nSee how a sentence grows: Sipho ran. (simple) Sipho ran to the taxi rank. (still simple, with a phrase) Sipho ran to the taxi rank, but the taxi had left. (compound) Sipho ran to the taxi rank because he was late. (complex)`, { diagram: { svg: BRICKS, parts: [
      part('simple', 100, 52, 'Simple sentence', 'One clause: "Sipho ran." One subject and one verb.'),
      part('c1', 60, 147, 'First main clause', 'Sipho ran to the taxi rank ...'),
      part('conj', 223, 147, 'Joining word', 'but / and / or / so join two main clauses of equal weight.'),
      part('c2', 317, 147, 'Second main clause', '... the taxi had left. This clause could stand alone: a compound sentence.'),
      part('dep', 327, 247, 'Dependent clause', 'because he was late: it starts with because, so it cannot stand alone: a complex sentence.'),
    ] } }),
  ],
  asks: [
    k(1, 'Which of these is a phrase, not a sentence?', 'in the garden', ['The dog barked.', 'She sang.', 'It rained.'], 'A phrase has no subject-and-verb pair. "In the garden" has neither.'),
    k(1, 'Which sentence is a simple sentence?', 'The dog barked.', ['The dog barked, and the cat ran.', 'The dog barked because it was scared.', 'When the dog barked, the cat ran.'], 'The first has one clause. The others have two.'),
    k(1, 'Which word joins two main clauses in a compound sentence?', 'but', ['because', 'when', 'although'], '"But" joins two equal clauses. The other words start dependent clauses.'),
    k(1, 'Which of these is a noun phrase?', 'the old red bus', ['has been waiting', 'ran quickly', 'because it rained'], 'A noun phrase is a noun together with its describing words.'),
    k(2, 'In "The bus has been waiting for an hour", which words are the verb phrase?', 'has been waiting', ['The bus', 'for an hour', 'waiting for an hour'], 'A verb phrase is a main verb with its helping verbs.'),
    k(2, 'A clause is a group of words that has ___.', 'its own subject and verb', ['a capital letter and a full stop', 'only nouns and adjectives', 'an exclamation mark at the end'], 'A clause always contains a subject and a verb.'),
    k(2, 'Which sentence is compound?', 'I wanted to go, but it was raining.', ['I wanted to go because it was fun.', 'I wanted to go to the park.', 'Because it was raining, I stayed home.'], 'Two main clauses joined by "but".'),
    k(2, 'Which sentence is complex?', 'We stayed inside because it was raining.', ['We stayed inside, and it was raining hard.', 'We stayed inside for the whole afternoon.', 'We stayed inside, but it rained all day.'], '"Because it was raining" is a dependent clause.'),
    k(2, 'In "We played outside after the rain stopped", which part is the dependent clause?', 'after the rain stopped', ['We played outside after', 'after the rain', 'outside after the rain'], 'It has its own subject (the rain) and verb (stopped) but cannot stand alone.'),
    k(2, 'The phrase "after school" tells us ___.', 'when', ['where', 'why', 'how'], '"After school" is an adverbial phrase of time.'),
    k(3, 'Which sentence is simple even though it is long?', 'The tired children walked slowly home after a long day.', ['The tired children walked home, and they went to bed early.', 'The children walked home slowly because they were tired.', 'Although they were tired, the children walked slowly home.'], 'The first has only one subject and one verb, so it has one clause.'),
    k(3, 'Which word begins a dependent clause?', 'if', ['and', 'but', 'or'], '"If" begins a dependent clause.'),
    k(3, 'Which is a compound sentence made from "It was cold. We wore jerseys."?', 'It was cold, so we wore jerseys.', ['Because it was cold, we wore jerseys.', 'It was cold we wore jerseys.', 'Although it was cold, we wore jerseys.'], '"So" joins two main clauses.'),
    k(3, 'Which is a complex sentence made from "The match was cancelled. It rained."?', 'The match was cancelled because it rained.', ['The match was cancelled, but then it rained.', 'The match was cancelled, and then it rained.', 'The match was cancelled, or maybe it rained.'], '"Because" turns the second part into a dependent clause.'),
    k(3, 'Which sentence has a prepositional phrase?', 'She waited at the gate.', ['She waited patiently.', 'She waited, and then left.', 'She waited until he came.'], '"At the gate" starts with a preposition and ends with a noun.'),
    k(3, 'In "They arrived in the morning", what does "in the morning" tell us?', 'when they arrived', ['where they arrived', 'how they arrived', 'who arrived'], 'It is an adverbial phrase of time.'),
    k(4, 'How many clauses are in "I stayed home because it rained and I was tired"?', 'three', ['two', 'four', 'seven'], 'I stayed home / because it rained / and I was tired: three subject-verb pairs.'),
    k(4, 'Which sentence is complex, not compound?', 'When Thandi arrived, the match had started.', ['Thandi arrived, and the match had already started.', 'Thandi arrived, but the match had already started.', 'Thandi arrived, so the match had already started.'], '"When Thandi arrived" is a dependent clause.'),
    k(4, 'Which of these is NOT a complete sentence?', 'Because it was raining.', ['It was raining.', 'We stayed inside.', 'It rained, so we stayed in.'], 'It begins with "because" and leaves the reader waiting for the main clause.'),
    k(4, 'Which sentence is simple?', 'Lerato opened the door and walked in.', ['Lerato opened the door, and Sipho walked in.', 'Lerato opened the door because it was hot.', 'Lerato walked in when the door opened.'], 'It has one subject (Lerato) and so only one clause, even though there are two verbs.'),
    k(4, 'What kind of sentence is: "I like soup, but my brother prefers pizza, and my sister likes both"?', 'compound', ['complex', 'simple', 'a phrase'], 'It has three main clauses joined by "but" and "and".'),
    k(5, 'Which sentence changes the phrase "because of the rain" into a clause with the same meaning?', 'We stayed in because it was raining.', ['We stayed in because the rain all day.', 'We stayed in, and it was raining hard.', 'We stayed in the rain all afternoon.'], 'A clause needs its own subject and verb: "it was raining".'),
    k(5, 'Read: "Sipho ran. Sipho ran to the taxi rank. Sipho ran to the taxi rank because he was late." Which is the first complex sentence?', 'the third sentence', ['the first sentence', 'the second sentence', 'none of them'], 'Only the third has a dependent clause ("because he was late").'),
    k(5, 'Which statement is correct?', 'A clause has its own verb; a phrase does not.', ['A clause has no verb, but a phrase always has one.', 'Every phrase is a full sentence on its own.', 'A phrase always begins with "because" or "when".'], 'The difference between a phrase and a clause is the subject-and-verb pair.'),
  ],
};

// ───────────────────────── Unit 38: conditionals ─────────────────────────

const FORK = `
<path d="M170 290 L170 190 L60 70 L90 50 L200 160 L310 50 L340 70 L230 190 L230 290Z" fill="#e0dcd4" stroke="#333" stroke-width="2"/>
<path d="M200 285 V200 M185 190 L110 100 M215 190 L290 100" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" fill="none"/>
<circle cx="60" cy="40" r="22" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<path d="M45 40 H75 M60 25 V55" stroke="#ff9f1c" stroke-width="3"/>
<path d="M330 55 C330 30 360 30 365 45 C385 40 395 65 375 70 H335 C320 70 320 58 330 55Z" fill="#e6ddf8" stroke="#333" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M342 18 l3 9 h9 l-7 6 3 9 -8 -5 -8 5 3 -9 -7 -6 h9Z" fill="#ffe27a" stroke="#333" stroke-width="1.5" transform="translate(5 -2)"/>
`;

const U38: Unit = {
  id: 'english-conditionals',
  title: B('Voorwaardelike sinne', 'Conditional sentences'),
  blurb: B('As dit reën... as ek ŉ miljoen gewen het...', 'If it rains ... if I won a million ...'),
  pic: 'thinking-face',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 4, 'Conditional clauses'),
    cap('L', 6, 1, 'Complex sentences: conditional clauses'),
  ],
  pages: [
    pg('If this, then that', `A conditional sentence says that one thing depends on another. It has two parts: the if-clause (the condition) and the main clause (the result).\n\nIf it rains, we will stay home.\n\nWhen the if-clause comes first, we put a comma after it. We can also swap the parts: "We will stay home if it rains." Then we do not need a comma.\n\nThe verb forms change with how likely the condition is. We shall look at three kinds.`),
    pg('Always true: the zero conditional', `The zero conditional is for facts and general truths, things that are always true. Both clauses use the present simple.\n\nIf you heat ice, it melts.\nIf you mix blue and yellow, you get green.\nIf you drop a glass, it breaks.\n\nYou can put "when" in place of "if" and the meaning stays the same.`),
    pg('Real possibility: the first conditional', `The first conditional is for something that could really happen, now or in the future. We use the present simple in the if-clause and "will" + the plain verb in the main clause.\n\nIf it rains tomorrow, we will stay home.\nIf Lerato studies hard, she will pass.\nIf the Springboks win on Saturday, we will have a braai.\n\nDo not use "will" in the if-clause. We do not say "If it will rain ...".`, { diagram: { svg: FORK, parts: [
      part('fork', 200, 175, 'The "if" fork', 'Every conditional starts at a fork: two possible futures depending on the condition.'),
      part('real', 100, 95, 'Real possibility', 'If it is sunny, we will go to the beach: it could really happen. (if + present, will + verb)'),
      part('imag', 300, 95, 'Imaginary or unlikely', 'If I had wings, I would fly: it is imagined or very unlikely. (if + past, would + verb)'),
    ] } }),
    pg('Imaginary: the second conditional', `The second conditional is for imaginary or very unlikely situations. We use the past simple in the if-clause and "would" + the plain verb in the main clause. The past form does not mean past time here: it shows that the situation is not real.\n\nIf I had wings, I would fly to Kruger.\nIf Thabo had a car, he would drive to Durban.\n\nWith "be" we say "were": If I were you, I would apologise. It is a way of giving advice: I am not you, so it is imaginary.\n\nCompare: "If I win, I will buy a bike" (a real chance) and "If I won, I would buy a bike" (unlikely).`),
    pg('Weekend plans', `"What are we doing on Saturday?" asked Lebo.\n\n"If it is sunny, we will go to the beach," said Zinzi.\n\n"And if it rains?"\n\n"If it rains, we will make pancakes and play board games."\n\n"If I were a millionaire, I would hire a helicopter and fly us to Cape Town!"\n\n"If you were a millionaire, you would still have to wait for Saturday," laughed Zinzi.`, { pic: 'beach-with-umbrella' }),
  ],
  asks: [
    k(1, 'Which word starts a conditional clause?', 'if', ['but', 'so', 'then'], '"If" introduces the condition.'),
    k(1, 'Complete this real possibility: "If it rains tomorrow, we ___ stay home."', 'will', ['would', 'are', 'were'], 'A real possibility needs "will" in the main clause.'),
    k(1, 'Complete the general truth: "If you heat ice, it ___."', 'melts', ['melted', 'would melt', 'will melting'], 'A fact needs the present simple in both clauses.'),
    k(1, 'Which sentence uses the comma correctly?', 'If it rains, we will stay home.', ['If it rains we will, stay home.', 'If, it rains we will stay home.', 'If it rains we will stay, home.'], 'When the if-clause comes first, a comma follows it.'),
    k(2, 'Which sentence is a real possibility?', 'If it rains tomorrow, we will stay home.', ['If I were a bird, I would fly to Kruger.', 'If I had wings, I would fly.', 'If I could talk to animals, I would ask a lion his name.'], 'The first one could actually happen. The others are imaginary.'),
    k(2, 'Which sentence is imaginary?', 'If I had a pet lion, I would call him Simba.', ['If it is sunny, we will go swimming.', 'If you press the button, the light comes on.', 'If Thandi studies, she will pass.'], 'No one really has a pet lion. The past tense + "would" shows it is imagined.'),
    k(2, 'Complete: "If I won the raffle, I ___ share the prize."', 'would', ['will', 'won', 'going to'], 'An imaginary situation (past in the if-clause) needs "would".'),
    k(2, 'Which verb form follows "if" in a real possibility?', 'present simple', ['will + base verb', 'would + base verb', 'past simple form'], 'We say "If it rains", not "If it will rain".'),
    k(2, 'Which sentence is a general truth?', 'If you mix blue and yellow, you get green.', ['If I mix blue and yellow, I will get green.', 'If I had paint, I would mix blue and yellow.', 'I mixed blue and yellow.'], 'Both clauses are in the present simple, and it is always true.'),
    k(2, 'Which sentence is NOT conditional?', 'She wore a jersey because it was cold.', ['If it is cold, she wears a jersey.', 'If it were cold, she would wear a jersey.', 'If it is cold, she will wear a jersey.'], 'It has no "if" and gives a real reason, not a condition.'),
    k(3, 'Choose the word: "If I ___ you, I would apologise."', 'were', ['am', 'would be', 'will be'], 'For an imaginary situation we use "were".'),
    k(3, 'Choose the word: "If Lerato ___ hard, she will pass."', 'studies', ['studied', 'would study', 'will study'], 'The if-clause of a real possibility uses the present simple.'),
    k(3, 'Choose the words: "If I had a time machine, I ___ visit the dinosaurs."', 'would', ['will', 'am going to', 'did'], 'Imaginary conditions need "would".'),
    k(3, 'What is the difference between "If I win, I will buy a bike" and "If I won, I would buy a bike"?', 'The first is a real chance; the second is imagined.', ['The first is in the past; the second is in the future.', 'There is no difference in meaning between the two.', 'The first is a fact; the second is a question to ask.'], 'The tenses show how likely the speaker thinks it is.'),
    k(3, 'Which sentence is correct?', 'If it rains, we will cancel the braai.', ['If it will rain, we will cancel the braai.', 'If it rained, we will cancel the braai.', 'If it rains, we cancelled the braai.'], 'Real possibility: present simple + will.'),
    k(3, 'Which ending makes sense? "If you don\'t water the plants, ..."', 'they will die.', ['they will grow faster.', 'they flowered yesterday.', 'the sun is hot.'], 'The result must follow logically from the condition.'),
    k(4, 'Which sentence is a second conditional?', 'If I had a thousand rand, I would buy a bicycle.', ['If I have a thousand rand, I will buy a bicycle.', 'If you have a thousand rand, you can buy a bicycle.', 'I had a thousand rand, so I bought a bicycle.'], 'Past simple in the if-clause + would = second conditional.'),
    k(4, 'Which sentence needs a comma?', 'If you hurry you will catch the taxi.', ['You will catch the taxi if you hurry.', 'We will play if the rain stops.', 'I will go if you come.'], 'When the if-clause comes first, a comma follows it.'),
    k(4, 'Which ending is correct? "If the Springboks win on Saturday, ..."', 'we will have a braai.', ['we had a braai yesterday.', 'we are having had a braai.', 'we celebrating.'], 'A real possibility: if + present simple, will + verb.'),
    k(4, 'Why do we say "If I were you" instead of "If I am you"?', 'Because it is imaginary: I am not you.', ['Because "you" is plural, so we use "were".', 'Because the sentence is about the past.', 'Because it is more polite and formal.'], '"Were" shows that the situation is not real.'),
    k(4, 'Which sentence describes an unlikely or imaginary situation?', 'If I could fly, I would visit Table Mountain.', ['If I can finish early, I will join you at the park.', 'If it is hot, we go swimming in the river.', 'If you press this button, the light always comes on.'], 'People cannot fly, so the situation is imaginary.'),
    k(5, 'Zinzi asks: "And if it rained?" Lebo had said "If it is sunny we will go to the beach". How does Zinzi treat rain?', 'as less likely or imagined', ['as certain to happen', 'as something that already happened', 'as a general truth'], 'The past form "rained" (instead of "rains") shows that she thinks it is unlikely.'),
    k(5, 'Which sentence correctly joins an imaginary condition with its result?', 'If Thabo had a car, he would drive to Durban.', ['If Thabo had a car, he will drive to Durban.', 'If Thabo has a car, he would drive to Durban.', 'If Thabo would have a car, he drives to Durban.'], 'Imaginary: past simple in the if-clause and "would" in the main clause.'),
    k(5, 'Which sentence has a mistake in the if-clause?', 'If it will be sunny, we will go to the beach.', ['If it is sunny tomorrow, we will go to the beach.', 'If it were sunny, we would go to the beach.', 'If you heat butter in a hot pan, it melts.'], 'We do not use "will" in the if-clause. It should be "If it is sunny tomorrow".'),
  ],
};


// ───────────────────────── Unit 39: visual texts ─────────────────────────

const BAR_GRAPH = `
<rect x="10" y="10" width="380" height="280" rx="10" fill="#fff" stroke="#333" stroke-width="2"/>
<g stroke="#ddd" stroke-width="1.5"><path d="M40 60 H380 M40 110 H380 M40 160 H380 M40 210 H380"/></g>
<path d="M40 40 V260 H380" fill="none" stroke="#333" stroke-width="2"/>
<rect x="55" y="60" width="50" height="200" fill="#9ecbf0" stroke="#333" stroke-width="2"/>
<rect x="125" y="110" width="50" height="150" fill="#f6b8c6" stroke="#333" stroke-width="2"/>
<rect x="195" y="135" width="50" height="125" fill="#c9eab0" stroke="#333" stroke-width="2"/>
<rect x="265" y="160" width="50" height="100" fill="#ffe08a" stroke="#333" stroke-width="2"/>
<rect x="335" y="210" width="40" height="50" fill="#d9c9f6" stroke="#333" stroke-width="2"/>
`;

const COMIC = `
<rect x="10" y="10" width="185" height="135" fill="#fffaf0" stroke="#333" stroke-width="3"/>
<rect x="205" y="10" width="185" height="135" fill="#fffaf0" stroke="#333" stroke-width="3"/>
<rect x="10" y="155" width="185" height="135" fill="#fffaf0" stroke="#333" stroke-width="3"/>
<rect x="205" y="155" width="185" height="135" fill="#fffaf0" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="2">
<circle cx="50" cy="95" r="14" fill="#c68642"/><path d="M50 109 V130" fill="none"/><circle cx="145" cy="95" r="14" fill="#f1c27d"/><path d="M145 109 V130" fill="none"/>
<rect x="62" y="108" width="24" height="18" fill="#ffd54f"/>
<circle cx="245" cy="95" r="14" fill="#c68642"/><path d="M245 109 V130" fill="none"/><circle cx="345" cy="95" r="14" fill="#f1c27d"/><path d="M345 109 V130" fill="none"/>
<circle cx="50" cy="240" r="14" fill="#f1c27d"/><path d="M50 254 V280" fill="none"/><circle cx="130" cy="240" r="14" fill="#8d5524"/><path d="M130 254 V280" fill="none"/><circle cx="150" cy="268" r="8" fill="#e53935"/>
<circle cx="310" cy="245" r="14" fill="#c68642"/><path d="M310 259 V285" fill="none"/>
</g>
<ellipse cx="100" cy="40" rx="52" ry="20" fill="#fff" stroke="#333" stroke-width="2"/><path d="M80 58 L70 78 L96 58Z" fill="#fff" stroke="#333" stroke-width="2"/>
<g fill="#fff" stroke="#333" stroke-width="2"><circle cx="252" cy="66" r="4"/><circle cx="248" cy="78" r="3"/></g>
<ellipse cx="265" cy="36" rx="46" ry="20" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="320" cy="190" rx="48" ry="22" fill="#fff" stroke="#333" stroke-width="2"/>
<g fill="#fff" stroke="#333" stroke-width="2"><circle cx="318" cy="222" r="4"/><circle cx="314" cy="236" r="3"/></g>
`;

const U39: Unit = {
  id: 'english-visual-texts',
  title: B('Visuele tekste: grafieke, kaarte en spotprente', 'Visual texts: graphs, maps, mind maps and cartoons'),
  blurb: B('Lees prentjies en syfers so goed soos woorde.', 'Read pictures and numbers as carefully as words.'),
  pic: 'bar-chart',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 5, 0, 'Information texts with visuals: charts, tables, maps and mind maps'),
    cap('R', 6, 3, 'Visual texts: cartoon and comic strip'),
  ],
  pages: [
    pg('Reading a bar graph', `A graph turns numbers into a picture. Always read it in this order:\n\n1. Title: what is the graph about?\n2. Labels: what do the axes show? The label along the bottom names the bars, the one on the side names what is counted.\n3. Scale: the numbers on the side. Look at where it starts and the size of each step.\n4. Bars: read each bar's height against the scale.\n\nThis graph shows the favourite sport of 125 learners at Rietfontein Primary: football 40, netball 30, rugby 25, cricket 20 and athletics 10.`, { pic: 'bar-chart', diagram: { svg: BAR_GRAPH, parts: [
      part('foot', 80, 70, 'Football: 40', 'The tallest bar: 40 learners chose football.'),
      part('net', 150, 120, 'Netball: 30', '30 learners. The bar is three times as tall as the athletics bar.'),
      part('rug', 220, 145, 'Rugby: 25', '25 learners.'),
      part('cri', 290, 170, 'Cricket: 20', '20 learners: football has 20 more than cricket.'),
      part('ath', 355, 220, 'Athletics: 10', 'The shortest bar: 10 learners.'),
      part('axis', 40, 150, 'The scale', 'The numbers on the side axis tell you how many learners each bar stands for: every gridline is 10 more.'),
    ] } }),
    pg('Tables, maps and mind maps', `A table puts information in rows and columns. Read across a row to find one item, and down a column to compare. A temperature table might show Monday 18 degrees, Tuesday 21 degrees, Wednesday 17 degrees.\n\nA map has a key (or legend) that explains the symbols, a compass rose that shows north, south, east and west, and a scale. A scale of "1 cm = 10 km" means that 3 cm on the map is 30 km in real life.\n\nA mind map puts the main idea in the centre. Branches lead out to sub-topics, and smaller branches to details. A caption is a short text under a picture that explains it.`),
    pg('Cartoons and comic strips', `A comic strip tells a story in a row or grid of panels. Look for these features:\n\nSpeech bubbles hold the words a character says. A tail points to the speaker.\nThought bubbles are cloud-shaped, with small circles leading to the character. They show what someone thinks but does not say.\nSound words (BANG! SPLASH!) are written big and bold.\nExaggeration: cartoonists make things bigger, funnier or sillier than real life on purpose, to make a point.\n\nAlways ask: What is the message? What does the creator want me to think or feel?`),
    pg('Four panels about sharing', `Panel 1: Thabo has a bag of chips. Lindi looks at it hungrily.\nPanel 2: Thabo hides the chips behind his back. A thought bubble says "Mine!"\nPanel 3: Lindi shares her apple with a new boy, who smiles.\nPanel 4: Thabo sits alone. His thought bubble says "Maybe sharing is better."\n\nThe words are few, but the pictures do much of the work. The story is told by what the characters do and how they look.`, { diagram: { svg: COMIC, parts: [
      part('p1', 100, 60, 'Panel 1: speech bubble', 'A speech bubble with a tail points to the speaker. It shows what the character says aloud.'),
      part('p2', 265, 36, 'Panel 2: thought bubble', 'The small circles show it is a thought: "Mine!"'),
      part('p3', 100, 262, 'Panel 3: a kind action', 'Lindi shares. The picture shows the message without a single word.'),
      part('p4', 320, 190, 'Panel 4: the change', 'Thabo is alone and thinks about it: the message of the comic.'),
    ] } }),
  ],
  asks: [
    k(1, 'A bar graph shows football 40, netball 30, rugby 25, cricket 20, athletics 10. Which sport is the most popular?', 'football', ['netball', 'athletics', 'cricket'], 'The tallest bar (40) is football.'),
    k(1, 'What does the title of a graph tell you?', 'what the graph is about', ['the colours of the bars', 'the highest value in the graph', 'who drew the graph and when'], 'The title says what is being shown.'),
    k(1, 'On a map, what does the key (legend) show?', 'what the symbols and colours mean', ['how old the map is and when it was drawn', 'how big the map is on paper', 'who made the map and who paid for it'], 'The key explains the symbols used on the map.'),
    k(1, 'In a comic strip, the words a character says go in a ___.', 'speech bubble', ['thought bubble', 'caption box', 'title banner'], 'Speech bubbles have a tail pointing to the speaker.'),
    k(2, 'Graph: football 40, netball 30, rugby 25, cricket 20, athletics 10. How many more learners chose football than cricket?', '20', ['10', '15', '40'], '40 − 20 = 20.'),
    k(2, 'Graph: football 40, netball 30, rugby 25, cricket 20, athletics 10. How many learners were asked altogether?', '125', ['100', '115', '150'], '40 + 30 + 25 + 20 + 10 = 125.'),
    k(2, 'What does the compass rose on a map show?', 'the directions north, south, east and west', ['the height of the mountains and the hills nearby', 'the scale of the map in kilometres and miles', 'the names of all the towns and cities'], 'It shows which way is north and so the other directions.'),
    k(2, 'Where is the main idea placed in a mind map?', 'in the centre', ['at the bottom', 'at the end of a branch', 'in the caption'], 'The branches lead out from the central idea.'),
    k(2, 'What does a thought bubble usually look like?', 'a cloud trailing small circles', ['a spiky star with sharp points', 'a plain box with a pointed tail', 'a thick arrow with a round head'], 'It shows what a character thinks but does not say.'),
    k(2, 'What is a caption?', 'a short text that explains a picture', ['the biggest word in a cartoon or comic', 'the thickest bar in a graph of results', 'the key of a map, with its symbols'], 'Captions explain pictures and photographs.'),
    k(3, 'Table: Mon 18°C, Tue 21°C, Wed 17°C, Thu 24°C, Fri 22°C. Between which two neighbouring days did the temperature change the most?', 'Wed and Thu', ['Mon and Tue', 'Tue and Wed', 'Thu and Fri'], 'The changes are 3, 4, 7 and 2 degrees. The biggest is from 17 to 24.'),
    k(3, 'What is the scale of a graph?', 'the numbers along the side', ['the title written at the top', 'the colours used for the bars', 'the picture printed next to it'], 'We read the height of each bar against the scale.'),
    k(3, 'In a graph, the netball bar (30) is how many times as tall as the athletics bar (10)?', 'three times', ['two times', 'four times', 'thirty times'], '30 ÷ 10 = 3.'),
    k(3, 'A map scale says 1 cm = 10 km. Two towns are 4 cm apart on the map. How far apart are they in real life?', '40 km', ['4 km', '14 km', '400 km'], '4 × 10 km = 40 km.'),
    k(3, 'In a comic, a word such as BANG! is written big and bold with jagged edges. Why?', 'to show a loud sound', ['to show that a character is whispering', 'to show the name of the cartoonist', 'to show a thought'], 'Sound words are made to look the way they sound.'),
    k(3, 'Why do cartoonists exaggerate on purpose?', 'to make a point funny and clear', ['because they cannot draw very well', 'to give readers wrong information', 'to save space on the whole page'], 'Exaggeration helps the reader notice the message.'),
    k(4, 'A pie chart shows how 100 learners travel to school: half walk, a quarter come by taxi and the rest by bus. How many come by bus?', '25', ['50', '75', '10'], 'Half is 50, a quarter is 25, so 100 − 50 − 25 = 25.'),
    k(4, 'A bar graph\'s scale starts at 20 instead of 0. Why can this be misleading?', 'Small differences look very big.', ['The graph will have no title at all.', 'All of the numbers will be wrong.', 'The bars will be too wide to read.'], 'The visible heights are measured from 20, not from 0, so small differences look big.'),
    k(4, 'Comic: Thabo hides his chips from Lindi. Lindi shares her apple with a new boy. Thabo ends up alone and thinks "Maybe sharing is better." What is the cartoonist\'s message?', 'Sharing makes people happier.', ['Chips taste better than apples do.', 'New boys are lucky to join a school.', 'Lindi is always hungry at break.'], 'The story contrasts a child who keeps things with one who shares.'),
    k(4, 'In the comic, Thabo hides the chips and the thought bubble says "Mine!". What does the thought bubble tell us?', 'what Thabo thinks but does not say', ['what Thabo shouts out loud at Lindi', 'a loud sound that the chips make', 'the name of the brand of chips'], 'A cloud-shaped bubble shows an unspoken thought.'),
    k(4, 'A line graph shows a plant\'s height: week 1: 2 cm, week 2: 5 cm, week 3: 9 cm, week 4: 14 cm. Between which weeks did it grow the most?', 'week 3 and week 4', ['week 1 and week 2', 'week 2 and week 3', 'It grew the same amount each week.'], 'The growth was 3 cm, 4 cm and 5 cm.'),
    k(5, 'Taxi rank passengers: Mon 120, Tue 150, Wed 90, Thu 150, Fri 200. Which statement is supported by the table?', 'Friday was busiest and Wednesday quietest.', ['The numbers rose every day of the week.', 'Tuesday and Thursday were the busiest days.', 'Monday and Wednesday both had the same number.'], 'The largest number is 200 (Friday) and the smallest 90 (Wednesday).'),
    k(5, 'Graph: football 40, netball 30, rugby 25, cricket 20, athletics 10 (125 learners). Did more than half the learners choose football or netball?', 'Yes, because 70 is more than half of 125.', ['No, because 70 is less than half of 125.', 'Yes, because football is the tallest of the bars.', 'No, because 40 is less than half of 125.'], 'Half of 125 is 62,5 and 70 is more than that.'),
    k(5, 'A graph shows that football is the most popular sport. A learner says "So football is the best sport." What is wrong?', 'Most popular is not the same as best.', ['Nothing is wrong; the graph proves it is best.', 'The graph has no title, so it cannot be used.', 'Football has fewer learners than cricket does.'], 'A graph shows how many people chose something, not whether it is really better.'),
  ],
};

// ───────────────────────── Unit 40: summarising ─────────────────────────

const NOTES_DIAGRAM = `
<rect x="15" y="20" width="230" height="260" rx="12" fill="#fffaf0" stroke="#333" stroke-width="2"/>
<g fill="#ddd"><rect x="30" y="40" width="200" height="10" rx="5"/><rect x="30" y="68" width="190" height="10" rx="5"/><rect x="30" y="96" width="200" height="10" rx="5"/><rect x="30" y="124" width="180" height="10" rx="5"/><rect x="30" y="152" width="200" height="10" rx="5"/><rect x="30" y="180" width="190" height="10" rx="5"/><rect x="30" y="208" width="200" height="10" rx="5"/><rect x="30" y="236" width="150" height="10" rx="5"/></g>
<rect x="30" y="40" width="130" height="10" rx="5" fill="#ffe27a"/><rect x="30" y="96" width="100" height="10" rx="5" fill="#ffe27a"/><rect x="30" y="152" width="120" height="10" rx="5" fill="#ffe27a"/><rect x="30" y="208" width="100" height="10" rx="5" fill="#ffe27a"/>
${ARROW('M250 150 H280 M272 142 L280 150 L272 158')}
<rect x="285" y="60" width="105" height="180" rx="12" fill="#e8f4d9" stroke="#333" stroke-width="2"/>
<g fill="#9fcf7a"><circle cx="302" cy="95" r="5"/><circle cx="302" cy="130" r="5"/><circle cx="302" cy="165" r="5"/><circle cx="302" cy="200" r="5"/></g>
<g fill="#ccc"><rect x="315" y="91" width="65" height="8" rx="4"/><rect x="315" y="126" width="60" height="8" rx="4"/><rect x="315" y="161" width="65" height="8" rx="4"/><rect x="315" y="196" width="50" height="8" rx="4"/></g>
`;

const U40: Unit = {
  id: 'english-summarising',
  title: B('Opsommings maak', 'Summarising'),
  blurb: B('Sê alles wat saak maak in net ŉ paar woorde.', 'Say everything that matters in just a few words.'),
  pic: 'memo',
  ages: ['9-11'],
  caps: [
    cap('W', 5, 1, 'Writing a short summary'),
    cap('W', 6, 4, 'Writing a short summary'),
    cap('R', 4, 0, 'Making notes: main and supporting ideas'),
  ],
  pages: [
    pg('Main idea and details', `A summary is a short version of a text that keeps only the most important ideas. To write one, first find the main idea: the one big point of the whole text. Everything else is supporting details: examples, extra facts and descriptions that explain or prove the main idea.\n\nRead this: "The Karoo looks empty, but it is full of life. Springbok graze on tough shrubs. Meerkats stand guard at the entrances to their burrows. After rare rains the dry ground fills with flowers within days. Many Karoo animals have learned to survive on little water."\n\nMain idea: the Karoo is dry, but full of life that has adapted. The springbok and meerkats are details.`),
    pg('Key words and notes', `Key words are the words that carry the meaning, such as nouns, verbs and numbers. Small words (the, is, of, but) can be dropped.\n\nMaking point-form notes helps. Do not write full sentences. Write only what you will need:\n\nKaroo: dry, but full of life\nspringbok: eat shrubs\nmeerkats: guard burrows\nrain: flowers\nanimals: survive on little water\n\nThen join the notes in your own words. Notes keep your summary short and make you think, instead of just copying.`),
    pg('From passage to notes', `How honey is made\n\nHoney begins in a flower. A worker bee drinks nectar, a sweet liquid, and stores it in her honey stomach. Back at the hive she passes the nectar to another bee, and that bee passes it on again. As it is passed from bee to bee, the nectar is mixed with substances from the bees' bodies. Then the bees spread it in the wax cells of the honeycomb and fan it with their wings. The fanning dries the nectar and makes it thick. When the nectar has become honey, the bees seal each cell with a lid of wax. The honey is the food that the colony eats in winter, when there are few flowers.`, { pic: 'honeybee', diagram: { svg: NOTES_DIAGRAM, parts: [
      part('l1', 100, 45, 'Key sentence: nectar collected', 'A bee drinks nectar and stores it in her honey stomach.'),
      part('l2', 100, 101, 'Key sentence: passed on', 'Nectar is passed from bee to bee at the hive.'),
      part('l3', 100, 157, 'Key sentence: dried', 'Bees fan the nectar until it is thick honey.'),
      part('l4', 100, 213, 'Key sentence: sealed', 'Cells are sealed with wax. Honey is winter food.'),
      part('notes', 337, 150, 'Your notes', 'The key ideas go into point-form notes, in the original order.'),
    ] } }),
    pg('The rules of a good summary', `1. Keep the main idea and the most important details only.\n2. Leave out examples, repetition, descriptions and extra facts.\n3. Use your own words. Do not copy whole sentences.\n4. Keep the ideas in the same order as the original.\n5. Do not add your own opinion.\n6. Be short: roughly a quarter of the length of the original. A 200-word text becomes about 50 words.\n\nA good test: could someone who has not read the text understand what it was about from your summary alone?\n\nExample summary of the honey passage: "Bees turn flower nectar into honey by passing it between them in the hive, drying it with their wings and sealing it in wax. It is their winter food."`, { fun: 'A summary of a long book is often called a "précis" or an "abstract". Scientists write an abstract of about 150 words at the top of every article they publish.' }),
  ],
  asks: [
    k(1, 'What is the main idea of a text?', 'the most important point of the text', ['the first word in the first sentence', 'a small example that the writer gives', 'the longest sentence in the text'], 'The main idea is the one big point. Everything else supports it.'),
    k(1, 'A summary should be ___ than the original text.', 'shorter', ['longer', 'exactly the same length', 'sillier'], 'A summary is a short version.'),
    k(1, 'Which of these should usually be left OUT of a summary?', 'a small detailed example', ['the main idea of the text', 'an important fact or number', 'the key point of the text'], 'Examples and small details are not needed in a summary.'),
    k(1, 'What are key words?', 'words that carry the meaning', ['words that are spelt wrongly', 'words that rhyme with each other', 'words found in the first line only'], 'Nouns, verbs and numbers often carry the meaning.'),
    k(2, '"The Karoo looks empty, but it is full of life. Springbok graze on tough shrubs. Meerkats guard their burrows. Many Karoo animals survive on little water." What is the main idea?', 'The Karoo looks empty but is full of life.', ['Springbok graze on tough Karoo shrubs.', 'Meerkats guard their burrows in the Karoo.', 'It rains very rarely in the Karoo region.'], 'The other sentences are details that support the main idea.'),
    k(2, 'In the Karoo text, which sentence is a supporting detail?', 'Meerkats stand guard at the entrances to their burrows.', ['The Karoo looks empty, but it is full of life.', 'Many Karoo animals have learned to survive on little water.', 'The Karoo is a place of life.'], 'The meerkats give an example of the life in the Karoo.'),
    k(2, 'Which is better for a summary?', 'your own words', ['copying whole sentences', 'adding your own opinions', 'writing as much as you can'], 'Using your own words shows you understood.'),
    k(2, 'Roughly how long should a summary be?', 'about a quarter of the original', ['about as long as the original text', 'twice as long as the original', 'just one word, whatever the text is'], 'A 200-word text becomes about 50 words.'),
    k(2, 'Why should a summary keep the ideas in the same order as the text?', 'so that steps and logic are not lost', ['so that it looks longer than it is', 'because the teacher always says so', 'so that the first idea can be left out'], 'The order often matters, as in steps of a process.'),
    k(2, 'Which is a good point-form note?', 'bees: nectar, honey stomach', ['The bees, which are insects, collect nectar and keep it in their honey stomachs.', 'I think bees are wonderful.', 'Bees are amazing animals that live in hives.'], 'Notes are short and keep only key words.'),
    k(3, 'Text: "A worker bee drinks nectar and stores it in her honey stomach. At the hive she passes it to other bees, who pass it on again. Then it is spread in wax cells and fanned until it is thick honey." Which is the best summary?', 'Bees turn nectar into honey by passing it around and drying it.', ['A worker bee drinks nectar and stores it in her honey stomach, then passes it to other bees.', 'Bees are small insects that live together in hives all over the world.', 'Honey is very sweet and I like to eat it on my toast every day.'], 'The best summary is short, in new words, and keeps the main process.'),
    k(3, 'Which is the best summary of the Karoo text ("The Karoo looks empty, but it is full of life. Springbok graze on tough shrubs. Meerkats guard their burrows. Many Karoo animals survive on little water.")?', 'The Karoo seems empty, but many animals live there.', ['Springbok graze on tough shrubs and meerkats guard burrows.', 'The Karoo is the best place to visit in South Africa.', 'It rains very little in the Karoo during winter.'], 'It states the main idea of the text.'),
    k(3, 'Why is copying whole sentences a poor summary?', 'It is too long and shows no understanding.', ['It is too short and leaves out most of the text.', 'It always contains many spelling mistakes in it.', 'It is against the rules of English grammar.'], 'A summary uses your own words and is short.'),
    k(3, 'A text has 200 words. What is the best length for a summary?', 'about 50 words', ['about 190 words', 'about 5 words', 'about 400 words'], 'A quarter of 200 is 50.'),
    k(3, 'Which words are the key words in "The Karoo looks empty, but it is full of life"?', 'Karoo, empty, life', ['The, it, is, of', 'looks, but, of', 'The, but, it, life'], 'Key words carry the meaning. Small words are dropped.'),
    k(3, 'Which sentence does NOT belong in a summary of a fact text about bees?', 'I love honey on toast.', ['Bees make honey from nectar.', 'The honey feeds the bees in winter.', 'Bees fan the nectar to dry it.'], 'A summary leaves out your own opinions and feelings.'),
    k(4, 'Put the ideas in the right order for a summary of how honey is made: (1) bees fan the nectar, (2) a bee collects nectar, (3) bees seal the cells with wax, (4) nectar is passed from bee to bee.', '2, 4, 1, 3', ['2, 1, 4, 3', '4, 2, 1, 3', '2, 4, 3, 1'], 'Collect, pass on, dry (fan), then seal.'),
    k(4, 'Text: "Fynbos is a kind of plant life found in the Western Cape. Its plants have small, tough leaves that save water in hot, dry summers. Many of them need fire: the seeds of some plants only open after a veld fire. So fire, which looks like a disaster, helps fynbos to renew itself." Which is the best summary?', 'Fynbos is adapted to dry summers and needs fire to renew itself.', ['Fynbos is found in the Western Cape. Its plants have small, tough leaves.', 'Fynbos is a nice plant and fire is always very bad.', 'Fynbos plants have small leaves and grow in the Cape.'], 'It says the main point in new words, without copying or adding opinion.'),
    k(4, 'What is the main idea of the fynbos text above?', 'Fynbos is adapted to dry summers and fire.', ['Fire is dangerous and destroys all plants.', 'Fynbos grows in the Western Cape of South Africa.', 'Some plant leaves can be small and tough.'], 'It covers both adaptations that the text describes.'),
    k(4, 'A summary of a 160-word text has 90 words. What is wrong with it?', 'It is too long; 40 words would do.', ['It is too short for a text of 160 words.', 'It must be exactly 160 words long.', 'Nothing is wrong, 90 words is about right.'], 'A quarter of 160 is 40.'),
    k(4, 'A learner leaves out the step "sealing with wax" from a summary of how honey is made. What is the problem?', 'An important step is missing from it.', ['Nothing: any step can be left out.', 'The summary is too short and needs an opinion.', 'She must put the last step first.'], 'A summary of a process needs all the main steps.'),
    k(5, 'Which summary of the fynbos text says something the text does NOT say?', 'Fynbos grows only because it rains all year.', ['Many fynbos plants need fire for their seeds to open.', 'Fynbos plants save water with small, tough leaves.', 'Fire helps fynbos renew itself.'], 'The text says the summers are hot and dry, and nothing about all-year rain.'),
    k(5, 'Which is the best summary of this text? "The N2 was closed on Tuesday morning after a lorry was overturned by strong winds. Traffic was diverted through the town and two lanes reopened at noon."', 'Winds overturned a lorry and closed the N2 for part of Tuesday.', ['Traffic was diverted through the town and two lanes reopened at noon.', 'Strong winds are very dangerous for lorries on the N2.', 'Lorries should not drive on the N2 on windy days.'], 'It gives the cause, the main event and the time.'),
    k(5, 'Which statement about summaries is correct?', 'A good summary makes sense without the original.', ['A good summary uses many of the original sentences.', 'A good summary includes your opinion about the text.', 'A good summary keeps all of the small examples.'], 'A summary must stand on its own and give the main points.'),
  ],
};

export const UNITS_ENGLISH4: Unit[] = [U31, U32, U33, U34, U35, U36, U37, U38, U39, U40];
