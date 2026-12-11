// Deep course "english", coverage units: parts of a sentence (subject, verb, objects, adverbials)
// and life writing (biography, CV, obituary, tribute). The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

const PARTS = `
<rect x="10" y="95" width="68" height="70" rx="10" fill="#ffe3a3" ${S}/>
<rect x="84" y="95" width="68" height="70" rx="10" fill="#cfe8f7" ${S}/>
<rect x="158" y="95" width="76" height="70" rx="10" fill="#d5ecc2" ${S}/>
<rect x="240" y="95" width="68" height="70" rx="10" fill="#f6c6d4" ${S}/>
<rect x="314" y="95" width="76" height="70" rx="10" fill="#e3d6f7" ${S}/>
<path d="M44 90 v-35 h140" fill="none" stroke="#999" stroke-width="2"/>
<path d="M44 170 v30 h340 v-30" fill="none" stroke="#999" stroke-width="2"/>
`;

const U1: Unit = {
  id: 'english-sentence-parts',
  title: B('Sindele: onderwerp, werkwoord en voorwerpe', 'The parts of a sentence: subject, verb and objects'),
  blurb: B('Wie doen wat, aan wie, wanneer? Ontleed ŉ sin in sy dele.', 'Who does what, to whom, and when? Take a sentence apart into its working parts.'),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 1, 'Sentences: subject and object'),
    cap('L', 5, 1, 'Subject, object and verb phrase'),
    cap('L', 6, 2, 'Subject and object; transitive verbs'),
  ],
  pages: [
    pg(
      'Subject and verb',
      `Every sentence has a subject and a predicate.\n\nThe subject is who or what the sentence is about, and it does the action. To find it, ask "Who or what ...?" before the verb.\nThe predicate says something about the subject. Its heart is the verb.\n\n"The tall girl | scored a goal." Subject: the tall girl. Predicate: scored a goal. Verb: scored.\n\nThe subject can be a noun, a pronoun or a group of words (a noun phrase): "Thabo", "She", "The old man next door".`,
      { pic: 'puzzle-piece' },
    ),
    pg(
      'Direct and indirect objects',
      `The direct object receives the action. To find it, ask "[verb] whom or what?"\n"Sipho kicked the ball." Kicked what? The ball.\n\nThe indirect object tells to or for whom the action is done. It usually comes between the verb and the direct object.\n"The cook gave the guests soup." Gave what? Soup (direct object). Gave it to whom? The guests (indirect object).\n\nThe same idea can be written with to: "The cook gave soup to the guests."\n\nA verb that takes an object is transitive ("She read a book"). A verb that does not need one is intransitive ("She smiled").`,
      {
        diagram: dg(PARTS, [
          ['s', 44, 130, 'Subject', 'The cook: who does the action.'],
          ['v', 118, 130, 'Verb', 'gave: the action word.'],
          ['io', 196, 130, 'Indirect object', 'the guests: to whom the soup was given.'],
          ['do', 274, 130, 'Direct object', 'soup: what was given. It receives the action.'],
          ['adv', 352, 130, 'Adverbial', 'at noon: when it happened. It tells when, where, how or why.'],
        ]),
      },
    ),
    pg(
      'Adverbials and complements',
      `An adverbial adds information about when, where, how or why. It can be a single adverb (quietly), a phrase (in the garden) or a clause (because it was raining).\n"We played soccer on the field after school." On the field (where), after school (when).\n\nAfter a linking verb (be, seem, become, feel, look), the word that follows describes or renames the subject. It is called a complement, not an object:\n"The soup is hot." (hot describes the soup)\n"Mrs Dube is our principal." (principal renames Mrs Dube)\n\nSimple method: find the verb first, then ask who or what is doing it (subject), then what or whom is receiving it (object).`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      'Practice sentences',
      `1. "Nomsa baked a cake yesterday." Subject: Nomsa. Verb: baked. Direct object: a cake. Adverbial: yesterday.\n2. "My uncle sent me a parcel." Subject: my uncle. Verb: sent. Indirect object: me. Direct object: a parcel.\n3. "The children laughed loudly." Subject: the children. Verb: laughed. Adverbial: loudly. (No object: intransitive.)\n4. "Lerato became the captain." Subject: Lerato. Verb: became. Complement: the captain.\n\nTip: a sentence can have a subject and verb only ("Birds fly.") or all the parts.`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'In "The tall girl scored a goal", what is the subject?', 'The tall girl', ['a goal', 'scored', 'The tall girl scored'], 'The subject is who does the action.'),
    k(1, 'In "Sipho kicked the ball", what is the verb?', 'kicked', ['Sipho', 'the ball', 'the'], 'Kicked is the action.'),
    k(1, 'In "Sipho kicked the ball", what is the direct object?', 'the ball', ['Sipho', 'kicked the ball', 'the'], 'It receives the action.'),
    k(1, 'Which sentence has an adverbial of time?', 'We played on Saturday.', ['We played soccer. on the field.', 'We played well.', 'We played loudly.'], 'On Saturday tells when.'),
    k(2, 'In "Nomsa baked a cake yesterday", which word is the adverbial?', 'yesterday', ['baked a cake', 'cake', 'Nomsa'], 'Yesterday tells when.'),
    k(2, 'In "The children laughed loudly", is the verb transitive or intransitive?', 'Intransitive', ['Transitive', 'Both', 'Neither: there is no verb'], 'Laughed does not take an object.'),
    k(2, 'In "My uncle sent me a parcel", what is the indirect object?', 'me', ['a parcel', 'My uncle', 'sent'], 'The parcel was sent to me.'),
    k(2, 'In "My uncle sent me a parcel", what is the direct object?', 'a parcel', ['me', 'My uncle', 'sent'], 'What was sent? A parcel.'),
    k(2, 'Which question finds the subject?', 'Who or what does the action?', ['Where did it happen? Or why did it happen?', 'To whom was it given?', 'Why did it happen?'], 'The subject does the action.'),
    k(2, 'Which sentence has a subject and a verb only?', 'Birds fly.', ['Birds fly south in winter.', 'Birds eat seeds.', 'Birds build nests.'], 'There are only two words, a subject and a verb.'),
    k(3, 'In "The cook gave the guests soup", what is the indirect object?', 'the guests', ['soup', 'The cook gave', 'gave'], 'The guests received the soup.'),
    k(3, 'Which sentence has an indirect object?', 'Mum read us a story.', ['Mum read a story in the dark.', 'Mum read quietly.', 'Mum read at night.'], 'Us is the indirect object.'),
    k(3, 'Which words are adverbials in "We played soccer on the field after school"?', 'on the field, after school', ['played soccer, on the field', 'soccer, played', 'We, soccer'], 'They tell where and when.'),
    k(3, 'In "The soup is hot", what is "hot"?', 'a complement', ['a direct object', 'an indirect object', 'a subject'], 'It describes the subject after a linking verb.'),
    k(3, 'Which verb is transitive?', 'She read a book.', ['She smiled. at everyone in the room', 'She slept.', 'She arrived.'], 'Read needs an object here.'),
    k(4, 'In "Lerato became the captain", what is "the captain"?', 'a complement', ['a direct object', 'an adverbial', 'an indirect object'], 'It renames the subject after the linking verb became.'),
    k(4, 'Rewrite "He gave her a gift" with to.', 'He gave a gift to her.', ['He gave to a gift her.', 'He gave her to a gift.', 'He to her gave a gift.'], 'Direct object first, then to + indirect object.'),
    k(4, 'In "After school, Thandi quickly ate lunch", which words are adverbials?', 'After school, quickly', ['Thandi, ate lunch quickly', 'ate, lunch', 'Thandi, ate'], 'They tell when and how.'),
    k(4, 'Which sentence has two objects?', 'The teacher gave the learners homework.', ['The teacher gave homework.', 'The teacher smiled at the learners. every day', 'The teacher spoke gently.'], 'Learners is the indirect object and homework is the direct object.'),
    k(4, 'Which sentence has an adverbial of reason?', 'We stayed in because it was raining.', ['We stayed in the house. in the front garden', 'We stayed in on Sunday.', 'We stayed in quietly.'], 'Because it was raining tells why.'),
    k(4, 'In "Birds build nests in spring", what is the verb?', 'build', ['Birds', 'nests', 'spring'], 'Build is the action.'),
    k(5, 'In "The old man next door waved cheerfully", what is the whole subject?', 'The old man next door', ['The old man next door waved', 'waved cheerfully', 'next door waved'], 'The subject includes all the words that describe the noun.'),
    k(5, 'In "Sipho showed his teacher the picture quietly", which part is the adverbial?', 'quietly', ['his teacher', 'the picture', 'showed'], 'Quietly tells how.'),
    k(5, 'Which sentence has a verb that is transitive in one use and intransitive in another?', 'She sang a song / She sang beautifully.', ['She arrived / She arrived late. very late at night', 'She slept / She slept well.', 'She smiled / She smiled warmly.'], 'Sang takes an object in the first and does not in the second.'),
    k(5, 'In "My cousin from Durban gave Neo a book at the party", which words are the direct object and the adverbial?', 'a book; at the party', ['Neo; a book', 'My cousin from Durban; gave', 'Neo; at the party'], 'A book receives the action, and at the party tells where.'),
  ],
};

const U2: Unit = {
  id: 'english-life-writing',
  title: B('Lewensverhale: biografie, CV en huldeblyk', 'Life writing: biography, CV, obituary and tribute'),
  blurb: B('Skryf oor ŉ lewe: ŉ biografie, ŉ CV, ŉ in memoriam-kennisgewing en ŉ huldeblyk.', 'Writing about a life: a biography, a CV, an obituary notice and a tribute.'),
  pic: 'bookmark-tabs',
  ages: ['9-11'],
  caps: [
    cap('R', 5, 0, 'Reading biographies and diaries'),
    cap('W', 6, 0, 'Writing text types: curriculum vitae, obituary and tribute'),
    cap('W', 5, 0, 'Writing text types: reports and recounts of a life'),
  ],
  pages: [
    pg(
      'Biography and autobiography',
      `A biography is the story of a person's life, written by someone else. It is in the third person (he, she) and the past tense, and mostly in time order. An autobiography is written by the person about his or her own life, in the first person (I).\n\nA short biography has: an opening (who and why they matter), early life (born, grew up), main events and achievements, and a closing comment (what we can learn).\n\nExample: "Mama Nomsa Dlamini was born in 1950 in a small village in the Eastern Cape. As a girl she helped her mother bake bread. In 1980 she opened a bakery in Gqeberha, which fed hundreds of families. Today her recipes are used by her grandchildren. She teaches us that hard work and kindness can feed a whole community."`,
      { pic: 'bookmark-tabs' },
    ),
    pg(
      'A curriculum vitae (CV)',
      `A CV (Latin for "the course of life") is a short, factual summary of a person's education, skills and experience, used when applying for a job or place. It must be neat, accurate and honest. Typical sections:\n\n1. Personal details: name, contact details, date of birth.\n2. Profile: two or three lines about the person.\n3. Education: schools and years.\n4. Skills and achievements: languages, awards, sports, computers.\n5. Interests.\n6. References: two people who know your work, with their permission.\n\nUse headings, bullet points, short phrases and a clear layout. Do not use slang, and do not exaggerate. A learner may write a "first CV" to practise: school, languages, sports and helping at home.`,
      { pic: 'clipboard' },
    ),
    pg(
      'Obituary and tribute',
      `An obituary is a short notice announcing that someone has died. It is written with respect and care. It usually gives: the full name, age, date of death, a short summary of the person's life, the family who survive them, and details of the funeral or memorial.\n\n"With sadness we announce that Mr Themba Khumalo, aged 82, passed away on 3 March 2026 in Pietermaritzburg. A teacher for forty years, he was loved for his patience and humour. He leaves his wife, three children and seven grandchildren. The funeral will be held on Saturday 8 March at 10:00 at St John's Church."\n\nWriters often use gentle words such as "passed away" (a euphemism for died). A tribute or eulogy is a speech or short text that honours a person with warm memories and thanks. It is personal, kind and sincere.`,
      { pic: 'candle' },
    ),
  ],
  asks: [
    k(1, 'Which person writes an autobiography?', 'The person writing about his or her own life', ['A teacher writing about a pupil', 'A newspaper reporter writing about a stranger', 'A student writing about an animal'], 'Auto- means self.'),
    k(1, 'In which person is a biography written?', 'Third person (he, she)', ['First person (I)', 'Second person (you)', 'It is never written in any person'], 'A biography is about someone else.'),
    k(1, 'What does CV stand for?', 'Curriculum vitae', ['Careful vision', 'Certified value', 'Clever volunteer'], 'It is Latin for "course of life".'),
    k(1, 'Which tense is normally used in a biography of a person who lived long ago?', 'Past tense', ['Future tense', 'Command form', 'Present continuous'], 'The events happened in the past.'),
    k(2, 'A CV is mostly...', 'a short factual summary of education and skills', ['a long story about a holiday that happened last year with many details', 'a poem about work', 'a letter of complaint'], 'A CV is brief and factual.'),
    k(2, 'Which section of a CV lists schools and years?', 'Education', ['Interests', 'References', 'Profile'], 'Education lists where and when you studied.'),
    k(2, 'What is an obituary?', 'A short notice announcing someone\'s death', ['A notice of a birthday party held at a school hall on Saturday', 'A list of school rules', 'A story about a hero'], 'It is written to inform and honour.'),
    k(2, 'Which tone suits an obituary?', 'Respectful and kind', ['Funny and teasing', 'Funny and teasing, with jokes', 'Bored and careless'], 'It is about someone who has died.'),
    k(2, 'Which is a reference on a CV?', 'A person who knows your work and can speak well of you', ['A book that you have read many times in your classroom library', 'A map to your house', 'A recipe'], 'A referee vouches for you.'),
    k(2, 'Which of these belongs at the START of a biography?', 'Who the person is and why they matter', ['The funeral details', 'A list of references in the middle of a long book', 'A recipe'], 'An opening introduces the subject.'),
    k(3, 'Which sentence is from a biography?', 'She opened a bakery in 1980 that fed hundreds of families.', ['I opened a bakery and I am proud of it. in Gqeberha in 1980', 'Open the bakery at six o\'clock.', 'Will you open the bakery today?'], 'Third person and past tense.'),
    k(3, 'Which sentence is from an autobiography?', 'I was born in a small village in the Eastern Cape.', ['She was born in a village in the Eastern Cape. in 1950', 'He was born in 1950.', 'They were born there.'], 'First person: I.'),
    k(3, 'Which detail belongs in an obituary?', 'The date and place of the funeral', ['The price of the funeral flowers that were bought', 'The speaker\'s favourite food', 'A list of exam marks'], 'Obituaries give funeral details.'),
    k(3, 'What does "passed away" mean in an obituary?', 'died (said gently)', ['moved to another country', 'went to sleep', 'went on holiday'], 'It is a gentle expression for death.'),
    k(3, 'Which of these would you NOT put in a CV?', 'A joke about your friend', ['Your languages', 'Your sports achievements', 'Your school'], 'A CV is factual and professional.'),
    k(4, 'A tribute speech should mostly...', 'share warm memories and say thanks', ['list the person\'s mistakes and complain about them', 'argue about a school rule', 'give directions to a place'], 'A tribute honours the person.'),
    k(4, 'Why must a CV be honest?', 'False claims will be found out and cost trust', ['Because honesty is not necessary for people who apply for jobs', 'Because CVs are always read aloud', 'Because it makes the CV longer'], 'A CV is a record that other people rely on.'),
    k(4, 'Which of these is the best profile line for a Grade 6 learner\'s first CV?', 'A hard-working learner who speaks three languages and loves football.', ['The greatest learner that has ever lived in the world. and has won every prize', 'Lazy but good at excuses.', 'I do not know what to write.'], 'It is honest, positive and factual.'),
    k(4, 'In a biography, which part is the closing comment?', 'She teaches us that hard work and kindness can feed a community.', ['She was born in 1950.', 'In 1980 she opened a bakery.', 'As a girl she helped her mother bake. bread and sell it at the market in the village'], 'The closing comment sums up what we learn.'),
    k(4, 'Which words show that a text is an obituary?', 'passed away, survived by, funeral will be held', ['please bring, RSVP, dress code', 'first, next, finally then, after that, at last, soon', 'on sale, great prices, hurry'], 'These phrases belong to an obituary.'),
    k(4, 'Which is the correct order of a short biography?', 'Opening, early life, main events, closing comment', ['Closing comment, main events, early life, opening', 'Main events, opening, closing comment, early life', 'Early life, closing comment, opening, main events'], 'The biography usually follows time order.'),
    k(5, 'Which is the best way to write a CV education line?', 'Mandela Primary School, Gqeberha, 2019 to 2025', ['I went to a school once', 'School is a place for learning where children go every day to learn', 'Education'], 'It is exact and short.'),
    k(5, 'A learner writes a tribute to her grandmother. Which sentence is best?', 'Gogo taught me to plait hair, sing hymns and never give up.', ['My gran was old. She was very tired and lived for a very long time.', 'The woman died.', 'It was a long time ago.'], 'It uses specific, loving details.'),
    k(5, 'Why do obituaries often use "passed away" instead of "died"?', 'It is a gentler, more respectful way to speak of death', ['It is a legal term', 'It means the person is still alive', 'It is the only correct word in English for every kind of writing'], 'It is a euphemism used out of kindness.'),
    k(5, 'Compare a CV and a biography. Which statement is true?', 'A CV is a brief list of facts; a biography is a connected story of a life', ['A CV is always longer than a biography because it has many facts and pictures in it', 'A biography is a list of references', 'They are exactly the same text type'], 'A CV is factual and short; a biography tells the life story.'),
  ],
};

export const UNITS_ENGLISH37: Unit[] = [U1, U2];
