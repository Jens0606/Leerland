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

export const UNITS_ENGLISH4: Unit[] = [U31, U32];
