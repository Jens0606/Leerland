// Deep course "english", coverage units: nouns made from other words (and gender, size), formal and informal
// language, more idioms and proverbs, precise verbs and adjectives, words for feelings and character.
// The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, k, pg } from './english-helpers';

// ───────────────────────── nouns made from other words ─────────────────────────

const U1: Unit = {
  id: 'english-nouns-derived',
  title: B('Selfstandige naamwoorde uit ander woorde', 'Nouns made from other words'),
  blurb: B('Van "kind" na "vriendelikheid": suffikse wat naamwoorde maak, plus manlik, vroulik en kleintjies.', 'From "kind" to "kindness": suffixes that make nouns, plus male and female forms and little versions.'),
  pic: 'building-construction',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 1, 'Nouns: derived from other parts of speech'),
    cap('L', 5, 2, 'Nouns: gender, diminutives and noun formation'),
    cap('L', 6, 1, 'Nouns: abstract nouns and word building'),
  ],
  pages: [
    pg(
      'Nouns from verbs',
      `Many nouns are made by adding a suffix to a verb.\n\n-ment: move, movement; enjoy, enjoyment; agree, agreement.\n-tion / -sion: collect, collection; decide, decision; invent, invention.\n-er / -or: teach, teacher; act, actor; build, builder.\n-ance / -ence: appear, appearance; depend, dependence; differ, difference.\n-al: arrive, arrival; refuse, refusal.\n\nA noun made this way often names an action or a person: "The arrival of the bus was late." "The collection is on display."\n\nSpelling often changes: decide, decision (the d changes to s); explain, explanation.`,
      { pic: 'building-construction' },
    ),
    pg(
      'Nouns from adjectives and nouns',
      `From adjectives (abstract nouns):\n-ness: kind, kindness; happy, happiness; dark, darkness.\n-ity: able, ability; real, reality; active, activity.\n-th: long, length; strong, strength; wide, width; deep, depth.\n-dom: free, freedom; wise, wisdom.\n\nFrom nouns:\n-hood: child, childhood; neighbour, neighbourhood.\n-ship: friend, friendship; member, membership; champion, championship.\n\nAbstract nouns name ideas and feelings, such as freedom, kindness, courage and honesty. They are hard to picture, but we can often build them from words we know.`,
      { pic: 'heart-with-ribbon' },
    ),
    pg(
      'Male, female and little ones',
      `Gender nouns: some English nouns have male and female forms: lion, lioness; prince, princess; host, hostess; bull, cow; stallion, mare; rooster, hen. Today many job words are used for everyone: actor, teacher, doctor, chairperson, flight attendant, police officer. Using one word for all is respectful and accurate.\n\nDiminutives (smaller or younger versions): -let (booklet, piglet), -ling (duckling, gosling), -ette (kitchenette, cigarette), -y or -ie (doggy, hanky, birdie); or a word: lamb, calf, cub, puppy.\n\nAugmentatives (bigger versions) are rarer in English: we usually just add "giant", "huge" or "big" (a giant tree).`,
      { pic: 'baby-chick' },
    ),
  ],
  asks: [
    k(1, 'What is the noun made from "move" with the suffix -ment?', 'movement', ['moveness', 'movation', 'movetion'], 'Move + ment = movement.'),
    k(1, 'What is the noun from the adjective "kind"?', 'kindness', ['kindment', 'kindity', 'kindly'], 'Kind + ness = kindness.'),
    k(1, 'What is the female form of "lion"?', 'lioness', ['lionette', 'lionling', 'lionlet'], 'Lioness is the female lion.'),
    k(1, 'What is the noun from the verb "teach"?', 'teacher', ['teachness', 'teachment', 'teachth'], 'Teach + er = teacher.'),
    k(2, 'What is the noun from the verb "decide"?', 'decision', ['decideness', 'decidement', 'decidal'], 'Decide changes to decision.'),
    k(2, 'What is the noun from the adjective "long"?', 'length', ['longness', 'longment', 'longity'], 'Long changes to length.'),
    k(2, 'What is the noun from "free"?', 'freedom', ['freeness', 'freehood', 'freeship'], 'Free + dom = freedom.'),
    k(2, 'What is the noun from "friend" meaning the state of being friends?', 'friendship', ['friendness', 'friendhood', 'friendment'], 'Friend + ship = friendship.'),
    k(2, 'What do we call a young duck?', 'duckling', ['ducklet', 'duckette', 'duckhood'], 'The suffix -ling makes duckling.'),
    k(2, 'What is a "booklet"?', 'a small book', ['a very large book', 'a person who reads', 'a book that is old'], '-let means small.'),
    k(3, 'What is the noun made from "arrive"?', 'arrival', ['arrivement', 'arriveness', 'arrivation'], 'Arrive + al = arrival.'),
    k(3, 'What is the noun from "strong"?', 'strength', ['strongness', 'strongity', 'strongment'], 'Strong changes to strength.'),
    k(3, 'Which word is an abstract noun?', 'honesty', ['bicycle', 'river', 'basket'], 'Honesty is an idea, not a thing you can touch.'),
    k(3, 'Which is the male form for "hen"?', 'rooster', ['henman', 'cockette', 'henling'], 'A rooster (or cock) is the male chicken.'),
    k(3, 'Which job word is used for any gender?', 'actor', ['actress', 'waitress', 'hostess'], 'Actor is now widely used for everyone.'),
    k(4, 'What is the noun from "depend"?', 'dependence', ['dependness', 'dependment', 'dependion'], 'Depend + ence = dependence.'),
    k(4, 'Which suffix makes a noun meaning "the state of being a child"?', '-hood', ['-ment', '-ness', '-ling'], 'Childhood.'),
    k(4, 'In "Her honesty impressed the judge", honesty is...', 'an abstract noun formed from an adjective', ['a verb', 'a concrete noun naming something you can touch', 'a pronoun'], 'Honest + y = honesty.'),
    k(4, 'Which pair is correct?', 'bull, cow', ['stallion, hen', 'rooster, cow', 'lion, mare'], 'Bull is male and cow is female.'),
    k(4, 'A "kitchenette" is...', 'a small kitchen', ['a kitchen for a king', 'a very large kitchen', 'a kitchen that is old'], '-ette means small.'),
    k(4, 'Which word is NOT a noun made from a verb?', 'kindness', ['movement', 'collection', 'arrival'], 'Kindness is made from the adjective kind.'),
    k(5, 'Which sentence uses a noun made from the verb "explain"?', 'Her explanation helped the whole class.', ['She explained quickly.', 'She is a very kind explainer. to everyone in class', 'The explain was too fast.'], 'Explanation is the noun.'),
    k(5, 'Which job word is the better choice in a school notice?', 'chairperson', ['chairman', 'chairman-lady', 'chair-lady'], 'Chairperson suits any person.'),
    k(5, 'What word means "the area and community around your home"?', 'Two: enjoy + ment', ['Three: en + joy + ment', 'One part only', 'Four parts'], 'Enjoy is the base and -ment is the suffix.'),
    k(5, 'Which word means "the study or state of being a neighbour community"?', 'neighbourhood', ['neighbourness', 'neighbourment', 'neighbourling'], 'Neighbour + hood = neighbourhood.'),
  ],
};

// ───────────────────────── formal and informal language ─────────────────────────

const U2: Unit = {
  id: 'english-register',
  title: B('Formele en informele taal', 'Formal and informal language, and South African English'),
  blurb: B('Praat jy met ŉ vriend of ŉ burgemeester? Kies jou woorde. Plus: ons eie Suid-Afrikaanse Engels.', 'Are you talking to a friend or the mayor? Choose your words. Plus: our own South African English.'),
  pic: 'speech-balloon',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 3, 'Conversation: formal and informal language and polite requests'),
    cap('R', 5, 0, 'Language awareness: register and tone'),
    cap('R', 6, 0, 'Critical language awareness: register, dialect and audience'),
  ],
  pages: [
    pg(
      'One idea, different words',
      `Register means the style of language we choose for a situation, a reader and a purpose.\n\nInformal register: used with friends and family, in texts to friends, casual notes. It may use contractions (can't), slang (cool, lit), short sentences and chatty words: "Hey, wanna come over?"\n\nFormal register: used for official letters, speeches, reports and when speaking to unfamiliar people or older people in authority. It uses full words (cannot), polite language and complete sentences: "I would like to invite you to my birthday party."\n\nSame idea, different register: "kids" and "children"; "buy" and "purchase"; "get" and "receive"; "about" and "approximately"; "start" and "commence". Neither is wrong. They suit different places.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Tone and politeness',
      `Tone is the attitude we hear in the words. Politeness softens requests:\n\nBlunt: "Give me a pencil."\nPolite: "May I borrow a pencil, please?"\nVery formal: "Would you mind lending me a pencil?"\n\nUse "please" and "thank you", and words such as could, would, may and might. Addressing a stranger or an adult: "Excuse me, Sir/Madam", "Mr Naidoo", "Ma'am".\n\nIn dialogue between friends, short and casual is fine. Between strangers, be more polite. When you write a dialogue, let the words show the relationship.`,
      { pic: 'handshake' },
    ),
    pg(
      'South African English',
      `English in South Africa has its own words, borrowed from our languages, and its own meanings. This is a dialect (a variety of a language used by a community).\n\nbraai: an outdoor barbecue (from Afrikaans)\nbakkie: a small pick-up truck\nrobot: a traffic light\ntakkies: sports shoes or sneakers\nlekker: nice, good, tasty (from Afrikaans)\nshame: used to show sympathy or affection ("Shame, he is so small!")\nnow-now: soon; just now: a little while ago or very soon\neish: an exclamation of surprise or dismay\nspaza: a small informal shop\n\nThese words are part of everyday speech and informal writing. In very formal writing, you would usually say "traffic light" rather than "robot" for an international reader.`,
      { pic: 'speech-balloon' },
    ),
  ],
  asks: [
    k(1, 'Which sentence is more formal?', 'I would like to invite you to my birthday party.', ['Hey, wanna come to my party? It will be so great.', 'Come to my party, ok?', 'My party is lit, come!'], 'It uses full words and polite phrasing.'),
    k(1, 'What is "register"?', 'The style of language for a situation and audience', ['A list of names in a class and their marks for the year', 'A word that rhymes', 'The speed of speaking'], 'Register depends on audience and purpose.'),
    k(1, 'What is a "robot" in South African English?', 'A traffic light', ['A machine that moves', 'A kind of toy', 'A television programme'], 'It is a local meaning.'),
    k(1, 'What is a "bakkie"?', 'A small pick-up truck', ['A kind of bread baked in a clay oven', 'A bag for lunch', 'A farm gate'], 'It comes from Afrikaans.'),
    k(2, 'Which request is the most polite?', 'Would you mind lending me a pencil, please?', ['Give me a pencil. Right now, and be quick about it.', 'Pencil!', 'I want a pencil now.'], 'Would you mind and please add politeness.'),
    k(2, 'Which word is more formal than "buy"?', 'purchase', ['get hold of', 'grab', 'nab'], 'Purchase is the formal word.'),
    k(2, 'Which word is more formal than "kids"?', 'children', ['guys', 'little ones', 'youngsters'], 'Children is the standard formal word.'),
    k(2, 'What does "takkies" mean in South African English?', 'sports shoes', ['small tables', 'tall socks', 'hot snacks'], 'A common South African word.'),
    k(2, 'Which of these is a word for a small informal shop?', 'spaza', ['bakkie', 'braai', 'lekker'], 'A spaza shop is a small neighbourhood shop.'),
    k(2, 'Which sentence is more informal?', 'Hey, I can\'t come today.', ['I regret that I am unable to attend today.', 'I am afraid I cannot attend.', 'I must decline your invitation.'], 'Hey and the contraction can\'t are informal.'),
    k(3, 'You are writing to the principal. Which opening is best?', 'Dear Mr Zulu, I am writing to ask for permission to...', ['Hey Mr Z, can I ask you something real quick, yo, before break?', 'Yo, listen, I need...', 'Mr Zulu!! Give me...'], 'Formal letters use polite, respectful language.'),
    k(3, 'Which pair is a formal word and its informal partner?', 'commence / start', ['begin / start again', 'buy / get', 'help / aid'], 'Commence is formal; start is everyday.'),
    k(3, 'A friend texts "OMG that is so lit!" What register is this?', 'Informal', ['Formal', 'Very formal', 'Legal'], 'Abbreviations and slang are informal.'),
    k(3, 'What does "now-now" mean in South African English?', 'Soon, in a short while', ['At this very second and not a moment later', 'A long time ago', 'Never'], '"Now-now" means soon, not immediately.'),
    k(3, 'Which sentence is the most suitable for a speech to the school?', 'I am proud to welcome you to our assembly.', ['Hey, what\'s up everyone?', 'Sit down, guys, I\'m starting. Let us get going now.', 'Whatever, let us get this over with.'], 'It is polite and clear.'),
    k(4, 'In a play script, a character speaks to the principal. Which line sounds right?', 'Excuse me, Sir, could I speak to you for a moment?', ['Hey old man, got a minute? I need you right here, right now.', 'Oi! Principal! Come here.', 'You there, listen to me.'], 'Polite language shows respect.'),
    k(4, 'Which word is NOT a South African English word?', 'subway', ['braai', 'bakkie', 'lekker'], 'Subway is used for an underground railway in other countries.'),
    k(4, 'Which statement about informal language is true?', 'It is fine among friends but not in a formal letter', ['It is always wrong in every situation', 'It is only for spoken language, never written or on screens', 'It is the best for official speeches'], 'Register must suit the situation.'),
    k(4, 'Which sentence uses "shame" the South African way, to show sympathy or affection?', '"Shame, the little puppy is so tired."', ['"Shame, you stole my pencil!"', '"What a shame I missed the bus," said as an exam question.', '"Shame on you" said as a legal term.'], 'South Africans often say "Shame!" to show sympathy or affection.'),
    k(4, 'Why might a business letter avoid "robot" for a traffic light?', 'A reader from another country may not understand the word', ['The word is rude in every language and may never be used in schools', 'The word is a verb in English', 'It is against the law'], 'Know your audience.'),
    k(4, 'What is a dialect?', 'A variety of a language used by a community', ['A language with no words and no grammar at all', 'A kind of poem', 'A speech by a president'], 'South African English is a dialect of English.'),
    k(5, 'Which version of a note to a stranger neighbour is best?', 'Good evening. Could you please move your car so that we can leave?', ['Move your car. It is in my way. Do it now and stop wasting my time.', 'Hey you, move!', 'Your car is stupid there.'], 'Polite and clear, without anger.'),
    k(5, 'Two friends are talking. Which dialogue sounds natural?', '"Eish, I\'m so tired." / "Shame, bru."', ['"I am extremely fatigued." / "I am most sympathetic."', '"Verily, I am weary." / "Indeed."', '"I beg to inform you." / "Noted."'], 'Friends use casual language.'),
    k(5, 'A learner mixes registers in a formal letter: "Dear Sir, I am writing about the stuff you did. It was lame." What should she do?', 'Choose formal words and state the issue politely and clearly', ['Add more slang to be friendlier and use many text abbreviations', 'Use capital letters throughout', 'Remove the salutation'], 'The tone must suit the audience.'),
    k(5, 'Which is the best reason for studying South African English words?', 'They show how our languages have shaped how we speak', ['They replace all standard English words in all schools', 'They are never spoken by anyone', 'They are only found in books'], 'Dialect reflects the community\'s languages and history.'),
  ],
};

// ───────────────────────── more idioms and proverbs ─────────────────────────

const U3: Unit = {
  id: 'english-idioms-more',
  title: B('Meer idiome en spreekwoorde', 'More idioms and proverbs'),
  blurb: B('Sestien nuwe uitdrukkings en wat hulle werklik beteken.', 'Sixteen more sayings and what they really mean, from breaking the ice to a stitch in time.'),
  pic: 'ice',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Idioms and proverbs'),
    cap('L', 5, 1, 'Idioms and proverbs'),
    cap('L', 6, 2, 'Idioms'),
  ],
  pages: [
    pg(
      'Idioms about feelings and ease',
      `An idiom is a group of words with a meaning that is different from the meanings of the separate words.\n\nbreak the ice: to start a friendly conversation when people feel shy.\na piece of cake: something very easy.\nunder the weather: feeling slightly ill.\non cloud nine: extremely happy.\nout of the blue: unexpectedly.\nonce in a blue moon: very rarely.\nbite the bullet: to face something unpleasant bravely.\n\nExample: "The test was a piece of cake, so I was on cloud nine." The test was easy, and I was very happy.\n\nUse idioms in speech and informal writing, but not in very formal reports.`,
      { pic: 'ice' },
    ),
    pg(
      'Idioms about talk and action',
      `let the cat out of the bag: to tell a secret by accident.\nspill the beans: to tell a secret.\nhit the nail on the head: to say exactly the right thing.\nbeat around the bush: to avoid talking about the main point.\ncost an arm and a leg: to be very expensive.\nit is raining cats and dogs: it is raining very heavily.\nback to square one: to start again from the beginning.\ncry over spilt milk: to worry about something that cannot be changed.\nthe ball is in your court: it is your turn to decide or act.\n\n"If you cannot guess what an idiom means, look at the situation: it often gives a clue."`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Proverbs',
      `A proverb is a short, well-known saying that gives advice or states a general truth.\n\nA stitch in time saves nine: fix a problem early, before it grows.\nToo many cooks spoil the broth: too many people working on one thing spoil it.\nWhere there is a will there is a way: if you really want something, you will find a way.\nActions speak louder than words: what you do matters more than what you say.\nDo not count your chickens before they hatch: do not rely on something before it has happened.\nEvery cloud has a silver lining: there is something good in every bad situation.\nRome was not built in a day: great things take time.\nTwo heads are better than one: working together is better.\nUmuntu ngumuntu ngabantu (a Nguni proverb): a person is a person through other people.`,
      { pic: 'scroll' },
    ),
  ],
  asks: [
    k(1, 'What does "a piece of cake" mean?', 'Something very easy', ['A slice of dessert only', 'Something very expensive', 'A tiny amount of money'], 'The idiom means that something is easy.'),
    k(1, 'What does "on cloud nine" mean?', 'Extremely happy', ['Very hungry', 'Lost in the sky', 'Fast asleep'], 'Cloud nine is a high, happy place.'),
    k(1, 'What does "under the weather" mean?', 'Feeling slightly ill', ['Standing in the rain', 'Looking at the sky', 'Hiding from a storm'], 'It means not well.'),
    k(1, 'What does "to spill the beans" mean?', 'To tell a secret', ['To drop food on the floor', 'To cook a large meal', 'To spend a lot of money'], 'It means to reveal something secret.'),
    k(2, 'What does "break the ice" mean?', 'To start a conversation when people feel shy', ['To crack a frozen lake with a hammer and a spade', 'To end a long quarrel', 'To cool a hot drink'], 'It means to make people comfortable with each other.'),
    k(2, 'What does "once in a blue moon" mean?', 'Very rarely', ['Every night', 'At full moon', 'Never'], 'Blue moons are rare.'),
    k(2, 'What does "it is raining cats and dogs" mean?', 'It is raining very heavily', ['Pets are falling from the sky', 'It is raining lightly', 'It has stopped raining'], 'It describes a heavy downpour.'),
    k(2, 'What does "cost an arm and a leg" mean?', 'To be very expensive', ['To be very cheap', 'To cause an injury', 'To be free of charge'], 'It means very costly.'),
    k(2, 'Which proverb means "Do not delay fixing a problem"?', 'A stitch in time saves nine.', ['Too many cooks spoil the broth.', 'Rome was not built in a day.', 'Actions speak louder than words.'], 'Early action prevents bigger problems.'),
    k(2, 'What does "Two heads are better than one" mean?', 'Working together is better', ['A person with two heads is clever', 'One idea is always enough', 'Teachers are better than learners'], 'Cooperation helps.'),
    k(3, 'Sipho told the whole class about the surprise party by accident. Which idiom fits?', 'He let the cat out of the bag.', ['He broke the ice.', 'He hit the nail on the head. hard', 'He bit the bullet.'], 'He revealed a secret by mistake.'),
    k(3, 'Which idiom fits? "She said exactly what was wrong with the plan."', 'She hit the nail on the head.', ['She beat around the bush. loudly', 'She cried over spilt milk.', 'She went back to square one.'], 'It means to be exactly right.'),
    k(3, 'Which idiom fits? "He did not answer the question, but talked about other things."', 'He beat around the bush.', ['He hit the nail on the head.', 'He broke the ice.', 'He spilled the beans.'], 'It means avoiding the main point.'),
    k(3, 'What does "back to square one" mean?', 'To start again from the beginning', ['To go home early', 'To fall asleep', 'To finish the work at last after a long time'], 'It means all progress is lost.'),
    k(3, 'What does "Where there is a will, there is a way" encourage?', 'Determination', ['Giving up quickly', 'Waiting for luck', 'Doing as little as possible'], 'If you really want to do something, you will find a way.'),
    k(4, 'What does "the ball is in your court" mean?', 'It is your turn to decide or act', ['You have won the game', 'You must go to the tennis court now', 'You must play fairly'], 'The next move is yours.'),
    k(4, 'What does "cry over spilt milk" warn against?', 'Worrying about things that cannot be changed', ['Drinking too much milk', 'Being careless in the kitchen with food and drink', 'Wasting time at school'], 'Do not dwell on past mistakes.'),
    k(4, 'Which sentence uses "bite the bullet" correctly?', 'He did not want to go to the dentist, but he bit the bullet.', ['The dog bit the bullet in the road. while it was running home', 'She bit the bullet because she was hungry.', 'They bit the bullet at the shooting range.'], 'It means to face something unpleasant bravely.'),
    k(4, 'Which proverb fits "A good plan needs to be done, not just talked about"?', 'Actions speak louder than words.', ['Every cloud has a silver lining.', 'Two heads are better than one.', 'Rome was not built in a day.'], 'It means that what we do matters.'),
    k(4, 'The proverb "Do not count your chickens before they hatch" advises...', 'not to rely on something before it happens', ['to keep chickens in a safe place on the farm', 'to count carefully when shopping', 'to hatch eggs in spring'], 'Do not assume success too early.'),
    k(4, 'What does "Umuntu ngumuntu ngabantu" teach?', 'A person is a person through other people', ['Every person should live alone and keep to themselves', 'People are all the same', 'Only leaders are important'], 'It teaches that we belong to each other.'),
    k(5, 'Which idiom would you use to describe a test that Thandi found very easy?', 'It was a piece of cake.', ['It was out of the blue.', 'It cost an arm and a leg.', 'It was once in a blue moon.'], 'Piece of cake means easy.'),
    k(5, 'Which is the best use of "out of the blue"?', 'The phone rang out of the blue, and it was my cousin from Durban.', ['The sky was out of the blue today.', 'She painted the wall out of the blue paint. in the end of the week at home', 'We went out of the blue and swam.'], 'It means unexpectedly.'),
    k(5, 'Why is it NOT a good idea to use many idioms in a formal report?', 'They are informal, and a reader from another culture may not understand them', ['Idioms are not allowed in any writing written by learners, teachers or reporters', 'Idioms are always rude', 'Reports must be written without verbs'], 'A formal report needs clear, literal language.'),
    k(5, 'Which proverb would you use to comfort a friend who failed a test but can try again?', 'Every cloud has a silver lining.', ['Too many cooks spoil the broth.', 'Do not count your chickens before they hatch.', 'A stitch in time saves nine.'], 'It means that there is good in every bad situation.'),
  ],
};

// ───────────────────────── precise verbs and adjectives ─────────────────────────

const U4: Unit = {
  id: 'english-vocab-verbs',
  title: B('Presiese werkwoorde en beskrywende woorde', 'Vocabulary workshop: precise verbs, adjectives and adverbs'),
  blurb: B('Sê "fluister" in plaas van "sê", "stap" in plaas van "loop": kies die kragtigste woord.', 'Say "whispered" instead of "said", "stomped" instead of "walked": choose the most powerful word.'),
  pic: 'sparkles',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 0, 'Vocabulary development: synonyms and shades of meaning'),
    cap('L', 5, 0, 'Vocabulary development: word choice'),
    cap('W', 6, 0, 'Writing: choosing precise words and strong verbs'),
  ],
  pages: [
    pg(
      'Strong verbs',
      `Many verbs are general: said, walked, looked, ate, ran. A precise verb tells how, and shows feeling.\n\nsaid: whispered (very softly), shouted (loudly), muttered (unclearly, grumpily), exclaimed (suddenly, excited), murmured (low and soft), declared (firmly).\nwalked: strolled (slow and relaxed), marched (like soldiers), trudged (tiredly), tiptoed (quietly), stomped (angrily), limped (injured).\nlooked: glanced (a quick look), stared (long and hard), glared (angrily), peeked (secretly), gazed (long and dreamily).\nate: nibbled (small bites), gobbled (greedily), devoured (hungrily), munched (noisily).\n\n"Sipho walked into the room" tells us little. "Sipho stomped into the room" shows that he is angry.`,
      { pic: 'sparkles' },
    ),
    pg(
      'Shades of meaning',
      `Words with similar meanings can be arranged by strength.\n\nhot: warm, hot, boiling, scorching\ncold: cool, chilly, cold, freezing, icy\nbig: large, huge, enormous, gigantic\nsmall: little, tiny, minute\nhappy: pleased, glad, delighted, ecstatic\nsad: unhappy, gloomy, miserable, heartbroken\nangry: annoyed, cross, furious, enraged\n\nInstead of "very big", use "enormous". Instead of "very tired", use "exhausted". Instead of "very hungry", use "starving". One strong word is better than a weak word with "very" in front of it.\n\nBut be careful: choose the word with the right meaning and feeling (connotation). "Skinny" and "slim" both mean thin, but one is unkind.`,
      { pic: 'thermometer' },
    ),
    pg(
      'Adverbs and adjectives that add detail',
      `Adverbs tell how an action is done. Fresh adverbs make writing alive: "She closed the door gently / firmly / noisily."\n\nAdjectives should be exact: not "a nice house" but "a cosy house", "a cramped house" or "a rambling house".\n\nWatch out for overused words: nice, good, bad, big, said, got, thing. Replace them: a delicious meal, a terrible storm, a brilliant idea, a huge crowd, he replied, she received, an object.\n\nImprove: "The old man walked slowly and looked at the big dog." Better: "The old man shuffled along the path and stared at the enormous dog."`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'Which verb means "said very softly"?', 'whispered', ['shouted', 'exclaimed', 'declared'], 'Whispered is very quiet speech.'),
    k(1, 'Which verb means "walked slowly and in a relaxed way"?', 'strolled', ['sprinted', 'stomped', 'limped'], 'To stroll is to walk in a relaxed way.'),
    k(1, 'Which word is the strongest meaning of "big"?', 'gigantic', ['large', 'sizeable', 'biggish'], 'Gigantic is the most extreme.'),
    k(1, 'Which word means "very cold"?', 'freezing', ['refreshing', 'chilly', 'fresh'], 'Freezing is the strongest of these.'),
    k(2, 'Which verb best shows an angry walk?', 'stomped', ['tiptoed', 'strolled', 'drifted'], 'Stomping is heavy and angry.'),
    k(2, 'Which verb means "ate greedily"?', 'gobbled', ['nibbled', 'sipped', 'tasted'], 'Gobbled shows greed and speed.'),
    k(2, 'Which verb means "looked quickly"?', 'glanced', ['studied', 'gazed', 'glared'], 'A glance is a quick look.'),
    k(2, 'Which word is stronger than "tired"?', 'exhausted', ['half-asleep', 'drowsy', 'weary'], 'Exhausted is extreme tiredness.'),
    k(2, 'Which verb means "walked tiredly and heavily"?', 'trudged', ['skipped', 'darted', 'marched'], 'Trudge suggests weary, slow steps.'),
    k(2, 'Which word means "very angry"?', 'furious', ['cross', 'annoyed', 'grumpy'], 'Furious is stronger than annoyed.'),
    k(3, 'Which sentence uses the strongest verb? "The teacher ___ at the noisy class."', 'glared', ['looked', 'glanced', 'peeked'], 'Glared shows anger.'),
    k(3, 'Which is the best replacement for "very hungry"?', 'starving', ['a bit hungry', 'content', 'full'], 'Starving is an extreme hunger.'),
    k(3, 'Which sentence has the most exact verb?', 'The cat crept along the wall.', ['The cat went along the wall. slowly', 'The cat was on the wall.', 'The cat moved on the wall.'], 'Crept shows quiet, careful movement.'),
    k(3, 'Which word best describes a very small amount?', 'minute', ['sizeable', 'ample', 'generous'], 'Minute (my-NEWT) means extremely small.'),
    k(3, 'Which choice is the best improvement of "She said it quietly"?', 'She murmured it.', ['She said it very, very quietly.', 'She said it in a quiet quiet way.', 'She did say it.'], 'One strong verb replaces verb + adverb.'),
    k(4, 'Which sentence shows the happiest feeling?', 'She was ecstatic about the prize.', ['She was pleased about the prize. today', 'She was glad about the prize.', 'She was content about the prize.'], 'Ecstatic is the strongest.'),
    k(4, 'Which verb best suits a child hurrying quietly out of the room so as not to be heard?', 'tiptoed', ['stomped', 'marched', 'strolled'], 'Tiptoed shows quiet movement on toes.'),
    k(4, 'Improve: "The big dog ate the food." Which version is best?', 'The enormous dog devoured the food.', ['The very big dog ate the food a lot.', 'The dog that was big ate the food.', 'The big dog did eat the food.'], 'Strong adjective and verb.'),
    k(4, 'Which is the best word to replace "nice" in "a nice dinner"?', 'delicious', ['acceptable', 'fine', 'okay'], 'Delicious is exact and vivid.'),
    k(4, 'Which sentence has the most exact adverb? "She closed the door ___."', 'noisily', ['in a way', 'somehow', 'rather'], 'Noisily tells how.'),
    k(4, 'Which pair of words are NOT similar in strength?', 'warm and scorching', ['hot and boiling', 'chilly and freezing', 'big and huge'], 'Warm is mild; scorching is extreme.'),
    k(5, 'Which sentence best shows that a man is angry without using the word angry?', 'He slammed the door and stormed down the road.', ['He was in a mood and then he went off for a long while.', 'He was feeling something.', 'He went out of the house.'], 'Strong verbs show feeling.'),
    k(5, 'Which pair has the SAME meaning but a different feeling (connotation)?', 'slim (positive) and skinny (negative)', ['hot and cold, which are opposites in temperature', 'big and small', 'happy and sad'], 'Skinny usually sounds unkind, while slim sounds positive.'),
    k(5, 'Which version of the sentence is best? "The man walked along the road and looked at the sky."', 'The man trudged along the road and gazed at the sky.', ['The man went along the road and looked at the sky.', 'The man very slowly walked along the road and looked at the sky.', 'The man was on the road looking up.'], 'Trudged and gazed give picture and feeling.'),
    k(5, 'Which word is MOST suitable for a polite note about a delicious meal?', 'delightful', ['okay', 'fine', 'nice thing'], 'Delightful is precise and polite.'),
  ],
};

// ───────────────────────── words for feelings and character ─────────────────────────

const U5: Unit = {
  id: 'english-vocab-feelings',
  title: B('Woorde vir gevoelens en karakter', 'Vocabulary workshop: feelings and character traits'),
  blurb: B('Anxious, jaloers of gulhartig? Gee name aan wat karakters voel en is.', 'Anxious, envious or generous? Find the right word for what characters feel and are.'),
  pic: 'smiling-face-with-smiling-eyes',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 4, 'Characters and their feelings'),
    cap('R', 5, 3, 'Characterisation: describing characters from their actions'),
    cap('R', 6, 3, 'Characters and feelings in a novel'),
  ],
  pages: [
    pg(
      'Words for feelings',
      `We can name feelings more exactly than "happy", "sad" or "scared".\n\nanxious: worried about what may happen\nfurious: extremely angry\nelated / delighted: very happy\nenvious / jealous: wanting what someone else has\nembarrassed: uncomfortable because of what others may think\nrelieved: glad that something bad did not happen\nbewildered: very confused\ndetermined: firmly decided to do something\nlonely: unhappy at being alone\ncontent: quietly satisfied\nastonished: very surprised\n\nExample: "Mpho paced up and down, biting her nails." That shows she is anxious.`,
      { pic: 'smiling-face-with-smiling-eyes' },
    ),
    pg(
      'Words for character traits',
      `A character trait is a quality of a person that shows in what they usually do.\n\ngenerous: gives freely to others\nstubborn: refuses to change his or her mind\ncunning: clever in a sly way\nloyal: stays faithful to friends\ntimid: shy and easily frightened\nbossy: likes ordering others about\nhonest: tells the truth\nhumble: not proud, does not boast\ngreedy: wants more than a fair share\ncheerful: usually happy and positive\ncourageous: brave in the face of danger\n\nTraits are shown by actions, words and thoughts. "She gave half her lunch to a hungry classmate" shows generosity.`,
      { pic: 'star' },
    ),
    pg(
      'Evidence from the story',
      `When you describe a character, give evidence.\n\nTrait: determined. Evidence: "Lindiwe fell three times, but each time she got up and tried again."\nTrait: cunning. Evidence: "The jackal pretended to be asleep, waiting for the hare to come close."\nTrait: timid. Evidence: "Neo hid behind his mother and would not speak to the visitor."\n\nA feeling is temporary ("He was nervous before the race"). A trait is lasting ("He is a nervous, timid boy"). A character may feel furious without being a furious person.\n\nSome words are positive (thrifty, curious) and some negative (stingy, nosy) even though they describe similar behaviour.`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
  ],
  asks: [
    k(1, 'Which word means "worried about what may happen"?', 'anxious', ['furious', 'delighted', 'content'], 'Anxious means worried.'),
    k(1, 'Which word means "gives freely to others"?', 'generous', ['greedy', 'stubborn', 'timid'], 'A generous person shares.'),
    k(1, 'Which word means "extremely angry"?', 'furious', ['relieved', 'cheerful', 'lonely'], 'Furious is very angry.'),
    k(1, 'Which word means "tells the truth"?', 'honest', ['cunning', 'bossy', 'humble'], 'An honest person is truthful.'),
    k(2, 'Which trait is shown? "He refused to change his mind, even when everyone showed him he was wrong."', 'stubborn', ['generous', 'timid', 'cheerful'], 'He will not change his mind.'),
    k(2, 'Which feeling is shown? "Mpho paced up and down, biting her nails."', 'anxious', ['delighted', 'relieved', 'embarrassed'], 'Pacing and biting nails are signs of worry.'),
    k(2, 'Which trait is shown? "She gave half her lunch to a hungry classmate."', 'generous', ['greedy', 'bossy', 'miserable'], 'Sharing shows generosity.'),
    k(2, 'Which word means "shy and easily frightened"?', 'timid', ['courageous', 'bossy', 'determined'], 'A timid person is shy.'),
    k(2, 'Which word means "wanting what someone else has"?', 'envious', ['relieved', 'content', 'astonished'], 'Envious means wishing for what others have.'),
    k(2, 'Which word means "faithful to friends"?', 'loyal', ['greedy', 'stubborn', 'timid'], 'Loyal means faithful.'),
    k(3, 'Which trait is shown? "The jackal pretended to be asleep, waiting for the hare to come close."', 'cunning', ['honest', 'generous', 'humble'], 'The sly trick shows cunning.'),
    k(3, 'Which feeling is shown? "Lerato blushed and looked at her shoes when everyone laughed."', 'embarrassed', ['furious', 'delighted', 'disappointed'], 'Blushing shows embarrassment.'),
    k(3, 'Which trait is shown? "He kept his promise even when it was hard."', 'honest and reliable', ['greedy and selfish with others', 'bossy and loud', 'timid and shy'], 'Keeping promises shows reliability.'),
    k(3, 'Which word means "very confused"?', 'bewildered', ['content', 'relieved', 'astonished'], 'Bewildered means badly confused.'),
    k(3, 'Which trait is shown? "Lindiwe fell three times, but each time she got up and tried again."', 'determined', ['disorganised', 'greedy', 'bossy'], 'Determined people do not give up.'),
    k(4, 'What is the difference between a feeling and a trait?', 'A feeling is temporary; a trait is lasting', ['A feeling is a noun; a trait is a verb only in stories', 'A trait is only found in poems', 'There is no difference'], 'Traits show in what a person usually does.'),
    k(4, 'Which word means "glad that something bad did not happen"?', 'relieved', ['apprehensive', 'furious', 'envious'], 'Relieved means glad that the worry is over.'),
    k(4, 'Which pair is a positive and a negative word for similar behaviour?', 'thrifty / stingy', ['happy / glad', 'brave / courageous', 'smart / clever'], 'Both avoid spending, but one is kind and one is critical.'),
    k(4, 'In "She stood tall and did not boast about winning", which trait is shown?', 'humble', ['bossy', 'stubborn', 'timid'], 'A humble person does not boast.'),
    k(4, 'Which evidence best shows that Neo is timid?', 'He hid behind his mother and would not speak to the visitor.', ['He shouted at the whole class. and told them all to be quiet right now', 'He gave his lunch away.', 'He planned a clever trick.'], 'Hiding and not speaking show shyness.'),
    k(4, 'Which word fits? "He took the biggest piece and wanted more." He is...', 'greedy', ['generous', 'humble', 'loyal'], 'Greedy means wanting more than a fair share.'),
    k(5, 'A character is furious today but is usually calm. Which statement is true?', 'Furious describes a feeling, not her usual trait', ['Furious is her permanent trait for her whole life', 'She is stubborn', 'She is a generous person'], 'A feeling can be temporary.'),
    k(5, 'Which sentence best uses evidence to support the trait "courageous"?', 'Thabo ran into the smoky room to save the puppy, although he was afraid.', ['Thabo had a puppy and a bicycle. and lived in a small house near the shop', 'Thabo liked to watch television.', 'Thabo was ten years old and lived in Durban.'], 'Brave action in danger is evidence of courage.'),
    k(5, 'Which word could describe a character who says "I am the best, so everyone must obey me"?', 'bossy and arrogant', ['humble and loyal', 'timid and kind', 'generous and honest'], 'Ordering others and boasting show these traits.'),
    k(5, 'Which two traits belong together in a character who "never gave up and always shared what she had"?', 'determined and generous', ['timid and greedy with all their friends', 'cunning and bossy', 'stubborn and lonely'], 'Not giving up is determination, and sharing is generosity.'),
  ],
};

export const UNITS_ENGLISH36: Unit[] = [U1, U2, U3, U4, U5];
