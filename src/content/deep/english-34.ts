// Deep course "english", coverage units: irregular verbs, future forms, negatives and questions,
// adjectives in position, prepositions in depth. The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

// ───────────────────────── irregular verbs ─────────────────────────

const U1: Unit = {
  id: 'english-irregular-verbs',
  title: B('Onreëlmatige werkwoorde', 'Regular and irregular verbs'),
  blurb: B('Waarom sê ons "gesing" maar "gespeel"? Leer die drie vorme van werkwoorde.', 'Why "sang" but "played"? Learn the three forms of a verb and the patterns of the irregular ones.'),
  pic: 'sparkles',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Verbs: regular and irregular verbs'),
    cap('L', 5, 0, 'Verbs: simple past tense and irregular forms'),
    cap('L', 6, 2, 'Verbs: present perfect and past participles'),
  ],
  pages: [
    pg(
      'Three forms of a verb',
      `Every verb has three main forms.\n\nBase form: the dictionary form (walk, sing).\nSimple past: for finished actions (walked, sang).\nPast participle: used with have, has, had (have walked, have sung) and in the passive (was taken).\n\nRegular verbs add -ed to make both the past and the past participle: walk, walked, walked. Irregular verbs do not follow this rule. Their forms must be learnt: sing, sang, sung. Without a helper verb, use the simple past: "She sang." With have, use the participle: "She has sung."`,
      { pic: 'sparkles' },
    ),
    pg(
      'Patterns in the irregular verbs',
      `Irregular verbs fall into groups, which helps you learn them.\n\nNo change: cut, cut, cut; put, put, put; hit, hit, hit; let, let, let.\nVowel change i-a-u: sing, sang, sung; drink, drank, drunk; begin, began, begun; swim, swam, swum; ring, rang, rung.\n-ought or -aught: buy, bought, bought; bring, brought, brought; think, thought, thought; catch, caught, caught; teach, taught, taught.\nParticiple ends in -n/-en: break, broke, broken; speak, spoke, spoken; take, took, taken; write, wrote, written; give, gave, given; eat, ate, eaten; see, saw, seen; fall, fell, fallen.\nEnds in -t: build, built, built; send, sent, sent; spend, spent, spent.\nGo, went, gone is quite different.`,
      { pic: 'books' },
    ),
    pg(
      'Typical mistakes',
      `Wrong: "I seen a snake." Right: "I saw a snake." (simple past) or "I have seen a snake." (participle with have)\nWrong: "He done his homework." Right: "He did his homework." / "He has done his homework."\nWrong: "She has went home." Right: "She has gone home." / "She went home."\nWrong: "We was late." Right: "We were late."\nWrong: "I brung my book." Right: "I brought my book."\n\nMaking a plural-style ending like "bringed" or "catched" for an irregular verb is called overgeneralising. It is a normal stage in learning, but it needs correcting.\n\nTip: say the sentence with "have": if "have went" sounds wrong, the participle is "gone".`,
      { pic: 'cross-mark' },
    ),
    pg(
      'Story time',
      `Last Saturday, Lindiwe woke early and ate her porridge. She took her bag, wrote a note and went to the library. She found a book that she had never seen. By noon she had read half of it. Her friend Sam had bought her an ice cream, and they sat under a tree. "I have never known a story so exciting," she said. "I think I have found my favourite author."\n\nCan you spot the irregular verbs? woke (wake), ate (eat), took (take), wrote (write), went (go), found (find), seen (see), read (read), bought (buy), sat (sit), known (know), said (say), found again.`,
      { pic: 'books' },
    ),
  ],
  asks: [
    k(1, 'What is the simple past of "sing"?', 'sang', ['sung', 'singed', 'sinks'], 'Sing is irregular: sing, sang, sung.'),
    k(1, 'What is the past participle of "write"?', 'written', ['wrotten', 'writed', 'writen'], 'Write, wrote, written.'),
    k(1, 'Which verb is regular?', 'walk', ['swim', 'eat', 'see'], 'Walk makes walked in both the past and the participle.'),
    k(1, 'What is the simple past of "buy"?', 'bought', ['buyed', 'boughten', 'buys'], 'Buy, bought, bought.'),
    k(2, 'Which sentence is correct?', 'I saw a snake near the river.', ['I seen a snake near the river.', 'I sawn a snake near the river.', 'I see a snake near the river yesterday.'], 'Saw is the simple past of see.'),
    k(2, 'Which sentence is correct?', 'She has gone home.', ['She has went home.', 'She has goed home.', 'She has go home.'], 'Gone is the participle used after has.'),
    k(2, 'Which verb does not change at all in the past tense?', 'put', ['take', 'buy', 'swim'], 'Put, put, put.'),
    k(2, 'What is the participle of "break"?', 'broken', ['broke', 'breaked', 'breaken'], 'Break, broke, broken.'),
    k(2, 'Which is the correct simple past of "bring"?', 'brought', ['brang', 'bringed', 'brung'], 'Bring, brought, brought.'),
    k(2, 'Which sentence is correct?', 'We were late for school.', ['We was late for school.', 'We be late for school.', 'We been late for school.'], 'Were goes with we.'),
    k(3, 'Which is correct? "He ___ his homework before supper."', 'did', ['done', 'doed', 'does'], 'Done needs a helper verb; the simple past is did.'),
    k(3, 'Which is correct? "They have ___ their lunch already."', 'eaten', ['ate', 'eated', 'eat'], 'Have needs the participle eaten.'),
    k(3, 'Which row shows the correct three forms?', 'drink, drank, drunk', ['drink, drunk, drank', 'drink, drinked, drinked', 'drink, drank, drank'], 'Drink follows the i-a-u pattern.'),
    k(3, 'Which verb follows the -ought pattern?', 'think', ['sing', 'break', 'eat'], 'Think, thought, thought.'),
    k(3, 'What is the mistake in "She has swam across the river"?', 'It should be "has swum"', ['It should be "has swimmed"', 'It should be "have swam"', 'There is no mistake'], 'Swim, swam, swum: swum goes with has.'),
    k(4, 'Which sentence uses the past participle correctly?', 'The window was broken by the storm.', ['The window was broke by the storm.', 'The window was breaked by the storm.', 'The window was break by the storm.'], 'The passive uses was + participle: broken.'),
    k(4, 'Which sentence is correct?', 'Thandi had written a note before she left.', ['Thandi had wrote a note before she left.', 'Thandi had writed a note before she left home.', 'Thandi has wrote a note before she left.'], 'Had needs the participle written.'),
    k(4, 'What do we call "bringed" or "catched" instead of "brought" and "caught"?', 'Overgeneralising a regular rule', ['A correct irregular form', 'A modal verb of the verb in question', 'A noun ending'], 'The learner has used the -ed rule on an irregular verb.'),
    k(4, 'Which verb has the SAME form in the base, past and participle?', 'cut', ['catch', 'speak', 'give'], 'Cut, cut, cut.'),
    k(4, 'Which verb must you change to correct this? "Last week we go to the farm and saw sheep."', 'go (should be went)', ['saw (should be seen)', 'farm', 'sheep'], 'The sentence is in the past, so go must be went.'),
    k(4, 'Which sentence has the correct form of "see"?', 'I have never seen a whale.', ['I have never saw a whale.', 'I have never sees a whale.', 'I have never seed a whale.'], 'Seen follows have.'),
    k(5, 'Which sentence has two irregular verbs used correctly?', 'She took the bus and gave the driver the money.', ['She taked the bus and gave the driver the money.', 'She took the bus and gived the driver the money.', 'She taken the bus and given the driver the money.'], 'Took and gave are the simple past forms.'),
    k(5, 'In "We had chosen the song before the choir sang", which verbs are irregular?', 'chosen and sang', ['had and the choir', 'song and choir', 'the and we'], 'Choose, chose, chosen and sing, sang, sung.'),
    k(5, 'Which sentence is in the passive and uses an irregular participle correctly?', 'The letter was written by Aisha.', ['The letter was wrote down by Aisha.', 'The letter wrote by Aisha.', 'The letter is write by Aisha.'], 'Was written is correct.'),
    k(5, 'A learner writes: "I ringed the bell and the dog barked." How should it be corrected?', 'I rang the bell and the dog barked.', ['I rung the bell and the dog barked.', 'I ringen the bell and the dog barked.', 'I ring the bell and the dog barked.'], 'Ring, rang, rung: rang is the simple past.'),
  ],
};

// ───────────────────────── future forms ─────────────────────────

const U2: Unit = {
  id: 'english-future-forms',
  title: B('Die toekoms uitdruk', 'Talking about the future'),
  blurb: B('Will, shall, going to en nog maniere om oor die toekoms te praat.', 'Will, shall, going to and other ways to talk about what has not happened yet.'),
  pic: 'crystal-ball',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Verbs: future tense'),
    cap('L', 5, 3, 'Verbs: simple future tense'),
    cap('L', 6, 0, 'Verbs: future perfect tense and ways of expressing the future'),
  ],
  pages: [
    pg(
      'Will and shall',
      `English has no single "future tense". We use several forms.\n\nWill + base verb: for predictions, promises and quick decisions. "It will rain tomorrow." "I will help you." "The phone is ringing: I will answer it."\n\nShall: used with I and we, mainly for offers, suggestions and formal promises. "Shall I open the window?" "Shall we go?" In everyday English, "will" is more common than "shall" for statements.\n\nNegative: will not (won't). "I won't be late."`,
      { pic: 'crystal-ball' },
    ),
    pg(
      'Going to',
      `Going to + base verb: for plans we have already made, and predictions based on what we can see now.\n\nPlan: "We are going to visit Gogo in the holidays."\nEvidence: "Look at those black clouds! It is going to rain."\n\nCompare: "I will carry that bag" (a decision made at this moment) and "I am going to carry the bags to the car" (already planned).\n\nWith a to-be verb in the present: I am going to, you are going to, he is going to.`,
      { pic: 'cloud-with-rain' },
    ),
    pg(
      'Other ways to talk about the future',
      `Present continuous for arranged plans: "I am meeting Thabo at three o'clock." (a fixed arrangement)\nPresent simple for timetables and schedules: "The bus leaves at six." "School starts on Tuesday."\nFuture continuous (will be + -ing): an action in progress at a future time. "This time tomorrow, I will be flying to Durban."\nFuture perfect (will have + participle): an action completed before a future time. "By Friday, I will have finished my project."\n\nTime words: tomorrow, next week, soon, by Friday, in two days, this time next year.`,
      { pic: 'calendar' },
    ),
    pg(
      'A week ahead',
      `Planning the week:\n\n"On Monday I am going to start my science project. I will need glue, scissors and a poster, so Mum will take me to the shop after school. On Wednesday the bus leaves at seven, because we are going on a school trip. By Friday I will have finished my project, and on Saturday I will be playing cricket with my cousins."\n\nWhich form is used for each plan, timetable and promise?`,
      { pic: 'spiral-calendar' },
    ),
  ],
  asks: [
    k(1, 'Which sentence is in the future?', 'It will rain tomorrow.', ['It rained yesterday. in the night', 'It is raining now.', 'It rains in winter.'], 'Will + base verb shows the future.'),
    k(1, 'Which word is used with "I" or "we" for an offer such as "___ I open the window?"', 'Shall', ['Did', 'Wasn\'t', 'Does'], 'Shall I...? is used for offers.'),
    k(1, 'What is the negative of "will"?', 'will not (won\'t)', ['do not (the negative of do)', 'was not', 'has not'], 'Will not is often shortened to won\'t.'),
    k(1, 'Which is a future time word?', 'tomorrow', ['yesterday', 'last week', 'ago'], 'Tomorrow has not happened yet.'),
    k(2, 'Which sentence shows a plan that was made earlier?', 'We are going to visit Gogo in the holidays.', ['We visited Gogo in the holidays.', 'We visit Gogo in the holidays. every single year', 'We have visited Gogo in the holidays.'], 'Going to expresses an intention.'),
    k(2, 'Which sentence is a prediction from evidence now?', 'Look at those black clouds! It is going to rain.', ['I think it rained last night.', 'It always rains here in March. at the coast in the summer', 'It was going to rain yesterday.'], 'The clouds are the evidence.'),
    k(2, 'Which sentence has a promise?', 'I will help you with your homework.', ['I helped you with your homework.', 'I am helping you with your homework now.', 'I help you every day.'], 'Will is used for promises.'),
    k(2, 'Which tense is used in "The bus leaves at six"?', 'The present simple, for a timetable', ['The past simple', 'The future perfect', 'The past continuous for something in the past'], 'We use the present simple for fixed schedules.'),
    k(2, 'Which sentence is a quick decision made now? "The phone is ringing."', 'I will answer it.', ['I am going to answer it every time.', 'I answered it yesterday.', 'I have answered it.'], 'Will is used for spontaneous decisions.'),
    k(2, 'What does "going to" go with?', 'The base verb: "going to swim"', ['The -ing form: "going to swimming"', 'The past form: "going to swam"', 'The noun only'], 'Going to + base verb.'),
    k(3, 'Which sentence uses the present continuous for an arrangement?', 'I am meeting Thabo at three o\'clock.', ['I meet Thabo every day.', 'I met Thabo at three.', 'I will have met Thabo at three. tomorrow'], 'It is a fixed arrangement.'),
    k(3, 'Which sentence uses the future continuous?', 'This time tomorrow, I will be flying to Durban.', ['Tomorrow I fly to Durban. at five in the afternoon', 'I flew to Durban yesterday.', 'I will have flown to Durban.'], 'Will be + -ing: in progress at a future time.'),
    k(3, 'Which sentence uses the future perfect?', 'By Friday, I will have finished my project.', ['I will finish my project on Friday. at school', 'I am finishing my project now.', 'I finished my project on Friday.'], 'Will have + participle: finished before a future time.'),
    k(3, 'Which choice completes: "Look out! That glass ___ fall!"', 'is going to', ['was going to', 'has been to', 'would have to'], 'Going to is for predictions based on evidence.'),
    k(3, 'Which is correct?', 'We shall be happy to help you.', ['We shalls be happy to help you.', 'We shall happy to help you.', 'We be shall happy to help you.'], 'Shall + be + adjective.'),
    k(4, 'Which pair has the right future forms? "Tomorrow, she ___ to the dentist. I think she ___ brave."', 'is going, will be', ['went, will not have been', 'goes, has been', 'has gone, were'], 'A plan with going to and a prediction with will.'),
    k(4, 'Which is the best sentence for an offer?', 'Shall I carry your bag?', ['I carried your bag.', 'I carry your bag yesterday.', 'I have carried your bag now.'], 'Shall I...? makes an offer.'),
    k(4, 'In "The film starts at seven", the present simple is used for...', 'a fixed timetable in the future', ['something that happened a long time ago', 'something happening right now', 'a past event'], 'Timetables use the present simple.'),
    k(4, 'Which sentence is NOT about the future?', 'The match is starting, listen to the commentary.', ['The match starts at three tomorrow. in the afternoon', 'The match will start soon.', 'The match is going to start at three.'], 'Is starting here describes now.'),
    k(4, 'Which sentence uses a time phrase correctly with the future perfect?', 'By next June, we will have lived here for ten years.', ['By next June, we lived here for ten years.', 'By next June, we are living here for ten years. in this house', 'By next June, we have been living here for ten.'], 'Will have + participle for completion before a future time.'),
    k(4, 'Which sentence is a promise?', 'I won\'t tell anyone your secret.', ['I did not tell anyone your secret.', 'I am not telling anyone your secret yet.', 'I do not tell anyone your secret.'], 'Won\'t expresses a promise or refusal.'),
    k(5, 'The sentence "I am going to bake a cake on Saturday" is different from "I will bake a cake on Saturday" because...', 'going to shows a plan; will can show a decision made now', ['going to is always in the past', 'will is only used for questions', 'going to is not about the future at all in modern English grammar'], 'Going to shows planned intention.'),
    k(5, 'Which sentence has the most sensible future form? "Look at that car! It ___ crash!"', 'is going to', ['will have', 'was to', 'has gone to'], 'We can see the car coming: evidence now.'),
    k(5, 'Which sentence has an error? "By December we will finished our project."', 'It needs "will have finished"', ['It needs "will finishing" with an s on the end', 'It is already correct', 'It needs "was finished"'], 'Future perfect is will have + participle.'),
    k(5, 'Which of these sentences refers to something that will be in progress, not finished, at 8 pm tomorrow?', 'At 8 pm tomorrow, I will be watching the match.', ['At 8 pm tomorrow, I will have watched the match.', 'At 8 pm tomorrow, I watched the match.', 'At 8 pm tomorrow, I have watched the match.'], 'Future continuous shows it is going on at that time.'),
  ],
};

// ───────────────────────── negatives and questions ─────────────────────────

const U3: Unit = {
  id: 'english-negatives-questions',
  title: B('Ontkennings en vrae', 'Negatives and questions'),
  blurb: B('Do, does, did en not: hoe jy ontkennings en vrae reg maak.', 'Do, does, did and not: how to make negative sentences and all kinds of questions.'),
  pic: 'red-question-mark',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 1, 'Sentences: statements and questions'),
    cap('L', 5, 4, 'Negative form and question form'),
    cap('L', 6, 3, 'Sentences: statements, questions and commands'),
  ],
  pages: [
    pg(
      'Making a negative',
      `To make a sentence negative, we add not (or a negative word).\n\nWith be: add not. "She is not tired." "They were not at home."\nWith modals and helpers: add not. "I cannot swim." "We have not finished."\nWith other verbs: use do/does/did + not + base verb. "I do not like fish." "He does not play chess." "They did not come."\n\nNote: after does and did, the main verb is in the base form: "He does not play" (not "plays"), "She did not go" (not "went").\n\nNegative words: never, nobody, nothing, nowhere, none, no. Use only ONE negative: "I don't have any money" or "I have no money" (not "I don't have no money").`,
      { pic: 'no-entry' },
    ),
    pg(
      'Asking questions',
      `Yes/no questions invert the helper and the subject: "She is ready" becomes "Is she ready?" "You can swim" becomes "Can you swim?" With other verbs use do/does/did: "Do you like fish?" "Does he play chess?" "Did they come?"\n\nQuestion words (wh-questions): who (person), what (thing), where (place), when (time), why (reason), how (manner), which (choice), whose (owner). "Where do you live?" "Why did she leave?"\n\nSubject questions ask about the subject and need no do: "Who broke the window?" (not "Who did break...?").\n\nEnd with a question mark.`,
      { pic: 'red-question-mark' },
    ),
    pg(
      'Question tags and polite questions',
      `A question tag is a short question at the end of a statement, asking for agreement. A positive statement takes a negative tag, and a negative statement takes a positive tag.\n"It is cold, isn't it?" "You can swim, can't you?" "She doesn't live here, does she?"\n\nPolite (indirect) questions sound softer. They keep normal statement word order after the question words:\n"Where is the station?" becomes "Could you tell me where the station is?"\n"What time does it start?" becomes "Do you know what time it starts?"\n\nTo be polite, use please, could and would: "Could you please open the window?"`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Mix and mend',
      `Fix these:\n"I no like soup." becomes "I do not like soup."\n"She don't play netball." becomes "She doesn't play netball."\n"He didn't went." becomes "He didn't go."\n"Where you live?" becomes "Where do you live?"\n"Do she know?" becomes "Does she know?"\n"I haven't seen nobody." becomes "I haven't seen anybody."\n\nAnswering questions: "Yes, I do." "No, she doesn't." "Yes, they did." The short answer repeats the helper.`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'Which sentence is negative?', 'She is not tired.', ['She is very tired.', 'Is she tired?', 'She was tired.'], 'It has the word not.'),
    k(1, 'Which sentence is a question?', 'Where do you live?', ['I live in Pretoria.', 'Live in Pretoria.', 'You live in Pretoria.'], 'It begins with a question word and ends with a question mark.'),
    k(1, 'Which is the question word for a person?', 'Who', ['Where', 'When', 'Why'], 'Who asks about people.'),
    k(1, 'Which is a negative word?', 'nobody', ['somebody', 'everybody', 'anybody'], 'Nobody means not anybody.'),
    k(2, 'Which is the correct negative of "He plays chess"?', 'He does not play chess.', ['He does not plays chess.', 'He not plays chess.', 'He do not play chess.'], 'After does, the verb is in the base form.'),
    k(2, 'Which is the correct negative of "They came"?', 'They did not come.', ['They did not came.', 'They not came.', 'They does not come.'], 'Did + not + base verb.'),
    k(2, 'Which is the correct question from "You like fish"?', 'Do you like fish?', ['Like you fish?', 'Does you like fish?', 'You do like fish?'], 'Do goes at the start for yes/no questions with other verbs.'),
    k(2, 'Which is the correct question from "She is ready"?', 'Is she ready?', ['Does she ready?', 'She is ready?', 'Ready is she?'], 'Be is moved to the front.'),
    k(2, 'Which word asks about a reason?', 'Why', ['Which', 'Whose', 'How'], 'Why asks for the reason.'),
    k(2, 'Which short answer is correct to "Does he play chess?"', 'Yes, he does.', ['Yes, he do.', 'Yes, he plays.', 'Yes, he is.'], 'The short answer repeats the helper does.'),
    k(3, 'Which sentence has a double negative?', 'I haven\'t seen nobody.', ['I haven\'t seen anybody.', 'I have seen nobody.', 'I have not seen anyone.'], 'Haven\'t and nobody are both negative.'),
    k(3, 'Which is the correct subject question?', 'Who broke the window?', ['Who did break the window?', 'Who does broke the window?', 'Who the window broke?'], 'When who is the subject, no do is needed.'),
    k(3, 'Which tag completes "It is cold, ___?"', 'isn\'t it', ['is it', 'doesn\'t it', 'won\'t it'], 'A positive statement takes a negative tag.'),
    k(3, 'Which tag completes "She doesn\'t live here, ___?"', 'does she', ['doesn\'t she', 'is she', 'did she'], 'A negative statement takes a positive tag.'),
    k(3, 'Which is a correct negative? "I ___ like soup."', 'do not', ['does not', 'am not', 'did not to'], 'I takes do not.'),
    k(4, 'Which is the most polite way to ask?', 'Could you tell me where the station is?', ['Where is the station?', 'Where the station is, please tell me now?', 'Tell me the station now!'], 'Polite questions use could and normal word order.'),
    k(4, 'Which is correct?', 'Do you know what time it starts?', ['Do you know what time does it start?', 'Do you know what time starts it?', 'Do you know what does time it start?'], 'In an indirect question the word order is the same as a statement.'),
    k(4, 'Which sentence is correct?', 'He did not go to school yesterday.', ['He did not went to school yesterday.', 'He not did go to school yesterday.', 'He did not goes to school yesterday.'], 'Did + not + base verb.'),
    k(4, 'Which question asks about a choice between things?', 'Which bag is yours?', ['Whose bag is yours?', 'Who bag is yours?', 'What bag is yours is?'], 'Which asks for a choice.'),
    k(4, 'What is wrong with "She don\'t play netball"?', 'She needs doesn\'t', ['She needs does not played', 'Play needs an s', 'There is nothing wrong'], 'Third person singular takes does not.'),
    k(4, 'Which sentence is a polite request?', 'Would you please close the door?', ['Close the door. Now, and do it quickly', 'You close the door.', 'The door closes you.'], 'Would you please is polite.'),
    k(5, 'Which sentence is correct and has only ONE negative?', 'I have no money in my bag.', ['I don\'t have no money in my bag.', 'I haven\'t no money in my bag.', 'I don\'t have nothing in my bag.'], 'Two negatives cancel each other in standard English.'),
    k(5, 'Complete the tag: "You can swim, ___?"', 'can\'t you', ['can you', 'don\'t you', 'won\'t you'], 'A positive statement takes a negative tag with the same helper.'),
    k(5, 'Which of these asks about the owner of something?', 'Whose pencil is this?', ['Who pencil is this?', 'Which pencil owner is this?', 'What pencil is this is?'], 'Whose asks about possession.'),
    k(5, 'Which sentence shows the wrong word order for an indirect question?', 'Could you tell me where is the station?', ['Could you tell me where the station is?', 'Do you know where the station is?', 'Can you say where the station is?'], 'In an indirect question the verb comes after the subject.'),
  ],
};

// ───────────────────────── adjectives in position ─────────────────────────

const ORDER = `
<rect x="10" y="100" width="48" height="60" rx="8" fill="#ffe3a3" ${S}/>
<rect x="64" y="100" width="48" height="60" rx="8" fill="#ffc48a" ${S}/>
<rect x="118" y="100" width="48" height="60" rx="8" fill="#d5ecc2" ${S}/>
<rect x="172" y="100" width="48" height="60" rx="8" fill="#cfe8f7" ${S}/>
<rect x="226" y="100" width="48" height="60" rx="8" fill="#f6c6d4" ${S}/>
<rect x="280" y="100" width="48" height="60" rx="8" fill="#e3d6f7" ${S}/>
<rect x="334" y="100" width="56" height="60" rx="8" fill="#fff" ${S}/>
<path d="M30 80 h340" fill="none" ${S}/>
`;

const U4: Unit = {
  id: 'english-adjectives-position',
  title: B('Byvoeglike naamwoorde: posisie en volgorde', 'Adjectives: position, order and number'),
  blurb: B('Voor die selfstandige naamwoord of ná die werkwoord, en watter een kom eerste?', 'Before the noun or after the verb, and which one comes first?'),
  pic: 'label',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Adjectives: describing nouns'),
    cap('L', 5, 1, 'Adjectives: attributive and numerical adjectives'),
    cap('L', 6, 2, 'Adjectives: attributive and predicative'),
    cap('L', 6, 3, 'Adjectives: predicative'),
  ],
  pages: [
    pg(
      'Before the noun or after the verb',
      `Adjectives have two positions.\n\nAttributive: before the noun. "a red car", "the brave girl", "two heavy bags".\nPredicative: after a linking verb (be, seem, look, feel, become) and describing the subject. "The car is red." "The girl seems brave." "The bags feel heavy."\n\nSome adjectives are used in only one position: "an utter fool" (before only) and "she is asleep" (after only; we do not say "an asleep child").\n\nA predicative adjective describes the subject through the verb, so no noun follows it.`,
      { pic: 'automobile' },
    ),
    pg(
      'Which comes first?',
      `When there are several adjectives before a noun, English likes this order:\n\nOpinion, size, age, shape, colour, origin, material, then the noun.\n"a lovely big old round brown wooden table"\n"a small red plastic bucket"\n"two beautiful old Zulu baskets"\n\nTap the strip for the order. Most people use only two or three adjectives at a time. If you break the order, it sounds odd: "a wooden brown old table".`,
      {
        diagram: dg(ORDER, [
          ['op', 34, 130, '1 Opinion', 'What you think: lovely, ugly, delicious, boring.'],
          ['sz', 88, 130, '2 Size', 'big, small, tiny, tall.'],
          ['age', 142, 130, '3 Age', 'old, new, young, ancient.'],
          ['sh', 196, 130, '4 Shape', 'round, square, flat, long.'],
          ['col', 250, 130, '5 Colour', 'red, brown, golden, blue.'],
          ['or', 304, 130, '6 Origin', 'Zulu, Italian, South African, Chinese.'],
          ['ma', 362, 130, '7 Material, then the noun', 'wooden, plastic, cotton, silver: the thing is made of this. Then comes the noun.'],
        ]),
      },
    ),
    pg(
      'Number adjectives and more',
      `Numeral (number) adjectives tell how many or which place in a series.\nCardinal numbers: one, two, ten: "three goals".\nOrdinal numbers: first, second, third: "the third goal".\nIndefinite quantity: some, many, few, several, no, enough, all: "several learners".\n\nOther kinds:\nDemonstrative: this, that, these, those: "that bag".\nPossessive: my, your, his, her, our, their: "our school".\nInterrogative: which, what, whose: "Which bag?"\n\nCompound adjectives use a hyphen: a ten-year-old girl (but "the girl is ten years old"), a well-known singer, a two-litre bottle.`,
      { pic: 'input-numbers' },
    ),
    pg(
      'Adjective + preposition',
      `Many adjectives are followed by a particular preposition.\n\nafraid of, proud of, fond of, jealous of\ngood at, bad at, clever at\ninterested in, keen on\nbored with, pleased with, angry with someone, angry about something\nsimilar to, different from, famous for, ready for\n\n"She is good at maths and proud of her marks."\n"He is afraid of snakes."\n"The town is famous for its diamonds."\n\nLearn them together as a phrase.`,
      { pic: 'link' },
    ),
  ],
  asks: [
    k(1, 'In "a red car", where is the adjective?', 'Before the noun', ['After the verb', 'At the end of the sentence', 'It has no adjective'], 'Red comes before the noun car.'),
    k(1, 'Which is an ordinal number?', 'third', ['three', 'thirty', 'triple'], 'Ordinal numbers show position: first, second, third.'),
    k(1, 'In "The bags feel heavy", the adjective heavy is...', 'predicative', ['attributive', 'a noun', 'a verb'], 'It follows a linking verb and describes the subject.'),
    k(1, 'Which of these is a possessive adjective?', 'our', ['us', 'we', 'ours'], '"Our school" has the possessive adjective our.'),
    k(2, 'Which sentence has an attributive adjective?', 'The brave girl won the race.', ['The girl is brave.', 'The girl is very brave and strong.', 'The girl feels brave.'], 'Brave is before the noun.'),
    k(2, 'Which sentence has a predicative adjective?', 'The soup smells delicious.', ['We ate delicious soup. at school', 'It was a delicious soup.', 'Delicious soup is great.'], 'Delicious follows the linking verb smells.'),
    k(2, 'Which is the correct order?', 'a lovely old wooden table', ['a wooden old lovely table', 'an old wooden lovely table', 'a wooden lovely old table'], 'Opinion, age, material, noun.'),
    k(2, 'Which is the correct order?', 'a small red plastic bucket', ['a plastic red small bucket', 'a red small plastic bucket', 'a plastic small red bucket'], 'Size, colour, material, noun.'),
    k(2, 'Which adjective is a demonstrative adjective?', 'those', ['their', 'some', 'which'], 'Those points to particular things.'),
    k(2, 'Which is correct?', 'She is good at maths.', ['She is good in maths.', 'She is good with maths.', 'She is good about maths.'], 'Good at is the usual pair.'),
    k(3, 'Which sentence uses a compound adjective correctly?', 'She is a ten-year-old girl.', ['She is a ten years old girl.', 'She is a ten-years-old girl.', 'She is a ten year old girl.'], 'Before a noun, the compound uses hyphens and a singular year.'),
    k(3, 'Which is the correct adjective + preposition?', 'afraid of', ['afraid from', 'afraid at', 'afraid by'], 'We say afraid of.'),
    k(3, 'Which sentence has an ordinal adjective?', 'The third goal won the match.', ['Three goals won the match. today', 'A goal won the match.', 'Several goals won the match.'], 'Third is an ordinal.'),
    k(3, 'Which adjective cannot be used before a noun?', 'asleep', ['sleepy', 'sleeping', 'tired'], 'We say "the child is asleep", not "an asleep child".'),
    k(3, 'Which phrase has a quantity adjective?', 'several learners', ['the learners', 'those learners here', 'my learners'], 'Several tells how many.'),
    k(4, 'Which is the correct order for: beautiful, Zulu, old, two baskets?', 'two beautiful old Zulu baskets', ['two Zulu old beautiful baskets', 'beautiful two old Zulu baskets', 'two old beautiful Zulu baskets'], 'Number, opinion, age, origin, noun.'),
    k(4, 'Which sentence is correct?', 'The town is famous for its diamonds.', ['The town is famous of its diamonds.', 'The town is famous at its diamonds.', 'The town is famous with its diamonds.'], 'Famous for.'),
    k(4, 'Which sentence has BOTH an attributive and a predicative adjective?', 'The old dog looks tired.', ['The dog looks at the sheep.', 'The old dog.', 'Dogs run.'], 'Old is before the noun; tired follows looks.'),
    k(4, 'Which is the best way to write: "a boy who is eleven years old"?', 'an eleven-year-old boy', ['an eleven-years-old boy', 'a eleven year old boy', 'an eleven years old boy'], 'The compound adjective uses hyphens.'),
    k(4, 'Which sentence uses an interrogative adjective?', 'Which book do you want?', ['This book is mine.', 'Her book is blue.', 'Some books are old. and dusty'], 'Which asks about the noun.'),
    k(4, 'Which pair is correct? "He is angry ___ his brother because of a lie."', 'with', ['from', 'of', 'by'], 'Angry with a person (angry about a thing).'),
    k(5, 'In "The room seems cold and empty", which words are predicative adjectives?', 'cold and empty', ['The old room here', 'seems', 'the'], 'Both follow the linking verb seems.'),
    k(5, 'Which is the best correction? "She bought a wool green big jersey."', 'She bought a big green wool jersey.', ['She bought a green big wool jersey.', 'She bought a wool big green jersey.', 'She bought a big wool green jersey.'], 'Size, colour, material, noun.'),
    k(5, 'Which sentence has an adjective that stays predicative only?', 'The baby is awake.', ['The awake baby cried.', 'An awake baby smiled.', 'My awake baby.'], 'Awake is normally used after the verb.'),
    k(5, 'A learner writes "I am interested at music." How should it be corrected?', 'I am interested in music.', ['I am interested of music.', 'I am interested on music.', 'I am interested with music.'], 'We say interested in.'),
  ],
};

// ───────────────────────── prepositions in depth ─────────────────────────

const U5: Unit = {
  id: 'english-prepositions-deep',
  title: B('Voorsetsels: in diepte', 'Prepositions in depth'),
  blurb: B('Tyd, plek, beweging, saamgestelde voorsetsels en woorde wat saamgaan.', 'Time, place, movement, compound prepositions and the words that go together.'),
  pic: 'round-pushpin',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 3, 'Prepositions and conjunctions'),
    cap('L', 5, 1, 'Prepositions: time, place and movement'),
    cap('L', 6, 1, 'Prepositions: types and prepositional phrases'),
  ],
  pages: [
    pg(
      'At, on and in',
      `A preposition shows the relationship between a noun or pronoun and another word, such as time, place or direction.\n\nTime: at (clock times and points): at 7 o'clock, at night. on (days and dates): on Monday, on 12 June. in (months, years, seasons, parts of the day): in March, in 2026, in winter, in the morning.\n\nPlace: at (a point): at the gate. on (a surface): on the table. in (inside): in the box.\n\nOther time prepositions: for (how long): for two hours. since (from a point): since Monday. during (throughout): during the lesson. until or by: until Friday (up to) and by Friday (not later than).`,
      { pic: 'alarm-clock' },
    ),
    pg(
      'Place and movement',
      `Place: under, over, above, below, beside, between (two), among (many), opposite, behind, in front of, next to, near.\nMovement: to, from, into, out of, through, across, along, towards, past, up, down, around.\n\nCompare: "The cat is in the box" (place) and "The cat jumped into the box" (movement). "She is at the shop" (place) and "She is walking to the shop" (movement).\n\nMathematics also uses prepositions: ten divided by two, three multiplied by four, the difference between nine and five, a quarter of eight.`,
      { pic: 'world-map' },
    ),
    pg(
      'Simple, compound and complex',
      `Simple prepositions are one short word: in, on, at, by, for, with, from.\nCompound prepositions are made from two words joined into one: into, onto, upon, within, without, throughout.\nComplex (phrasal) prepositions are groups of words that work as one: in front of, because of, according to, by means of, in spite of, instead of, on top of, in addition to, with regard to.\n\n"In spite of the rain, we played." "According to the map, the river is near." "She walked instead of taking a taxi."\n\nA prepositional phrase is the preposition plus its noun or pronoun: in the garden, on top of the cupboard.`,
      { pic: 'round-pushpin' },
    ),
    pg(
      'Words that go together',
      `Some words need a particular preposition.\n\nVerbs: listen to, wait for, depend on, belong to, look at, apologise for, believe in, laugh at.\nNouns: a reason for, respect for, a solution to, an answer to, a picture of, a key to.\nAdjectives: good at, interested in, afraid of, proud of, different from.\n\n"We waited for the bus." "She apologised for being late." "This is the answer to question five."\n\nNote: We say "different from" (or "different to"), but not "different than" in careful writing.`,
      { pic: 'link' },
    ),
  ],
  asks: [
    k(1, 'Which preposition goes with days: "___ Monday"?', 'on', ['at', 'in', 'to'], 'We use on with days and dates.'),
    k(1, 'Which preposition goes with months: "___ March"?', 'in', ['on', 'at', 'by'], 'We use in with months and years.'),
    k(1, 'Which preposition goes with clock times: "___ 7 o\'clock"?', 'at', ['on', 'in', 'for'], 'At is used for exact times.'),
    k(1, 'Which of these is a preposition of place?', 'beside', ['slowly', 'happy', 'quickly'], 'Beside tells where something is.'),
    k(2, 'Which sentence shows movement?', 'The cat jumped into the box.', ['The cat is in the box.', 'The cat is beside the box.', 'The cat sleeps near the box.'], 'Into shows movement.'),
    k(2, 'Which word is correct? "She has lived here ___ 2020."', 'since', ['for', 'during', 'by'], 'Since is used with a starting point.'),
    k(2, 'Which word is correct? "We waited ___ two hours."', 'for', ['since', 'at', 'on'], 'For is used with a length of time.'),
    k(2, 'Which word is correct? "The ball is ___ the two boys."', 'between', ['amongst', 'upon', 'within'], 'Between is used for two.'),
    k(2, 'Which is a complex preposition?', 'in front of', ['on the table', 'at the gate', 'through it'], 'It is a group of words acting as one preposition.'),
    k(2, 'Which is a prepositional phrase?', 'on the table', ['quickly ran home', 'very tall', 'she laughed'], 'It has a preposition and its noun.'),
    k(3, 'Which is correct? "She is good ___ netball."', 'at', ['in', 'on', 'from'], 'Good at.'),
    k(3, 'Which is correct? "He apologised ___ being late."', 'for', ['about', 'to', 'at'], 'Apologise for.'),
    k(3, 'Which word is correct? "The treasure was hidden ___ the many stones."', 'among', ['between', 'beside', 'upon'], 'Among is for more than two or for a group.'),
    k(3, 'Which is a compound preposition?', 'into', ['in front of', 'according to', 'because of'], 'Into is made of in and to.'),
    k(3, 'Which sentence has the right preposition? "I will finish by Friday."', 'by Friday means not later than Friday', ['by Friday means during all Fridays in a year', 'by Friday means since Friday', 'by Friday means after Friday'], 'By shows a deadline.'),
    k(4, 'Which is correct?', 'In spite of the rain, we played.', ['In spite the rain, we played.', 'In spite on the rain, we played.', 'In despite of the rain, we played.'], 'In spite of is the complex preposition.'),
    k(4, 'Which is correct? "The answer ___ question five is B."', 'to', ['for', 'of', 'at'], 'An answer to.'),
    k(4, 'Which sentence is correct?', 'It depends on the weather.', ['It depends of the weather.', 'It depends at the weather.', 'It depends from the weather.'], 'Depend on.'),
    k(4, 'In maths, which preposition is correct? "Ten ___ two is five."', 'divided by', ['divided on', 'divided to', 'divided at'], 'Divided by.'),
    k(4, 'Which sentence shows a place, not movement?', 'She is at the shop.', ['She is walking to the shop.', 'She ran towards the shop.', 'She went into the shop.'], 'At shows position.'),
    k(5, 'Which sentence uses the preposition "during" correctly?', 'She fell asleep during the film.', ['She fell asleep during three hours.', 'She fell asleep during Monday only.', 'She fell asleep during she was reading.'], 'During is followed by a noun for an event.'),
    k(5, 'Which sentence is the most careful, standard English?', 'This phone is different from mine.', ['This phone is different than mine.', 'This phone is different at mine.', 'This phone is different by mine.'], 'Different from is the standard.'),
    k(5, 'What is the preposition in: "According to the map, the river is near"?', 'According to (a complex preposition)', ['the map is the preposition here, not a phrase', 'river', 'is near'], 'It is a group of words working as one preposition.'),
    k(5, 'Which sentence has the wrong preposition?', 'We are waiting at the bus for two hours.', ['We are waiting for the bus. to come at six', 'We waited at the bus stop.', 'We are waiting for two hours.'], 'We wait FOR a bus, and AT the stop.'),
  ],
};

export const UNITS_ENGLISH34: Unit[] = [U1, U2, U3, U4, U5];
