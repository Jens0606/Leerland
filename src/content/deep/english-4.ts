// Deep course "english" (English Home Language, CAPS Gr 4-6), units 31-40: active and passive, connectives,
// pronoun types, gerunds and infinitives, sound devices, homophones, phrases and sentence types,
// conditionals, visual texts, summarising. Language course: the same English text is in the af and en fields.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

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
    k(1, 'Which sentence is in the passive voice?', 'The cat was chased by the dog.', ['The dog chased the cat.', 'The dog is chasing the cat.', 'The dog will chase the cat.'], 'In a passive sentence the receiver (the cat) comes first and the verb is "was chased".'),
    k(1, 'In the sentence "Thandi baked the cake", who is the doer?', 'Thandi', ['The cake', 'Baked', 'There is no doer'], 'The doer is the one who does the action. Thandi did the baking.'),
    k(1, 'Which verb pattern makes the passive voice?', 'a form of "be" + past participle', ['"have" + the -ing form', '"will" + the plain verb', '"to" + the plain verb'], 'The passive is always made with "be" and the past participle, such as "was broken".'),
    k(1, 'Choose the correct word: "The window ___ by the ball."', 'was broken', ['broke', 'was breaking', 'were broken'], '"The window" is singular and the sentence is in the past, so "was broken".'),
    k(2, 'Which is the passive form of "Sipho kicked the ball"?', 'The ball was kicked by Sipho.', ['The ball kicked Sipho.', 'Sipho was kicked by the ball.', 'The ball is kicked by Sipho.'], 'The ball is the receiver, so it goes first. The tense stays past: "was kicked".'),
    k(2, 'Which sentence is in the active voice?', 'The ranger fed the lions.', ['The lions were fed by the ranger.', 'The lions were fed at six.', 'The lions had been fed by the ranger.'], 'The doer (the ranger) comes first and the verb is a simple "fed".'),
    k(2, 'Why is the passive a good choice in "The bridge was closed"?', 'We do not know, or do not need to say, who closed it.', ['Because the bridge did the closing.', 'Because every sentence needs a by-part.', 'Because it tells us about the future.'], 'The passive lets us leave out the doer when it is unknown or unimportant.'),
    k(2, 'Which sentence leaves out the doer?', 'The windows were cleaned.', ['The windows were cleaned by Mr Dube.', 'Mr Dube cleaned the windows yesterday.', 'The windows were cleaned by the rain.'], 'There is no "by ..." part, so the reader is not told who cleaned the windows.'),
    k(2, 'Which sentence is the present-tense passive of "The shop locks the door at six"?', 'The door is locked at six.', ['The door was locked at six.', 'The door is locking at six.', 'The door has locked at six.'], 'Present tense: "is" + past participle "locked".'),
    k(2, 'In "The letter was written by Lerato", which word is the past participle?', 'written', ['was', 'letter', 'by'], '"Written" is the past participle of "write". "Was" is the helping verb "be".'),
    k(3, 'What tense is "The road has been closed"?', 'present perfect passive', ['simple past passive', 'present continuous passive', 'future passive'], '"has been" + past participle is the present perfect passive.'),
    k(3, 'Which is the passive of "They will announce the winners"?', 'The winners will be announced.', ['The winners will announce.', 'The winners are announcing.', 'The winners will been announced.'], 'Future passive: will + be + past participle.'),
    k(3, 'Which is the passive of "The workers were repairing the road"?', 'The road was being repaired by the workers.', ['The road was repaired by the workers.', 'The road is being repaired by the workers.', 'The road had been repaired by the workers.'], 'The original is past continuous, so the passive must be "was being repaired".'),
    k(3, 'Which sentence is passive AND tells us the doer?', 'The match was won by the Sharks.', ['The match was exciting.', 'The Sharks won the match.', 'The match was long and the Sharks won.'], '"was won by the Sharks" has "be" + past participle and a by-part. "The match was exciting" has no action.'),
    k(3, 'Which sentence is NOT passive?', 'The soup was hot.', ['The soup was stirred by Gran.', 'The soup was served at noon.', 'The soup had been eaten.'], '"Hot" is a describing word. Nothing is done to the soup, so there is no passive.'),
    k(3, 'Which sentence uses the passive because the doer is not important?', 'Tickets are sold at the gate.', ['The clerk sells tickets at the gate.', 'Mr Naidoo is selling tickets at the gate.', 'We sold tickets at the gate.'], 'The reader only needs to know where tickets can be bought, not who sells them.'),
    k(4, 'Which sentence means the same as "The principal had signed the letters"?', 'The letters had been signed by the principal.', ['The letters were signed by the principal.', 'The letters have been signed by the principal.', 'The letters had signed the principal.'], 'The original is past perfect ("had signed"), so the passive is "had been signed".'),
    k(4, 'Which passive sentence is in the present continuous?', 'The field is being mowed.', ['The field is mowed.', 'The field has been mowed.', 'The field was being mowed.'], '"is being" + past participle makes the present continuous passive.'),
    k(4, 'Which is the active form of "Zinhle\'s mother was driven to the clinic by her neighbour"?', 'Her neighbour drove Zinhle\'s mother to the clinic.', ['Zinhle\'s mother drove her neighbour to the clinic.', 'Her neighbour has driven Zinhle\'s mother to the clinic.', 'Her neighbour was driving Zinhle\'s mother to the clinic.'], 'The doer (the neighbour) goes first and the tense stays simple past: "drove".'),
    k(4, 'Which sentence is correct?', 'The trophies were won by our school.', ['The trophies was won by our school.', 'The trophies were win by our school.', 'The trophies are been won by our school.'], '"Trophies" is plural so we need "were", and the main verb is the past participle "won".'),
    k(4, 'Which sentence can be turned into the passive voice?', 'Mandla opened the gate.', ['Mandla slept soundly.', 'Mandla arrived late.', 'Mandla smiled.'], 'Only "opened the gate" has a receiver. Sleeping, arriving and smiling do not act on anything.'),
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
    k(1, 'Choose the best word: "I took an umbrella ___ it was raining."', 'because', ['but', 'then', 'also'], '"Because" gives the reason for taking the umbrella.'),
    k(1, 'Which connective shows a difference?', 'but', ['so', 'then', 'also'], '"But" joins two ideas that go against each other.'),
    k(1, 'Which word usually comes at the very END of a list of steps?', 'finally', ['first', 'next', 'however'], '"Finally" signals the last step.'),
    k(2, 'Choose the best word: "The shop was closed, ___ we went home."', 'so', ['because', 'although', 'whereas'], 'Going home is the result of the shop being closed, so we need a result word.'),
    k(2, 'Which connective means the same as "as a result"?', 'therefore', ['moreover', 'similarly', 'however'], '"Therefore" also shows that something is a result of what came before.'),
    k(2, 'Which pair of words shows ADDITION?', 'also, moreover', ['so, therefore', 'but, however', 'first, finally'], '"Also" and "moreover" add another idea.'),
    k(2, 'Choose the best word: "Sipho loves maths. ___, his sister prefers art."', 'However', ['Therefore', 'Moreover', 'Finally'], 'The two children have different tastes, so we need a contrast word.'),
    k(2, 'Which connective shows that the writer is giving a personal view?', 'In my opinion', ['As a result', 'Next', 'Similarly'], '"In my opinion" tells the reader that what follows is the writer\'s view, not a fact.'),
    k(2, 'Which sentence uses "because" correctly?', 'We were late because the bus broke down.', ['We were late because we missed the bus, so.', 'The bus broke down because we were late.', 'Because we were late, but the bus broke down.'], 'The breakdown is the reason for being late. "Because" must go before the reason.'),
    k(3, 'Which connective best fills the gap? "It was very cold. ___, we still went swimming."', 'However', ['Therefore', 'In addition', 'First'], 'Swimming in the cold is surprising, so we need a word of contrast.'),
    k(3, 'Which sentence has the cause and effect in the wrong order for its meaning?', 'We were hungry, because we ate a big lunch.', ['We ate a big lunch, so we were not hungry.', 'We were not hungry because we ate a big lunch.', 'We ate a big lunch. As a result, we were not hungry.'], 'Eating a big lunch cannot be the reason for being hungry. It is the reason for NOT being hungry.'),
    k(3, 'Which connective belongs in the group: "whereas, although, however"?', 'on the other hand', ['in addition', 'as a result', 'for instance'], 'All of these show contrast. "On the other hand" is a contrast phrase too.'),
    k(3, 'Which group of connectives could be used in a set of instructions?', 'first, next, after that, finally', ['however, whereas, although, yet', 'because, since, so, therefore', 'in my opinion, I believe, I think, personally'], 'Instructions need sequence connectives to put the steps in order.'),
    k(3, 'Which connective best joins these ideas? "Lerato practised every day. ___, she won the race."', 'As a result', ['However', 'Whereas', 'Similarly'], 'Winning is the result of practising.'),
    k(3, 'Which word signals a concluding sentence?', 'To sum up', ['Moreover', 'Beside', 'Meanwhile'], '"To sum up" and "in conclusion" tell the reader that the writer is finishing.'),
    k(4, 'Which sentence joins the two ideas best? "Cape Town is windy. Johannesburg is calm."', 'Cape Town is windy, whereas Johannesburg is calm.', ['Cape Town is windy, so Johannesburg is calm.', 'Cape Town is windy, because Johannesburg is calm.', 'Cape Town is windy, therefore Johannesburg is calm.'], 'The two ideas are in contrast. Neither is the reason for or result of the other.'),
    k(4, 'Which pair of sentences uses "similarly" correctly?', 'Zebras eat grass. Similarly, wildebeest graze on the plains.', ['Zebras eat grass. Similarly, lions hunt at night.', 'Zebras eat grass. Similarly, they are fast.', 'Zebras eat grass. Similarly, because lions hunt them.'], '"Similarly" links two ideas that are alike: both animals eat grass.'),
    k(4, 'Read: "The river was low. ___ the farmers had little water for their crops." Which connective fits best?', 'As a result,', ['Whereas', 'Although', 'In my opinion,'], 'The low river led to the farmers having little water. That is cause and effect.'),
    k(4, 'In which sentence is the connective in the right place?', 'Although it was hot, we wore our jerseys.', ['We wore our jerseys although it was hot, however.', 'It was hot, because we wore our jerseys.', 'Therefore it was hot we wore our jerseys.'], '"Although" starts a dependent part that is in contrast with the main idea.'),
    k(4, 'Which connective would a writer use to give a reason and then an example?', 'For instance', ['Meanwhile', 'Nevertheless', 'Finally'], '"For instance" and "for example" introduce examples.'),
    k(5, 'The two sentences below are in the wrong order. Which connective shows it? "Finally, we mixed the batter. First, we turned on the oven."', 'The order is wrong: "first" must come before "finally".', ['"Finally" and "first" are both contrast words.', 'The order is right because "finally" comes first.', 'There is no problem because the order does not matter.'], '"First" starts a sequence and "finally" ends it, so "Finally" cannot come before "First".'),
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
<g stroke="#333" stroke-width="2" fill="none"><path d="M185 40 q15 -14 30 0 q-15 14 -30 0"/></g>
`;

const U33: Unit = {
  id: 'english-pronouns-types',
  title: B('Voornaamwoorde van alle soorte', 'Relative, interrogative and indefinite pronouns'),
  blurb: B('Who, which, whose, someone: die hele voornaamwoordfamilie.', 'Who, which, whose, someone: meet the whole pronoun family.'),
  pic: 'busts-in-silhouette',
  ages: ['9-11'],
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
    pg('Someone, anyone, nobody', `Indefinite pronouns do not name a particular person or thing: someone, anyone, everyone, nobody, something, anything, everything, nothing, anywhere.\n\nThey take singular verbs: Everyone is here. Nobody has seen it.\n\nThe missing lunch box: Lwazi's blue lunch box was missing. "Anyone who was in the classroom could have taken it," said Mrs Pillay. Nobody had seen anything. Then Lwazi remembered something: he had left it on the bus.`, { pic: 'school-backpack' }),
  ],
  asks: [
    k(1, 'Which word is a relative pronoun? "The girl who won the race is my cousin."', 'who', ['girl', 'race', 'cousin'], '"Who" joins the describing part "won the race" to the noun "girl".'),
    k(1, 'Which pronoun do we use to join a describing part to a PERSON? "The man ___ fixed our roof is Mr Khoza."', 'who', ['which', 'where', 'whose'], '"Who" is for people.'),
    k(1, 'Which of these is an indefinite pronoun?', 'someone', ['whose', 'which', 'that'], '"Someone" does not name a particular person.'),
    k(1, 'Choose the word: "The boy ___ bicycle was stolen reported it."', 'whose', ['who', 'which', 'that'], '"Whose" shows ownership: the bicycle belongs to the boy.'),
    k(2, 'Choose the word: "The soup, ___ was very hot, burnt my tongue."', 'which', ['who', 'whose', 'where'], '"Which" is for things, and the comma shows it is extra detail.'),
    k(2, 'Choose the word: "This is the town ___ my gran was born."', 'where', ['who', 'whose', 'whom'], '"Where" is the relative pronoun for places.'),
    k(2, 'Which sentence contains an interrogative pronoun?', 'What did you find under the bed?', ['I found the keys that were lost.', 'Nobody saw the thief.', 'Those are my shoes.'], '"What" asks a question. The others contain a relative, an indefinite and a demonstrative pronoun.'),
    k(2, 'What kind of pronoun is "those" in "Those are my shoes"?', 'demonstrative', ['relative', 'interrogative', 'indefinite'], '"Those" points at things far from the speaker and stands alone.'),
    k(2, 'Which sentence has an indefinite pronoun?', 'Someone left the gate open.', ['Whose gate is open?', 'That gate is open.', 'The man who left is gone.'], '"Someone" is indefinite. "Whose" is interrogative, "that" demonstrative and "who" relative.'),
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
    k(4, 'In which sentence is "that" a RELATIVE pronoun?', 'The cake that Gran baked is gone.', ['That is a big cake.', 'I want that one.', 'Who baked that?'], 'Only in the first does "that" join "Gran baked" to the noun "cake".'),
    k(4, 'Which sentence contains both an indefinite and a relative pronoun?', 'Everyone who came enjoyed it.', ['Whose bag is this?', 'Someone took mine.', 'The girl who won is tall.'], '"Everyone" is indefinite and "who" is relative.'),
    k(5, 'Which sentence has no mistake?', 'Nobody knows whose bag this is.', ['Nobody know whose bag this is.', 'Nobody knows who\'s bag this is.', 'Nobody knows which bag whose this is.'], '"Nobody" takes "knows". "Whose" shows ownership; "who\'s" means "who is".'),
    k(5, 'Read: "Anyone who was in the classroom could have taken it." Which word is the relative pronoun?', 'who', ['Anyone', 'could', 'taken'], '"Anyone" is indefinite. "Who" joins "was in the classroom" to "anyone".'),
    k(5, 'Which statement about "who" is true?', 'It is interrogative in "Who is at the door?" and relative in "The man who is at the door is my uncle."', ['It is always interrogative.', 'It is relative in both of those sentences.', 'It is indefinite in "Who is at the door?"'], 'The same word can do different jobs: asking a question, or joining a describing part to a noun.'),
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
    k(1, 'Choose the correct form: "She wants ___ a doctor."', 'to be', ['being', 'be', 'been'], '"Want" is followed by an infinitive.'),
    k(2, 'Which sentence has a gerund as its subject?', 'Swimming keeps you fit.', ['She is swimming.', 'The swimming kids laughed.', 'We went to swim.'], 'In the first sentence "Swimming" is a noun doing the job of subject.'),
    k(2, 'Choose the correct form: "He enjoys ___."', 'playing', ['to play', 'play', 'played'], '"Enjoy" is followed by a gerund.'),
    k(2, 'Choose the correct form: "We decided ___ early."', 'to leave', ['leaving', 'left', 'leave'], '"Decide" is followed by an infinitive.'),
    k(2, 'What is a finite verb?', 'A verb that has a subject and shows tense.', ['A verb that always ends in -ing.', 'A verb that has "to" in front of it.', 'A verb that works as a noun.'], 'Finite verbs change with the subject and the time of the action.'),
    k(2, 'In "The running tap wasted water", which word is a present participle used as an adjective?', 'running', ['tap', 'wasted', 'water'], '"Running" describes the noun "tap".'),
    k(2, 'In "The broken window was replaced", which word is a past participle used as an adjective?', 'broken', ['window', 'was', 'replaced'], '"Broken" describes the noun "window". (The word "replaced" is part of the verb.)'),
    k(3, 'Choose the correct form: "Lerato is good at ___."', 'drawing', ['to draw', 'draw', 'drew'], 'After a preposition ("at") we use a gerund.'),
    k(3, 'Which verb is followed by a gerund?', 'finish', ['want', 'hope', 'refuse'], 'We say "finish reading". The other three are followed by an infinitive.'),
    k(3, 'Which sentence is correct?', 'She refused to answer.', ['She refused answering.', 'She refused answer.', 'She refused answered.'], '"Refuse" is followed by an infinitive.'),
    k(3, 'In which sentence is "swimming" a gerund?', 'Swimming is good exercise.', ['She is swimming now.', 'The swimming boy waved.', 'Swimming across the river, he saw a crocodile.'], 'Only in the first is "swimming" a noun (the subject).'),
    k(3, 'Which sentence has exactly TWO non-finite verbs?', 'She enjoys swimming and hopes to join the team.', ['She swims and runs every day.', 'The team trains every day.', 'She wants to win.'], '"Swimming" (gerund) and "to join" (infinitive) are non-finite. The finite verbs are "enjoys" and "hopes".'),
    k(3, 'Which of these forms of "swim" is finite?', 'swims', ['swimming', 'to swim', 'swum'], '"Swims" shows present tense and agrees with a singular subject.'),
    k(4, 'In "Playing in the sun makes me want to sleep", which two words are a gerund and an infinitive?', 'Playing, to sleep', ['makes, to sleep', 'Playing, makes', 'want, sleep'], '"Playing" works as a noun (subject) and "to sleep" is "to" + verb. "Makes" and "want" are finite.'),
    k(4, 'In "I saw a sleeping lion", what is "sleeping"?', 'a present participle used as an adjective', ['a gerund used as a subject', 'an infinitive', 'a finite verb'], '"Sleeping" describes the lion. It does not work as a noun.'),
    k(4, 'Which sentence is correct?', 'I look forward to meeting you.', ['I look forward to meet you.', 'I look forward meeting you.', 'I look forward to be meeting you.'], 'In "look forward to", "to" is a preposition, so it must be followed by a gerund.'),
    k(4, 'In which sentence is a gerund the OBJECT of the verb?', 'Thabo hates cleaning his room.', ['Cleaning his room is tiring.', 'He is cleaning his room.', 'He wants to clean his room.'], 'In the first, "cleaning his room" is what Thabo hates. In the second it is the subject.'),
    k(4, 'Which of these is NOT a non-finite form of "sing"?', 'sings', ['to sing', 'singing', 'sung'], '"Sings" is finite: it shows present tense for a singular subject.'),
    k(5, 'Which sentence uses a gerund and an infinitive correctly?', 'Lindiwe practises dancing because she hopes to win.', ['Lindiwe practises to dance because she hopes winning.', 'Lindiwe practises dance because she hopes to winning.', 'Lindiwe practising dances because she hopes win.'], '"Practise" takes a gerund, and "hope" takes an infinitive.'),
    k(5, 'In "Running late, Sipho grabbed his bag", what is "running"?', 'a present participle describing Sipho', ['a gerund used as the subject', 'an infinitive', 'a finite verb'], '"Running late" describes Sipho. It is not a noun, so it is not a gerund.'),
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
  pages: [
    pg('Playing with sounds', `Poets and storytellers choose words for how they sound, not only for what they mean. These are called sound devices.\n\nAlliteration is the repetition of the same starting sound: "big brown bear". It is the sound, not the letter, that counts: "knee" and "nest" alliterate, but "city" and "cat" do not.\n\nAssonance is the repetition of a vowel sound in nearby words: "The green leaves seem to dream."\n\nConsonance is the repetition of a consonant sound, often at the end or in the middle of words: "The black truck stuck in the thick muck."`),
    pg('Words that sound like what they mean', `Onomatopoeia (say it: on-o-mat-o-PEE-a) is a word that imitates a sound: buzz, hiss, crash, splash, sizzle, plink. When you read the word, you almost hear the thing.\n\nAn interjection is a short word that shows a sudden feeling: Wow! Ouch! Yuck! Hooray! It often stands alone and is followed by an exclamation mark.\n\nThe sausages sizzled on the braai. (onomatopoeia)\nOuch! I burnt my finger. (interjection)`, { pic: 'fire' }),
    pg('Repeating on purpose', `Repetition means using the same word or line again. A refrain is a line or group of lines repeated at regular places in a poem or song, often at the end of each verse.\n\nWhy repeat? To make the main idea stronger, to give the poem a rhythm, to build excitement, and to make it easy to remember. Think of the chorus of a song.\n\nWhen you analyse a poem, always ask: What is the effect of this device? Naming it is only half the job. Explain what it does for the reader.`),
    pg('Storm song', `The storm is coming, the storm is coming!\nThe sky grumbles, rumbles, tumbles,\nthen CRASH! The thunder cracks.\nRain drums on the roof of tin,\nplink, plonk, plink, plack.\nWhoosh! The wind whips washing wild.\nWow! The whole street waves.\nThe storm is going, the storm is going,\nand the sun dries up the day.\n\nSee how many devices you can spot: alliteration (whips washing wild), onomatopoeia (crash, plink, whoosh), an interjection (Wow!), and a refrain (the storm is coming).`, { pic: 'cloud-with-lightning-and-rain', diagram: { svg: POEM_LINES, parts: [
      part('refrain', 330, 46, 'Refrain', 'The first and last lines repeat "the storm is coming/going" to frame the poem and stress its main idea.'),
      part('rumble', 205, 76, 'Rhyme and assonance', 'grumbles, rumbles, tumbles repeat the same "um" sound, like rolling thunder.'),
      part('crash', 75, 106, 'Onomatopoeia', '"CRASH" sounds like the thunder it describes.'),
      part('plink', 225, 136, 'Onomatopoeia', 'plink, plonk, plink, plack imitate raindrops on a tin roof.'),
      part('whips', 290, 166, 'Alliteration', 'whips washing wild repeats the "w" sound, like the wind.'),
      part('wow', 85, 196, 'Interjection', '"Wow!" shows the sudden feeling of the speaker.'),
    ] } }),
  ],
  asks: [
    k(1, 'Which phrase has alliteration?', 'big brown bear', ['tall green tree', 'a very old house', 'a hot sunny day'], 'The words "big brown bear" all begin with the same sound, /b/.'),
    k(1, 'Which word is onomatopoeic?', 'buzz', ['bee', 'yellow', 'hive'], 'The word "buzz" imitates the sound of a bee.'),
    k(1, 'Which of these is an interjection?', 'Ouch!', ['Table', 'Slowly', 'Because'], 'An interjection shows a sudden feeling, such as pain.'),
    k(1, 'A line repeated at regular places in a poem is called a ___.', 'refrain', ['stanza', 'simile', 'interjection'], 'A refrain is repeated, like the chorus of a song.'),
    k(2, 'Which word imitates a sound?', 'splash', ['wet', 'wave', 'ocean'], '"Splash" sounds like water hitting something.'),
    k(2, 'Which line contains alliteration?', 'Thabo thumped the thick door.', ['The cat sat on the warm mat.', 'She opened the old gate.', 'Rain fell on the roof.'], '"Thabo thumped the thick" all start with the "th" sound.'),
    k(2, 'What is assonance?', 'the repetition of vowel sounds in nearby words', ['the repetition of the starting sound of words', 'a word that imitates a sound', 'a line repeated in a poem'], '"The green leaves seem to dream" repeats the long "ee" vowel.'),
    k(2, 'What is consonance?', 'the repetition of consonant sounds, often at the ends or middles of words', ['the repetition of a vowel sound', 'a word that sounds like its meaning', 'a sudden word of feeling'], 'In "black truck stuck", the final "k" sound is repeated.'),
    k(2, 'Which sentence has an interjection?', 'Wow! That is a huge elephant.', ['That elephant is huge.', 'Is that a huge elephant?', 'Look at the huge elephant.'], '"Wow!" is the interjection: it shows surprise.'),
    k(2, 'Which word best imitates the sound of sausages frying on a braai?', 'sizzle', ['steam', 'warm', 'delicious'], '"Sizzle" is onomatopoeic.'),
    k(3, 'Which line repeats the same vowel sound in several words?', 'The green leaves seem to dream.', ['Big Bheki bounced the ball.', 'Crash! Bang! Boom!', 'The storm is coming, the storm is coming.'], 'The long "ee" sound appears in green, leaves, seem and dream: assonance.'),
    k(3, 'What is the effect of onomatopoeia such as "plink, plonk" in a poem?', 'It lets the reader hear the sound.', ['It makes the poem rhyme.', 'It tells us the time of day.', 'It shows that the poem is sad.'], 'Sound words make the description more lively and real.'),
    k(3, 'Which is the best example of consonance?', 'The black truck stuck in the thick muck.', ['Brave Bongani bounced the ball.', 'Crash! Boom! Bang!', 'The green leaves seem to dream.'], 'The final "k" sound repeats.'),
    k(3, 'A poet repeats "The storm is coming" at the start. What is the main effect?', 'It stresses the main idea and gives the poem a rhythm.', ['It makes the poem longer without adding meaning.', 'It hides the meaning from the reader.', 'It shows that the poet ran out of ideas.'], 'A refrain stresses the main idea and helps the poem to be remembered.'),
    k(3, 'Which word is NOT onomatopoeic?', 'slowly', ['hiss', 'crash', 'buzz'], '"Slowly" describes how something is done. It does not imitate a sound.'),
    k(3, 'Which interjection fits? Stepping on a thorn, Thabo shouted "___!"', 'Ouch', ['Wow', 'Hooray', 'Yum'], '"Ouch" shows sudden pain.'),
    k(4, 'Which pair of words alliterates?', 'knee, nest', ['city, cat', 'chef, chair', 'gem, goat'], '"Knee" and "nest" both start with the /n/ sound. Alliteration depends on sound, not spelling.'),
    k(4, 'Which sentence has alliteration AND onomatopoeia?', 'Wild wasps whizz and buzz.', ['Big bears bite berries.', 'Crash! Boom! Bang!', 'The green leaves seem to dream.'], '"Wild wasps whizz" repeats the /w/ sound, and "buzz" imitates a sound.'),
    k(4, 'Why might a poet use short, sharp words such as "crash", "crack" and "snap" in a storm poem?', 'The short, sharp sounds suit the sudden noises of a storm.', ['Short words are easier to spell.', 'All poems must have short words.', 'Because they all rhyme with "storm".'], 'Good poets choose sounds that match the mood or action.'),
    k(4, 'Which sentence has alliteration of the "sh" sound?', 'She sells shiny shells by the shore.', ['Chip chose cheese.', 'The cat sat still.', 'Many monkeys munch mangoes.'], '"She sells shiny shells" all start with /sh/. "Many monkeys munch mangoes" alliterates, but with /m/.'),
    k(4, 'Which statement is true?', 'Alliteration depends on the sound at the start of words, not their spelling.', ['Alliteration repeats vowel sounds inside words.', 'Alliteration only works with the letter "s".', 'Alliteration is a word that imitates a sound.'], '"Phone" and "fish" alliterate because both begin with /f/.'),
    k(5, 'Which sentence contains an interjection, alliteration AND onomatopoeia?', 'Wow! The wild wind went whoosh.', ['The wild wind blew hard.', 'Wow! The wind blew hard.', 'Crash! The thunder cracked.'], '"Wow" is the interjection, "wild wind went" repeats the /w/ sound, and "whoosh" imitates the sound of wind.'),
    k(5, 'Read: "Drip, drip, drip. The tap is leaking. Drip, drip, drip. I cannot sleep." Which two devices work together?', 'onomatopoeia and repetition', ['alliteration and assonance', 'simile and metaphor', 'interjection and personification'], '"Drip" imitates a sound, and repeating it shows how annoying the sound is.'),
    k(5, 'Which statement is correct?', 'A phrase such as "buzzing bees" can use alliteration and onomatopoeia together.', ['A word can use only one device at a time.', 'Onomatopoeia is always an interjection.', 'Alliteration must contain a sound word.'], '"Buzzing bees" repeats /b/ at the start and "buzzing" imitates a sound.'),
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
  pages: [
    pg('Homophones: same sound, different spelling', `Homophones are words that sound the same but have different spellings and different meanings.\n\nthere (place), their (belonging to them), they're (they are)\nto (towards), too (also, or more than enough), two (the number 2)\nwrite (put words on paper), right (correct, or the opposite of left)\nwhole (all of it), hole (an opening)\nhear (with your ears), here (in this place)\nweather (rain, sun, wind), whether (if)\n\nOnly the context (the other words in the sentence) tells you which spelling to choose.`),
    pg('Homonyms: same spelling, same sound', `A homonym is a word with the same spelling and the same sound as another word, but a completely different, unrelated meaning.\n\nbat: a flying animal / a stick for hitting a ball\nbark: the skin of a tree / the sound a dog makes\nbank: where you keep money / the side of a river\n\nTo choose the right meaning, look at the sentence: "The bat flew out of the cave" is about an animal. "He swung the bat" is about cricket.`, { diagram: { svg: BAT_PIC, parts: [
      part('animal', 102, 150, 'bat: a flying animal', 'A small flying mammal that sleeps upside down in caves and roofs.'),
      part('cricket', 300, 180, 'bat: a cricket bat', 'A flat wooden bat used to hit the ball. The word is spelt and sounds the same, but the meaning is unrelated.'),
      part('word', 200, 150, 'One word, two meanings', 'When two unrelated meanings share the same spelling and sound they are called homonyms.'),
    ] } }),
    pg('Polysemes and paronyms', `A polyseme is one word with several RELATED meanings.\n\nfoot: of a person, of a mountain (the bottom), of a bed (the end where your feet go)\nmouth: of a person, of a river (the opening where it meets the sea)\n\nThe meanings are connected: they share an idea. Homonyms are different: nothing connects a bat that flies with a bat for cricket.\n\nParonyms are words that look or sound similar but have different meanings: affect (to change something) and effect (the result), accept (to take) and except (leaving out), quiet (silent) and quite (rather).`),
    pg('Mandla\'s mixed-up note', `Mandla was in a hurry and wrote this note to his mother:\n\n"Their was a hole lot of rain, so I went too the shop right away. I want to by some bread. They're are two loaves left, and I will bring there change back."\n\nMandla made five mistakes. The note should read: "There was a whole lot of rain, so I went to the shop right away. I want to buy some bread. There are two loaves left, and I will bring their change back."`, { fun: 'Spellcheckers on computers cannot always find homophone mistakes, because each wrong word is still a real word. Careful readers still need to check.' }),
  ],
  asks: [
    k(1, 'Choose the word: "I can ___ the birds singing."', 'hear', ['here', 'hair', 'ear'], '"Hear" is what we do with our ears. "Here" means in this place.'),
    k(1, 'Choose the word: "Please ___ your name on the page."', 'write', ['right', 'rite', 'wrote'], '"Write" is to put words on paper.'),
    k(1, 'Which word means "also"?', 'too', ['to', 'two', 'tow'], '"Too" means "also" or "more than enough".'),
    k(1, 'Which word means "all of something"?', 'whole', ['hole', 'hall', 'hoe'], '"Whole" means all of it. A "hole" is an opening.'),
    k(2, 'Choose the word: "___ going to the park." (They are)', 'They\'re', ['Their', 'There', 'Theyre'], '"They\'re" is short for "they are".'),
    k(2, 'Choose the word: "The learners put ___ bags on the shelf."', 'their', ['there', 'they\'re', 'thare'], '"Their" shows that the bags belong to the learners.'),
    k(2, 'What is a homophone?', 'a word that sounds the same as another but is spelt differently and means something different', ['a word with the same spelling as another but a different meaning', 'a word that means the same as another word', 'two words that rhyme with each other'], '"Write" and "right" sound the same but are spelt differently.'),
    k(2, 'What is a homonym?', 'a word with the same spelling and sound as another, but a different meaning', ['a word that sounds the same but is spelt differently', 'a word that means the opposite of another word', 'a word borrowed from another language'], 'Bat (animal) and bat (cricket) are spelt and said the same way.'),
    k(2, 'Which word is a homonym?', 'bark', ['write', 'quick', 'tall'], '"Bark" can mean the skin of a tree or the sound a dog makes.'),
    k(2, 'Choose the word: "The ___ in Cape Town changes quickly."', 'weather', ['whether', 'wetter', 'whither'], '"Weather" is about rain, sun and wind. "Whether" means "if".'),
    k(3, 'Which sentence uses all three words correctly?', 'They\'re putting their bags over there.', ['Their putting there bags over they\'re.', 'There putting they\'re bags over their.', 'They\'re putting there bags over their.'], '"They\'re" = they are, "their" = belonging to them, "there" = in that place.'),
    k(3, '"He swung the bat" and "The bat flew out of the cave" show the word "bat" used as a pair of ___.', 'homonyms', ['homophones', 'paronyms', 'synonyms'], 'Same spelling and sound, unrelated meanings.'),
    k(3, 'Which pair of words are homophones?', 'right, write', ['bat, bat', 'affect, effect', 'foot, foot'], '"Right" and "write" sound the same but are spelt differently.'),
    k(3, 'Choose the word: "Too much sun can ___ your skin."', 'affect', ['effect', 'affects', 'effected'], '"Affect" is the verb meaning "to change or influence". "Effect" is usually the noun for the result.'),
    k(3, 'What is a polyseme?', 'one word with several related meanings', ['two words that sound the same', 'two words with opposite meanings', 'a word with no meaning'], 'The word "foot" has related meanings: part of a body, the bottom of a mountain.'),
    k(3, 'Which meaning of "foot" is used: "We camped at the foot of the mountain"?', 'the bottom part', ['the body part at the end of a leg', 'a unit of length', 'to pay a bill'], 'The foot of a mountain is its lowest part.'),
    k(3, 'Which pair of words are paronyms (similar but with different meanings)?', 'quiet, quite', ['write, right', 'bat, bat', 'mouth, mouth'], '"Quiet" and "quite" look and sound a bit alike but mean different things.'),
    k(4, 'Choose the word: "Everyone ___ Sipho came on time."', 'except', ['accept', 'expect', 'accepts'], '"Except" means "leaving out". "Accept" means "to take or agree to".'),
    k(4, 'Which sentence uses "accept" correctly?', 'I accept your invitation with pleasure.', ['Everyone will come, accept Lebo.', 'Please accept the door.', 'I accept for the last biscuit.'], '"Accept" means to take or agree to something.'),
    k(4, 'Which sentence has a homophone mistake?', 'I have two sisters and a brother to.', ['Our whole class went to the zoo.', 'The weather was cold.', 'Whether it rains or not, we will go.'], 'The last word should be "too" (also). The other sentences are correct.'),
    k(4, 'The "mouth" of a river and the "mouth" of a person are connected by the idea of an opening. What is such a word called?', 'a polyseme', ['a homophone', 'a paronym', 'a homonym'], 'The meanings are related, so the word is a polyseme.'),
    k(4, 'Which pair are homonyms?', 'bank (for money) and bank (of a river)', ['knight and night', 'foot of a person and foot of a mountain', 'quiet and quite'], 'Both "bank"s are spelt and said the same, but the meanings are unrelated.'),
    k(5, 'Which sentence has TWO homophone errors?', 'Their going to the shop to by bread.', ['They\'re going to the shop to buy bread.', 'There going to the shop to buy bread.', 'They\'re going to the shop to by bread.'], '"Their" should be "They\'re" and "by" should be "buy".'),
    k(5, 'Which is the correct version of "Their was a hole lot of rain, so I went to the shop right away"?', 'There was a whole lot of rain, so I went to the shop right away.', ['Their was a whole lot of rain, so I went to the shop right away.', 'There was a hole lot of rain, so I went to the shop right away.', 'They\'re was a whole lot of rain, so I went to the shop right away.'], '"There was" is correct, and "a whole lot" means "a great amount".'),
    k(5, 'Which sentence uses both "quiet" and "quite" correctly?', 'It was quite quiet in the library.', ['It was quiet quite in the library.', 'It was quite quite in the library.', 'It was quiet quiet in the library.'], '"Quite" means rather, and "quiet" means silent.'),
  ],
};

export const UNITS_ENGLISH4: Unit[] = [U31, U32, U33, U34, U35, U36];
