// Deep course "english", coverage units: capital letters and conventions, common usage mistakes,
// confusing words, spelling patterns, one word for a phrase and collocations.
// The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, k, pg } from './english-helpers';

// ───────────────────────── capital letters and conventions ─────────────────────────

const U1: Unit = {
  id: 'english-capital-letters',
  title: B('Hoofletters, afkortings en datums', 'Capital letters, abbreviations, dates and numbers'),
  blurb: B('Wanneer skryf jy ŉ hoofletter? En hoe skryf jy afkortings, datums en getalle?', 'When does a word need a capital letter? And how do we write abbreviations, dates and numbers?'),
  pic: 'input-latin-uppercase',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Punctuation: capital letters and lower case letters'),
    cap('L', 4, 3, 'Abbreviations: acronyms, truncation and initialisation'),
    cap('L', 5, 2, 'Abbreviations and capital letters'),
    cap('L', 6, 1, 'Spelling conventions: capital letters and numbers'),
  ],
  pages: [
    pg(
      'When to use a capital letter',
      `Use a capital letter for:\n1. The first word of a sentence.\n2. The word "I".\n3. Names of people and pets: Sipho, Rex.\n4. Names of places: Durban, the Karoo, Table Mountain, South Africa.\n5. Days, months and holidays: Friday, June, Heritage Day. (Seasons do not need capitals: summer.)\n6. Languages, nationalities and religions: isiZulu, Afrikaans, English, Italian, Islam.\n7. Names of organisations and brands: Eskom, the Springboks.\n8. The first word of direct speech: Mum said, "Come here."\n\nCommon nouns do not: river, school, teacher.`,
      { pic: 'input-latin-uppercase' },
    ),
    pg(
      'Titles, directions and headings',
      `Titles of people: use a capital when the title goes with a name: Dr Naidoo, Mr Smith, Queen Elizabeth. Without a name it is a common noun: "the doctor", "my teacher". A family word is capitalised when used as a name: "Mum is here" but "my mum is here".\n\nDirections: north, south, east, west are common nouns: "Drive west for ten kilometres." But names: the North West, the Western Cape.\n\nTitles of books, films, songs and poems: capitalise the first word and every important word, but not little words like a, an, the, of, in, and, unless they start the title: The Lion and the Jackal; Life of Pi.\n\nHeadlines and headings follow the same pattern.`,
      { pic: 'books' },
    ),
    pg(
      'Abbreviations',
      `An abbreviation is a short form of a word or phrase.\n\nAcronym: formed from the first letters and pronounced as a word: NASA, FIFA, SANParks. (Many acronyms have no full stops.)\nInitialism: formed from the first letters, said letter by letter: SABC, SA, DVD, TV, CEO.\nTruncation: the end of the word is cut off: Prof. (professor), Mon. (Monday), etc., Jan., approx. A full stop shows that letters are missing.\nContraction: letters are missing from the middle: Mr (Mister), Dr (Doctor), St (Street). Where the last letter is kept, many style guides write no full stop.\n\nIn formal writing write out the full words first and give the abbreviation in brackets: South African Broadcasting Corporation (SABC).`,
      { pic: 'television' },
    ),
    pg(
      'Dates, times and numbers',
      `Dates: write the day, then the month, then the year: 5 May 2026. Months are written with a capital and not abbreviated unless short: 5 Sept. 2026 is acceptable in a list. Do not write "5th" in a formal date: use 5 May.\n\nIn a form, the date can be 05/05/2026 (day, month, year) in South Africa.\n\nTimes: 7:30 in the morning; 14:30 or 2:30 p.m. (the 24-hour clock is common in South Africa).\n\nNumbers in sentences: write the numbers one to ten as words ("three goals") and larger ones as figures ("45 learners"), but do not begin a sentence with a figure: "Forty-five learners came." In a long number, put a space between groups of three digits: 1 250 000.`,
      { pic: 'calendar' },
    ),
  ],
  asks: [
    k(1, 'Which word needs a capital letter?', 'Friday', ['summer', 'river', 'teacher'], 'Days of the week are proper nouns.'),
    k(1, 'Which sentence is correct?', 'On Monday I saw Sipho in Durban.', ['on monday i saw sipho in durban.', 'On monday I saw Sipho in durban.', 'On Monday i saw Sipho in Durban.'], 'The first word, the day, I, the name and the city all begin with capitals.'),
    k(1, 'What does SABC stand for?', 'South African Broadcasting Corporation', ['Sunday After Breakfast Club', 'Southern Africa Business Council of South Africa', 'Society of African Bush Cooks'], 'SABC is an initialism of that organisation.'),
    k(1, 'Which of these is written correctly?', '12 March 2026', ['12th of march 2026', 'march 12, 2026th', '12 march 2026'], 'Day, month (with capital) and year.'),
    k(2, 'Which word should NOT have a capital letter in the middle of a sentence?', 'summer', ['Heritage Day', 'Afrikaans', 'Johannesburg'], 'Seasons are common nouns.'),
    k(2, 'Which sentence is correct?', 'Gogo speaks isiZulu and English.', ['Gogo speaks isizulu and english.', 'gogo speaks isiZulu and English.', 'Gogo speaks IsiZulu And English.'], 'Languages need capitals (isiZulu keeps its first small i).'),
    k(2, 'Which one is an acronym (said as a word)?', 'NASA', ['SABC', 'DVD', 'TV'], 'NASA is said as one word, nasa.'),
    k(2, 'Which one is an initialism (said letter by letter)?', 'DVD', ['NASA', 'FIFA', 'SANParks'], 'We say D-V-D.'),
    k(2, 'Which is a truncation?', 'Mon.', ['SABC', 'NASA', 'DVD'], 'The word Monday is cut short with a full stop.'),
    k(2, 'In "Mum said, "Come here."", which word needs a capital letter after the comma?', 'Come', ['said', 'here', 'Mum'], 'Direct speech starts with a capital letter.'),
    k(3, 'Which is correct?', 'I asked Dr Naidoo about my knee.', ['I asked dr Naidoo about my knee.', 'I asked Dr naidoo about my knee.', 'I Asked Dr Naidoo About my knee.'], 'A title with a name takes a capital.'),
    k(3, 'Which sentence is correct?', 'My mum took me to the doctor.', ['My Mum took me to the Doctor.', 'My mum took me to the Doctor.', 'my mum took me to the doctor.'], '"mum" and "doctor" are common nouns here.'),
    k(3, 'Which sentence is correct?', 'Mum said we could go.', ['mum said we could go.', 'Mum Said we could go.', 'Mum said We could go.'], 'Mum is used as a name here, so it needs a capital.'),
    k(3, 'Which is the correct title?', 'The Lion and the Jackal', ['The lion And The jackal', 'the Lion and the Jackal', 'The Lion And The Jackal'], 'Small words like and and the stay in lower case unless first.'),
    k(3, 'Which direction is written correctly?', 'We drove west along the coast.', ['We drove West along the coast.', 'We drove WEST along the coast.', 'We Drove west along the coast.'], 'A direction is a common noun, but the Western Cape is a name.'),
    k(4, 'Which sentence uses the Western Cape correctly?', 'We drove from the Western Cape to the Eastern Cape.', ['We drove from the western cape to the eastern cape.', 'We drove from the Western cape to the eastern Cape.', 'We drove from the western Cape to the Eastern cape.'], 'Provinces are proper names with all their main words capitalised.'),
    k(4, 'How should you write "five" and "45" in the sentence "___ learners came" at the start of a sentence?', 'Forty-five learners came.', ['45 learners came.', '45 Learners came.', 'forty five Learners came.'], 'Do not begin a sentence with a figure.'),
    k(4, 'How should a sentence that begins with the number 45 be written?', '1 250 000', ['1,250,000', '1250 000', '12 50 000'], 'Groups of three digits are separated by spaces.'),
    k(4, 'Which is the best way to introduce an abbreviation in a report?', 'South African Revenue Service (SARS)', ['SARS (South African Revenue Service) is SARS', 'SARS = Sars', 'S. A. R. S.'], 'Write the full name first, then the abbreviation in brackets.'),
    k(4, 'Which statement about a truncation is true?', 'A full stop shows that letters at the end have been left out', ['It always uses capital letters only and is always used in a title', 'It is said as a word', 'It has no letters missing'], 'Prof. is short for Professor.'),
    k(4, 'Which is the correct date format in South Africa?', '5 May 2026', ['May 5th, 2026', '2026, May, five', 'five-May-26th'], 'Day, month, year.'),
    k(5, 'Which sentence has ALL its capital letters correct?', 'In December, Thandi flew to Cape Town on South African Airways.', ['In december, Thandi flew to Cape town on South African airways.', 'In December, thandi flew to cape town on South African Airways.', 'In December Thandi Flew to Cape Town on south african airways.'], 'Month, name, city and company all need capitals.'),
    k(5, 'Which of these titles is correct?', 'Harry Potter and the Goblet of Fire', ['Harry Potter And The Goblet Of Fire', 'harry potter and the goblet of fire', 'Harry potter and the goblet of Fire'], 'Capitalise the main words but not and, the or of in the middle.'),
    k(5, 'A learner writes "the doctor said i must see Dr. Naidoo on monday." How many capital-letter errors are there?', 'Three: The, I and Monday', ['One: The', 'Two: I and the title Dr here', 'None at all'], 'The (start), I and Monday need capitals.'),
    k(5, 'Which of these is CORRECT as an example of an acronym?', 'FIFA, pronounced "fee-fa"', ['F.I.F.A., pronounced letter by letter', 'fifa, always in lower case', 'Fi.Fa., a truncation'], 'FIFA is said as a word.'),
  ],
};

// ───────────────────────── common usage mistakes ─────────────────────────

const U2: Unit = {
  id: 'english-usage-errors',
  title: B('Algemene taalfoute', 'Common usage mistakes'),
  blurb: B('Ek of my? Goed of gaaf? Minder of min? Regstellings vir die algemeenste foute.', 'I or me? Good or well? Fewer or less? Fixes for the mistakes everyone makes.'),
  pic: 'warning',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Pronouns and subject-verb agreement'),
    cap('L', 5, 1, 'Pronouns, determiners and subject-verb agreement'),
    cap('L', 6, 1, 'Correct usage: pronouns and agreement'),
  ],
  pages: [
    pg(
      'I or me?',
      `Use I for the subject (who does the action) and me for the object (who receives it).\n\n"Sipho and I went to the shop." (We went.)\n"The teacher gave Sipho and me a book." (She gave us a book.)\n\nA quick test: remove the other person. "Me went to the shop" is wrong, so "Sipho and I went" is right. "The teacher gave I a book" is wrong, so "gave Sipho and me" is right.\n\nAfter a preposition use me: between you and me, for him and me, with Thandi and me.\nPut the other person first, out of politeness: "Thandi and I", not "I and Thandi".`,
      { pic: 'speaking-head' },
    ),
    pg(
      'Good or well? Fewer or less?',
      `Good is an adjective: it describes a noun. "She is a good singer."\nWell is an adverb: it describes a verb. "She sings well." (Well can also mean healthy: "I am well.")\n\nFewer is for things you can count: fewer cars, fewer mistakes.\nLess is for amounts you cannot count: less water, less noise, less time.\nSimilarly: many (countable) and much (uncountable); number (of countable things) and amount (of uncountable things).\n\nThen and than: then is about time ("First wash, then dry"); than is for comparison ("taller than me").`,
      { pic: 'balance-scale' },
    ),
    pg(
      'Mix-ups to avoid',
      `Lend/borrow: you lend something to someone; someone borrows it from you. "Please lend me your pen." "May I borrow your pen?"\nTeach/learn: the teacher teaches; the learner learns. "Ms Dube teaches us maths." "I am learning to swim."\nBring/take: bring means towards the speaker; take means away. "Bring me the book." "Take this to the office."\nCould have, not could of: "I could have gone." ("of" is a mishearing of the contraction could've).\nMe and my friend: "My friend and I", but "gave it to my friend and me".\nDouble negatives: "I don't want nothing" should be "I don't want anything."\nIts/it's, your/you're, their/they're are different words (see apostrophes).`,
      { pic: 'handshake' },
    ),
  ],
  asks: [
    k(1, 'Which is correct?', 'Sipho and I went to the shop.', ['Sipho and me went to the shop.', 'Me and Sipho went to the shop.', 'I and Sipho went to the shop.'], 'Remove Sipho: "I went to the shop".'),
    k(1, 'Which is correct?', 'She sings well.', ['She sings good.', 'She sings goodly.', 'She sing well.'], 'Well is an adverb describing the verb sings.'),
    k(1, 'Which is correct?', 'taller than me', ['taller then me', 'taller that me', 'taller than I me'], 'Than is for comparisons.'),
    k(1, 'Which is correct?', 'I could have gone.', ['I could of gone. too', 'I could off gone.', 'I could has gone.'], 'Could have (could\'ve) is correct.'),
    k(2, 'Which is correct? "The teacher gave Sipho and ___ a book."', 'me', ['I', 'myself', 'we'], 'The teacher gave a book to me: the object form is me.'),
    k(2, 'Which is correct?', 'fewer mistakes', ['less mistakes', 'little mistakes', 'lesser mistakes'], 'Mistakes can be counted.'),
    k(2, 'Which is correct?', 'less water', ['fewer water', 'few water', 'many water'], 'Water cannot be counted, so use less.'),
    k(2, 'Which is correct?', 'Please lend me your pen.', ['Please borrow me your pen.', 'Please lend from me your pen.', 'Please lent me your pen.'], 'You lend to someone; the other person borrows.'),
    k(2, 'Which is correct?', 'Ms Dube teaches us maths.', ['Ms Dube learns us maths.', 'Ms Dube teach us maths.', 'Ms Dube is teach us maths.'], 'The teacher teaches; the learner learns.'),
    k(2, 'Which is correct?', 'Please take this note to the office.', ['Please bring this note to the office.', 'Please carry this note off the office.', 'Please taken this note to the office.'], 'Take means moving away from the speaker.'),
    k(3, 'Which is correct?', 'This is between you and me.', ['This is between you and I.', 'This is between I and you.', 'This is between you and myself.'], 'After a preposition, use me.'),
    k(3, 'Which is correct?', 'He did well in the test.', ['He did good in the test.', 'He done well in the test.', 'He did goodly in the test.'], 'Well describes how he did.'),
    k(3, 'Which is correct?', 'There are fewer cars on the road today.', ['There are less cars on the road today.', 'There is fewer car on the road today.', 'There are lesser cars on the road today.'], 'Cars are countable.'),
    k(3, 'Which is correct?', 'I don\'t want anything.', ['I don\'t want nothing.', 'I don\'t want not anything.', 'I do not want none.'], 'One negative only.'),
    k(3, 'Which is correct?', 'My friend and I played soccer.', ['Me and my friend played soccer.', 'My friend and me played soccer.', 'I and my friend played soccer.'], 'Subject form I, and the other person first.'),
    k(4, 'Which is correct?', 'The prize was shared between Neo and me.', ['The prize was shared between Neo and I.', 'The prize was shared among Neo and myself.', 'The prize was shared with Neo and I.'], 'Me follows a preposition.'),
    k(4, 'Which sentence is correct?', 'The amount of water in the dam is low.', ['The number of water in the dam is low.', 'The amount of dams in the water is low.', 'The numbers of water in the dam are low.'], 'Amount is used with uncountable nouns.'),
    k(4, 'Which sentence is correct?', 'May I borrow your ruler?', ['May I lend your ruler?', 'May I borrowing your ruler?', 'May I borrowed your ruler?'], 'You borrow from someone.'),
    k(4, 'Which is correct?', 'She is a good swimmer, and she swims well.', ['She is a well swimmer, and she swims good.', 'She is a good swimmer, and she swims good.', 'She is a well swimmer, and she swims well.'], 'Good is an adjective and well is an adverb.'),
    k(4, 'Which sentence has a mistake?', 'There was less people at the party than I expected.', ['There were fewer people at the party than I expected.', 'There was less noise at the party than I expected.', 'There were many people at the party.'], 'People are countable: fewer.'),
    k(4, 'Which sentence has a mistake?', 'Mum taught me to read, and I learned quickly.', ['Mum learned me to read, and I taught quickly.', 'Dad taught me to swim.', 'I am learning to cook.'], 'Learned and taught have been swapped.'),
    k(5, 'Which sentence is correct?', 'Thandi and I gave the cards to Neo and her.', ['Thandi and me gave the cards to Neo and she.', 'Thandi and I gave the cards to Neo and she.', 'Thandi and me gave the cards to Neo and her.'], 'Subject: Thandi and I; object: Neo and her.'),
    k(5, 'Which of these is correct?', 'She is more capable than he is.', ['She is more capable then he is.', 'She is more capable that he is.', 'She is more capable of he is.'], 'Than introduces a comparison.'),
    k(5, 'Which is correct? "Please ___ the form to the office and ___ me the receipt."', 'take, bring', ['bring, take', 'bring, bring', 'take, take'], 'Take away to the office, and bring the receipt back to me.'),
    k(5, 'A learner writes: "Me and my brother could of won." What is the best correction?', 'My brother and I could have won.', ['My brother and me could of won.', 'Me and my brother could have won.', 'I and my brother could have won.'], 'Fix the pronoun and could have.'),
  ],
};

// ───────────────────────── confusing words ─────────────────────────

const U3: Unit = {
  id: 'english-confusing-words',
  title: B('Verwarrende woorde', 'Words that are easily confused'),
  blurb: B('Affect en effect, advice en advise, lose en loose: kies die regte woord.', 'Affect or effect, advice or advise, lose or loose: choose the right word every time.'),
  pic: 'thinking-face',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 3, 'Vocabulary: homophones, homonyms and polysemes'),
    cap('L', 5, 4, 'Vocabulary: synonyms, antonyms, homophones, homonyms and polysemy'),
    cap('L', 6, 0, 'Spelling and word choice: commonly confused words'),
  ],
  pages: [
    pg(
      'Pairs that look alike',
      `Some pairs of words look or sound nearly the same, but they are different words.\n\naccept (to receive) / except (not including): "I accept your gift." "Everyone came except Sam."\naffect (verb: to change) / effect (noun: the result): "Rain affects the crops." "The effect of rain is green grass."\nadvice (noun) / advise (verb): "Take my advice." "I advise you to rest."\nlose (to misplace, verb) / loose (not tight): "Don't lose your key." "My tooth is loose."\nquiet (silent) / quite (fairly): "Be quiet." "It is quite cold."\n\nA tip: the "c" noun comes first in the alphabet and the "s" verb comes second: advice (n) and advise (v); practice (n) and practise (v).`,
      { pic: 'thinking-face' },
    ),
    pg(
      'More pairs',
      `practice (noun) / practise (verb): "Soccer practice is on Friday." "I practise every day." (British and South African spelling)\nprincipal (head of a school; main) / principle (a rule or belief): "The principal spoke." "Honesty is a principle."\nstationery (pens and paper) / stationary (not moving): "I bought stationery." "The car was stationary."\nweather (rain, sun) / whether (if): "The weather is hot." "Ask whether he is coming."\nbreath (noun) / breathe (verb): "Take a deep breath." "Breathe slowly."\ndesert (dry land) / dessert (sweet food): "the Kalahari desert", "ice cream for dessert".\npast / passed: "in the past" (time), "she passed the test" (verb: went by).`,
      { pic: 'writing-hand' },
    ),
    pg(
      'One spelling, two meanings: homographs',
      `Some words have the same spelling but are said differently, and have different meanings. Context tells you which.\n\nlead: "Lead the way" (rhymes with feed) and "lead pencil" (the metal, rhymes with bed).\ntear: "a tear on her cheek" (rhymes with fear) and "tear the paper" (rhymes with air).\nbow: "bow to the audience" (rhymes with cow) and "a bow and arrow" (rhymes with go).\nwind: "a strong wind" and "wind the clock" (rhymes with find).\nwound: "a wound on the knee" and "he wound the clock".\nrow: "a row of desks" (rhymes with go) and "a row (argument)" (rhymes with cow).\n\nIf you meet a word that does not make sense, try the other meaning.`,
      { pic: 'bow-and-arrow' },
    ),
  ],
  asks: [
    k(1, 'Which word is a noun? "I need some ___."', 'advice', ['advise', 'advised', 'advising'], 'Advice with a c is the noun.'),
    k(1, 'Which word means "not tight"?', 'loose', ['lose', 'losse', 'loss'], 'Loose has two o\'s, like "goose".'),
    k(1, 'Which word means "not moving"?', 'stationary', ['stationery', 'stationed', 'stations'], 'Stationary is with an a, like "stand".'),
    k(1, 'Which sentence is correct?', 'Everyone came except Sam.', ['Everyone came accept Sam.', 'Everyone came expect Sam.', 'Everyone came excepted Sam.'], 'Except means "not including".'),
    k(2, 'Which sentence is correct?', 'Rain affects the crops.', ['Rain effects the crops.', 'Rain affect the crops.', 'Rain a effect the crops.'], 'Affect is the verb.'),
    k(2, 'Which sentence is correct?', 'The effect of the storm was a flood.', ['The affect of the storm was a flood.', 'The effects of the storm were a flood.', 'The effect of the storm were flood.'], 'Effect is the noun (the result).'),
    k(2, 'Which is the correct word? "It is ___ cold today."', 'quite', ['quiet', 'quit', 'quote'], 'Quite means fairly or very.'),
    k(2, 'Which is the correct word? "Be ___ in the library."', 'quiet', ['quite', 'quit', 'quote'], 'Quiet means silent.'),
    k(2, 'Which is correct? "I ___ the test!"', 'passed', ['past', 'passing', 'pass\'d'], 'Passed is the verb form.'),
    k(2, 'Which is correct? "The shop is just ___ the bridge."', 'past', ['passed', 'pass', 'passing'], 'Past can be a preposition meaning beyond.'),
    k(3, 'Which is correct? "The school ___ gave the prize."', 'principal', ['principle', 'principle\'s', 'principals'], 'The principal is the head of the school.'),
    k(3, 'Which is correct? "Honesty is a good ___."', 'principle', ['principal', 'prince', 'princeple'], 'A principle is a rule or belief.'),
    k(3, 'Which is correct? "I will ___ my spelling every day."', 'practise', ['practice', 'practis', 'practize'], 'The verb has an s in British and South African spelling.'),
    k(3, 'Which is correct? "Soccer ___ is on Friday."', 'practice', ['practise', 'practis', 'practices'], 'The noun ends in -ice.'),
    k(3, 'Which is correct? "Please ___ deeply."', 'breathe', ['breath', 'breadth', 'breadthe'], 'Breathe is the verb with the long ee sound.'),
    k(4, 'Which is correct? "I do not know ___ it will rain."', 'whether', ['weather', 'wether', 'wheather'], 'Whether means if.'),
    k(4, 'Which is correct? "After the meal, we had ice cream for ___."', 'dessert', ['desert', 'desset', 'deserts'], 'Dessert has two s: the sweet food you want twice.'),
    k(4, 'Which sentence is correct?', 'I bought some stationery at the shop.', ['I bought some stationary at the shop.', 'I bought some stationeries at the shop.', 'I bought some stationarie at the shop.'], 'Stationery (with an e) is pens and paper, as in "envelope".'),
    k(4, 'Which sentence is correct?', 'My advice is to ask your teacher.', ['My advise is to ask your teacher.', 'My advices is to ask your teacher.', 'My advize is to ask your teacher.'], 'Advice is the noun.'),
    k(4, 'In "She wound the clock", how is "wound" said?', 'rhymes with "found"', ['rhymes with "tuned"', 'rhymes with "stood"', 'rhymes with "wand"'], 'Wound (the verb) rhymes with found.'),
    k(4, 'In "The bow of the ship rose", which meaning is used and how is bow said?', 'the front of a ship, rhymes with "cow"', ['a ribbon, rhymes with "go"', 'to bend forward at the waist, rhymes with "go"', 'a weapon, rhymes with "cow"'], 'The front of a ship is the bow (rhymes with cow).'),
    k(5, 'Which sentence is correct?', 'The principal said that honesty is an important principle.', ['The principle said that honesty is an important principal.', 'The principal said that honesty is an important principal.', 'The principle said that honesty is an important principle.'], 'The head is the principal, and a rule is a principle.'),
    k(5, 'Which sentence has all the right words?', 'The weather will affect whether we play, and the effect could be a postponed game.', ['The whether will effect weather we play, and the affect could be a postponed game.', 'The weather will affect weather we play, and the affect could be a postponed game.', 'The whether will affect whether we play, and the effect could be a postponed game.'], 'Weather (rain), affect (verb), whether (if), effect (noun).'),
    k(5, 'Which sentence uses the homograph "lead" for the metal?', 'The pencil had a lead tip.', ['She will lead the way home.', 'The guide will lead the hikers.', 'The cat is on a lead.'], 'Lead (rhymes with bed) is the metal.'),
    k(5, 'Choose the sentence with the correct "lose/loose".', 'My tooth is loose, and I do not want to lose it.', ['My tooth is lose, and I do not want to loose it.', 'My tooth is loose, and I do not want to loose it.', 'My tooth is lose, and I do not want to lose it.'], 'Loose means not tight, and lose means to misplace.'),
  ],
};

// ───────────────────────── spelling patterns ─────────────────────────

const U4: Unit = {
  id: 'english-spelling-patterns',
  title: B('Spelpatrone', 'Spelling patterns and rules'),
  blurb: B('Verdubbel, laat vaar, verander: die reëls wat spelfoute voorkom.', 'Double it, drop it or change it: the rules that prevent spelling mistakes.'),
  pic: 'input-latin-lowercase',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 4, 'Spelling: patterns, rules and conventions'),
    cap('L', 5, 4, 'Spelling: word division and dictionary use'),
    cap('L', 6, 2, 'Spelling: patterns, rules and conventions'),
  ],
  pages: [
    pg(
      'Doubling and dropping',
      `Doubling the last letter: when a short word ends in one vowel plus one consonant, double the consonant before -ing, -ed, -er: run, running; big, bigger; hop, hopping; stop, stopped. Also for longer words stressed on the last syllable: begin, beginning; forget, forgetting. Do not double if the stress is not on the last syllable: visit, visiting; open, opening. And do not double when there are two vowels: wait, waiting; read, reading.\n\nDropping the silent e before an ending that starts with a vowel: make, making; hope, hoping; dance, dancing; nice, nicer. Keep the e before an ending that starts with a consonant: hopeful, lovely, movement. Keep it after c or g so that the sound stays soft: noticeable, courageous.`,
      { pic: 'input-latin-lowercase' },
    ),
    pg(
      'Y, f, o and ie',
      `Words ending in a consonant + y: change y to i before most endings: happy, happier, happiness; carry, carried. But keep y before -ing: carrying. And when a vowel comes before y, just add: play, played, plays.\n\nPlurals: f or fe often change to -ves: leaf, leaves; knife, knives; wolf, wolves. But roof, roofs; chief, chiefs.\nWords ending in o: some add -es (potato, potatoes; tomato; hero) and some add -s (photo, piano, zoo, radio).\n\nie or ei: "i before e, except after c, when the sound is ee": believe, field, achieve; but receive, ceiling, deceive. Exceptions: weird, seize, neighbour, height.`,
      { pic: 'potato' },
    ),
    pg(
      'Endings and silent letters',
      `-able or -ible: -able is added to whole words (comfort, comfortable; enjoy, enjoyable). -ible often goes with word parts that cannot stand alone (poss-ible, vis-ible, terr-ible, flex-ible). Some words just have to be learnt: sensible, responsible, reliable, incredible.\n\nSilent letters: knock, knee, know (silent k), write, wrong (silent w), gnome (silent g), island (silent s), castle (silent t), listen (silent t), half, calf (silent l), climb, lamb (silent b), honest, hour (silent h), answer (silent w), autumn, column (silent n).\n\nTricky double letters: necessary (one c, two s), separate (a rat), definitely, accommodate, occasion, embarrass.\n\nTip: look at the word, say it out loud in syllables, cover it, write it and check.`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
  ],
  asks: [
    k(1, 'What is "run" + -ing?', 'running', ['runing', 'runeing', 'runming'], 'Double the n after a short vowel.'),
    k(1, 'What is "make" + -ing?', 'making', ['makeing', 'makking', 'maiking'], 'Drop the silent e.'),
    k(1, 'What is the plural of "leaf"?', 'leaves', ['leafs', 'leafes', 'leavs'], 'f changes to -ves.'),
    k(1, 'Which word has a silent k?', 'knee', ['kind', 'kitchen', 'monkey'], 'The k is not said in knee.'),
    k(2, 'What is "happy" + -ness?', 'happiness', ['happyness', 'happieness', 'happines'], 'Change y to i before the ending.'),
    k(2, 'What is "big" + -er?', 'bigger', ['biger', 'bigeer', 'biggar'], 'Double the g.'),
    k(2, 'What is "hope" + -ful?', 'hopeful', ['hopful', 'hopefull', 'hopfull'], 'Keep the e before an ending that begins with a consonant.'),
    k(2, 'Which spelling is correct?', 'receive', ['recieve', 'receeve', 'receve'], 'i before e except after c.'),
    k(2, 'Which spelling is correct?', 'believe', ['beleive', 'belive', 'beleave'], 'i before e, not after c.'),
    k(2, 'What is the plural of "tomato"?', 'tomatoes', ['tomatos', 'tomatoe', 'tomatoies'], 'Add -es to tomato.'),
    k(3, 'What is "carry" + -ed?', 'carried', ['carryed', 'carrid', 'carreed'], 'Change y to i before -ed.'),
    k(3, 'What is "carry" + -ing?', 'carrying', ['carryeing', 'carriing', 'carrieing'], 'Keep the y before -ing.'),
    k(3, 'Which word has a silent w?', 'wrong', ['window', 'wonder', 'wagon'], 'The w is not said in wrong.'),
    k(3, 'Which is the correct plural?', 'knives', ['knifes', 'knifs', 'knivs'], 'Fe changes to -ves.'),
    k(3, 'Which spelling is correct?', 'necessary', ['neccessary', 'neccesary', 'necesary'], 'One c and two s.'),
    k(4, 'What is "begin" + -ing?', 'beginning', ['begining', 'beginnning', 'begginning'], 'The stress is on the last syllable, so double the n.'),
    k(4, 'What is "visit" + -ing?', 'visiting', ['visitting', 'visitng', 'visiteing'], 'The stress is on the first syllable, so do not double.'),
    k(4, 'Which word is spelt correctly?', 'comfortable', ['comfortible', 'comfertable', 'confortable'], 'Comfort is a whole word, so -able.'),
    k(4, 'Which word is spelt correctly?', 'possible', ['possable', 'posible', 'possibel'], 'Poss- is not a word on its own, so -ible.'),
    k(4, 'Which sentence has the correct plural? "Two ___ were on the plate."', 'potatoes', ['potatos', 'potatoies', 'potatoe'], 'Potato adds -es.'),
    k(4, 'Which word has a silent t?', 'castle', ['table', 'little', 'tiger'], 'The t is silent in castle and listen.'),
    k(5, 'Which spelling is correct?', 'noticeable', ['noticeabel', 'noticeble', 'noticible'], 'Keep the e after c to keep the soft sound.'),
    k(5, 'Which word is spelt WRONG?', 'seperate', ['separate', 'desperate', 'temperate'], 'It is separate, with "a rat" in the middle.'),
    k(5, 'Which spelling rule explains "weird" and "neighbour"?', 'They are exceptions to "i before e, except after c"', ['They follow the doubling rule', 'They follow the dropping e rule for words ending in -able', 'They follow no spelling at all'], 'There are exceptions to the i-before-e rule.'),
    k(5, 'Which plural is correct?', 'pianos', ['pianoes', 'pianoies', 'pianose'], 'Words from music such as piano and radio add only -s.'),
  ],
};

// ───────────────────────── one word for a phrase, and collocations ─────────────────────────

const U5: Unit = {
  id: 'english-word-for-phrase',
  title: B('Een woord vir ŉ frase en woorde wat saamgaan', 'One word for a phrase, and words that go together'),
  blurb: B('"ŉ Persoon wat vliegtuie bestuur" is ŉ vlieënier: kort en kragtig.', '"A person who flies planes" is a pilot: say it in one word. And learn which words partner up.'),
  pic: 'linked-paperclips',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 3, 'Vocabulary: one word for a phrase'),
    cap('L', 5, 4, 'Vocabulary development: one word for a phrase'),
    cap('L', 6, 0, 'Vocabulary development: word choice and collocations'),
  ],
  pages: [
    pg(
      'One word instead of many',
      `A long phrase can often be replaced by a single exact word. This makes writing neater.\n\nA person who flies an aeroplane: pilot.\nA person who looks after books in a library: librarian.\nA person who studies animals: zoologist.\nA doctor who treats children: paediatrician.\nA book of maps: atlas.\nA person who walks on foot: pedestrian.\nA person who lives in a place: resident.\nSomeone who speaks two languages: bilingual.\nSomething that happens every year: annual.\nSomething you can eat: edible.\nSomething that cannot be seen: invisible.\nSomeone who pays rent to live in a house: tenant.\nA person who writes books: author.`,
      { pic: 'airplane' },
    ),
    pg(
      'More word-builders',
      `Many one-word answers are built from word parts.\n\nPrefix + root: in- (not) + visible = invisible; in- + audible (can be heard) = inaudible; bi- (two) + lingual (language) = bilingual; un- + reliable.\nSuffix -ist: a person who does or studies something: pianist, scientist, biologist.\nSuffix -ology: the study of something: biology (life), zoology (animals), geology (rocks).\nSuffix -less: without: homeless, careless.\nSuffix -able/-ible: can be: edible, readable.\nSuffix -phobia: fear of: arachnophobia (fear of spiders).\n\nWhen you meet a long phrase, ask whether there is a single word that means the same.`,
      { pic: 'puzzle-piece' },
    ),
    pg(
      'Words that go together: collocations',
      `Collocations are words that naturally go together. English speakers choose some pairs and not others.\n\nDo or make? We do homework, the dishes, a favour, our best. We make a mistake, a decision, a cake, a noise, a plan.\nTake, have, give: take a photograph, have a shower, give advice, pay attention, catch a cold, keep a promise.\nHeavy rain (not strong rain), strong wind (not heavy wind), fast food, deep sleep, bitter cold, bright idea, close friend.\n\n"I did a mistake" sounds wrong, and so does "make homework". Reading widely helps you to hear which words belong together.`,
      { pic: 'link' },
    ),
  ],
  asks: [
    k(1, 'Which single word means "a person who flies an aeroplane"?', 'pilot', ['driver', 'sailor', 'doctor'], 'A pilot flies planes.'),
    k(1, 'Which word means "a book of maps"?', 'atlas', ['album', 'diary', 'novel'], 'An atlas has maps.'),
    k(1, 'Which word means "something that can be eaten"?', 'edible', ['audible', 'visible', 'flexible'], 'Edible things can be eaten.'),
    k(1, 'Which is a correct collocation?', 'make a mistake', ['do a mistake', 'take a mistake', 'put a mistake'], 'We make mistakes.'),
    k(2, 'Which word means "someone who walks on foot"?', 'pedestrian', ['hitchhiker', 'cyclist', 'driver'], 'Pedestrians walk.'),
    k(2, 'Which word means "someone who speaks two languages"?', 'bilingual', ['monolingual', 'invisible', 'annual'], 'Bi- means two.'),
    k(2, 'Which word means "happening once a year"?', 'annual', ['daily', 'weekly', 'monthly'], 'Annual is yearly.'),
    k(2, 'Which is correct? "We ___ our homework."', 'do', ['make', 'take', 'give'], 'We do homework.'),
    k(2, 'Which is correct? "She will ___ a cake for the party."', 'make', ['do', 'put', 'keep'], 'We make cakes.'),
    k(2, 'Which is the best phrase?', 'heavy rain', ['strong rain', 'big rain', 'hard rain'], 'Heavy rain is the natural pair.'),
    k(3, 'Which word means "a person who studies animals"?', 'zoologist', ['geologist', 'pianist', 'florist'], 'Zoo- is about animals.'),
    k(3, 'Which word means "cannot be heard"?', 'inaudible', ['invisible', 'incorrect', 'inedible'], 'Audible means can be heard.'),
    k(3, 'Which word means "a person who rents a house from an owner"?', 'tenant', ['neighbour', 'visitor', 'customer'], 'A tenant pays rent.'),
    k(3, 'Which collocation is correct?', 'take a photograph', ['do a photograph', 'make a photograph', 'put a photograph'], 'We take photographs.'),
    k(3, 'Which is the best phrase?', 'strong wind', ['heavy-weight wind', 'deep wind', 'hard wind'], 'Strong wind is natural.'),
    k(4, 'Which word means "a doctor for children"?', 'paediatrician', ['physiotherapist', 'surgeon', 'optician'], 'Paediatricians treat children.'),
    k(4, 'Which word means "a person who lives in a place"?', 'resident', ['president', 'tourist', 'visitor'], 'Residents live in the place.'),
    k(4, 'Which sentence is correct?', 'She paid attention to the teacher.', ['She gave attention to the teacher\'s.', 'She did attention to the teacher.', 'She made attention to the teacher.'], 'We pay attention.'),
    k(4, 'Which sentence is correct?', 'He made a decision about his future.', ['He did a decision about his future. now', 'He took a decision of his future.', 'He gave a decision at his future.'], 'We make decisions.'),
    k(4, 'The suffix -ology means...', 'the study of', ['fear of', 'without', 'able to be done'], 'Biology is the study of life.'),
    k(4, 'Which word means "fear of spiders" (arachno- = spider)?', 'arachnophobia', ['claustrophobia', 'zoology', 'aracology'], '-phobia means fear.'),
    k(5, 'Which word could replace "a person who studies rocks and the Earth"?', 'geologist', ['biologist', 'zoologist', 'pianist'], 'Geo- is Earth, and geologists study rocks.'),
    k(5, 'Which sentence uses the best collocation?', 'They kept their promise and arrived on time.', ['They held their promise and arrived on time.', 'They did their promise and arrived on time.', 'They put their promise and arrived on time.'], 'We keep promises.'),
    k(5, 'Which phrase is the best way to say "a plant that cannot be seen"?', 'an invisible plant', ['an inaudible plant', 'an inedible plant', 'an annual plant'], 'Invisible means cannot be seen.'),
    k(5, 'A learner writes "We did a plan for the holiday." What is the best correction?', 'We made a plan for the holiday.', ['We put a plan for the holiday.', 'We took a plan for the holiday.', 'We gave a plan for the holiday.'], 'We make plans.'),
  ],
};

export const UNITS_ENGLISH35: Unit[] = [U1, U2, U3, U4, U5];
