// Deep course "english" (CAPS English Home Language), units 41–50: novels and reviews, persuasion and bias,
// perfect tenses, clauses, characterisation, critical reading, figures of speech, word origins,
// advanced grammar, poetry analysis. The lesson language is English only: both fields hold the same text.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';
import { cap } from './english-helpers';

const E = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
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
type PartT = [string, number, number, string, string];
const dg = (svg: string, parts: PartT[]): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: E(name), info: E(info) })),
});

// ───────────────────────── Unit 41: novels and book reviews ─────────────────────────

const REVIEW_FRAME = `
<rect x="20" y="16" width="360" height="76" rx="14" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="20" y="112" width="360" height="76" rx="14" fill="#fff1b8" stroke="#333" stroke-width="2"/>
<rect x="20" y="208" width="360" height="76" rx="14" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<path d="M200 94 v16 M192 104 l8 8 l8 -8 M200 190 v16 M192 200 l8 8 l8 -8" fill="none" stroke="#333" stroke-width="2.5"/>
<g stroke="#8aa9bd" stroke-width="3" stroke-linecap="round"><path d="M96 40 h200 M96 56 h240 M96 72 h150"/></g>
<g stroke="#c9ad55" stroke-width="3" stroke-linecap="round"><path d="M96 136 h240 M96 152 h200 M96 168 h230"/></g>
<g stroke="#7fa65f" stroke-width="3" stroke-linecap="round"><path d="M96 232 h170 M96 248 h140 M96 264 h120"/></g>
<rect x="40" y="34" width="34" height="42" rx="3" fill="#fff" stroke="#333" stroke-width="2"/><path d="M47 46 h20 M47 56 h20 M47 66 h12" stroke="#333" stroke-width="2"/>
<circle cx="57" cy="150" r="18" fill="#fff" stroke="#333" stroke-width="2"/><path d="M48 150 h18 M57 141 v18" stroke="#333" stroke-width="2"/>
<g fill="#ffd54a" stroke="#333" stroke-width="2"><path d="M290 240 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z"/><path d="M335 240 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z"/></g>
`;

const U41: Unit = {
  id: 'english-novel-book-review',
  title: B('Romans en boekverslae', 'Novels and book reviews'),
  blurb: B('Spanning, wendings en hoe om ŉ goeie boekresensie te skryf', 'Suspense, twists, and how to write a book review that makes friends want to read'),
  pic: 'books',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 3, 'Novel extract'),
    cap('R', 5, 3, 'Novel and book review'),
    cap('W', 5, 3, 'Writing a book review'),
    cap('R', 6, 2, 'Novel: central idea and characters'),
    cap('R', 6, 3, 'Suspense and twist in a novel'),
  ],
  pages: [
    pg(
      'From short story to novel',
      `A short story is read in one sitting. A novel is much longer, so it is divided into chapters. Each chapter moves the plot forward, and many end at an exciting moment so that you keep reading.\n\nEvery novel has a central idea, the main thing the story is about, such as courage, friendship or telling the truth. The characters have feelings and problems, and the way they deal with them drives the story.\n\nA novel is told from a point of view. In first person, a character says "I". In third person, a narrator says "she" or "he".`,
      { pic: 'books' },
    ),
    pg(
      'Read a novel extract',
      `Chapter Seven: The Light in the Windmill\n\nZinhle had promised Ouma she would be back before dark. But the sun had already slipped behind the koppie, and the Karoo had turned the colour of old tea.\n\nShe was crossing the dry riverbed when she saw it: a thin yellow light, flickering inside the broken windmill. Nobody had lived there for years. Ouma had said so herself.\n\nZinhle's heart thumped like a drum. Slowly, she crept closer, her torch switched off. Through a crack in the wall she saw a pair of boots, then a hand holding a lantern.\n\nThen the hand turned, and she saw the face. It was Oom Koos, the man who had told the whole village that he was away in Beaufort West.\n\nBehind her, a twig snapped.`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      'Suspense and twist',
      `Suspense is the nervous feeling of "what will happen next?" Writers build it with slow, careful actions (she crept closer, her torch switched off), with sounds, and with danger that is only hinted at.\n\nA twist is an unexpected turn. In the extract, the twist is that the stranger is Oom Koos, who was supposed to be far away.\n\nA cliffhanger ends a chapter at the most exciting moment, with the problem not yet solved. "Behind her, a twig snapped" is a cliffhanger.`,
      { fun: 'Some novels are published one chapter at a time. Many famous stories were first read in newspapers, and readers could hardly wait for the next day.' },
    ),
    pg(
      'Writing a book review',
      `A review tells other readers what a book is like. It has three parts.\n\nContext: the title, the writer and the type of book. Description: who the story is about and what happens, without giving away the ending. Judgement: your opinion with reasons, and who you would recommend it to.\n\nExample: "The Windmill Secret is a mystery novel for young readers. It follows Zinhle, who discovers a light in a windmill that nobody uses. I loved it because the short chapters kept me turning pages and the ending surprised me. The first chapter is slow, but I would recommend it to anyone who enjoys mysteries."`,
      {
        diagram: dg(REVIEW_FRAME, [
          ['ctx', 57, 55, 'Context', 'Title, writer and type of book, for example "a mystery novel for young readers".'],
          ['desc', 57, 150, 'Description', 'Characters and the main events in a few sentences. Do not tell the ending.'],
          ['judge', 57, 246, 'Judgement', 'Your opinion with reasons: what you liked or disliked, and why.'],
          ['stars', 320, 246, 'Recommendation', 'End by saying who would enjoy the book, or give it a rating.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'What is a novel?', 'A long story that is divided into chapters', ['A short poem that is divided into verses and lines', 'A factual text that tells about real events and people', 'A play that is written to be acted on a stage'], 'A novel is a long made-up story told over many chapters.'),
    k(1, 'What is a "twist" in a story?', 'An unexpected turn of events', ['The last page of a book', 'A list of all the characters', 'A description of the setting'], 'A twist surprises the reader by changing what they expected.'),
    k(1, 'Which part of a book review gives your own opinion with reasons?', 'The judgement', ['The context', 'The description', 'The title'], 'The judgement is where the reviewer says what they think and why.'),
    k(1, 'Which of these is a cliffhanger?', 'A chapter that ends just as the hero hears a frightening noise', ['A chapter that ends with "and they all lived happily ever after"', 'A chapter that stops to list all the characters in the book', 'A chapter that begins with a long description of the weather'], 'A cliffhanger stops at an exciting moment so that the reader wants to read on.'),
    k(2, '"Zinhle\'s heart thumped like a drum." How does Zinhle feel?', 'Frightened and nervous', ['Bored and sleepy after a long day', 'Proud and calm about her work', 'Angry with Ouma for being late'], 'A thumping heart is a sign of fear or excitement.'),
    k(2, 'Which detail from the extract helps build suspense?', 'She crept closer with her torch switched off', ['Ouma had promised to bake rusks for the next morning', 'The Karoo is a large, dry region of South Africa', 'Zinhle was wearing her school shoes and a jersey'], 'Moving slowly and secretly makes the reader worry about what she will find.'),
    k(2, 'What is the twist in the extract?', 'The man in the windmill is Oom Koos, who was supposed to be away', ['Zinhle forgets the way home and has to ask for help', 'The windmill falls down while Zinhle is standing inside it', 'Ouma arrives with a big torch and sends Zinhle straight back to bed'], 'Oom Koos should have been in Beaufort West, so finding him there is unexpected.'),
    k(2, 'From which point of view is the extract told?', 'Third person: the narrator says "she" about Zinhle', ['First person: Zinhle tells the story and says "I"', 'First person: Oom Koos tells the story and says "I"', 'Second person: the narrator speaks to the reader as "you"'], 'The words "Zinhle", "she" and "her" show that an outside narrator tells the story.'),
    k(2, 'In a book review, which sentence belongs in the DESCRIPTION part?', 'It follows a girl who sees a mysterious light in a windmill.', ['I think this is the best book of the year, and you must read it.', 'The book is not suitable for people who hate mysteries.', 'I give it four stars out of five because it kept me guessing.'], 'The description tells who the story is about and what happens, without opinion.'),
    k(2, 'The writer says "the Karoo had turned the colour of old tea". What does this tell you about the time of day?', 'It is getting dark, in the evening', ['It is the middle of the day, when the sun is high', 'It is early morning, just after the sun has risen', 'It is raining heavily and the sky is grey'], 'The sun has set behind the koppie, so the light is going brown and dim.'),
    k(3, 'Why does the writer tell us that "Nobody had lived there for years. Ouma had said so herself"?', 'So that the light in the windmill seems strange and mysterious', ['So that we learn how old Ouma is and how long she has lived there', 'So that we know the windmill is for sale to new farmers', 'So that we feel sorry for the farmers who had to leave the farm'], 'If nobody should be there, a light is a mystery and the reader wonders who it is.'),
    k(3, 'Which sentence is a JUDGEMENT in a review?', 'The twist made me gasp, so I would recommend it to mystery fans.', ['The story takes place on a farm in the Karoo, in the evening.', 'It is a novel for readers aged nine to twelve, with short chapters.', 'Zinhle goes out to look for a light that she saw in the windmill.'], 'A judgement gives an opinion ("made me gasp") and a recommendation.'),
    k(3, 'Why should a reviewer NOT reveal the ending of the book?', 'It would spoil the story for people who want to read it', ['Endings are never important to the people who read books', 'Reviews must be shorter than ten words, so there is no room', 'The writer does not want the book to have an ending'], 'A review is meant to help readers decide, not to remove the surprise.'),
    k(3, 'Which statement about the extract is best supported by the text?', 'Oom Koos told the village something that is not true', ['Oom Koos is Zinhle\'s grandfather, who lives on the farm', 'Zinhle has been inside the windmill many times before', 'Ouma sent Zinhle to the windmill to find Oom Koos'], 'The text says he told everyone he was in Beaufort West, yet he is in the windmill.'),
    k(3, 'A review calls a book "gripping". What does it mean?', 'It holds your attention so that you cannot stop reading', ['It is very heavy to carry, so you must hold it with both hands', 'It is difficult to understand, so you must read it twice', 'It is very short, so you can finish it in one sitting'], '"Gripping" is an appreciation word: it takes hold of the reader.'),
    k(3, 'Which word best describes the mood of the extract?', 'Tense', ['Cheerful', 'Sleepy', 'Silly'], 'The dark, the strange light and the creeping make the reader feel tense.'),
    k(4, 'A reviewer writes only "It is good." Why is this a weak judgement?', 'It gives no reason, so readers learn nothing about the book', ['It is too long, so readers lose interest before the end', 'It gives away the ending, so readers have nothing to look forward to', 'It does not mention the writer\'s name or the title of the book'], 'A strong judgement says why: "It is good because the chapters are short and the ending surprises you."'),
    k(4, 'Which is the best improvement of "I liked the book"?', 'I liked the book because the funny dialogue made me laugh.', ['I liked the book, it was nice and I enjoyed reading it.', 'I liked the book a lot, a lot, and I would read it again.', 'I liked the book and then I read it again from beginning to end.'], 'The best version gives a specific reason that can be checked in the book.'),
    k(4, 'Why does the writer have Zinhle switch her torch off?', 'So that she stays hidden, which adds to the suspense', ['So that she can save the battery for the next morning', 'So that the windmill looks brighter against the dark sky', 'So that Oom Koos can see her face and recognise her'], 'In the dark she can creep closer unseen, but she also cannot see what is near her.'),
    k(4, 'If the same scene were told in first person by Zinhle, what would change?', 'We would read "I" and know only what Zinhle sees and thinks', ['We would be told what Oom Koos is thinking inside the windmill', 'The scene would take place at a different time of the day', 'We would no longer know her name or where she was going'], 'A first-person narrator is a character and can only report what that character knows.'),
    k(4, 'A story is told in first person by a dog. What can the reader NOT learn directly?', 'What the other characters secretly think', ['What the dog sees on its walk through the park', 'What the dog smells when it sniffs the ground', 'How the dog feels when its owner comes home'], 'A first-person narrator cannot enter other characters\' minds.'),
    k(5, 'Which sentence from the extract does the most to create a sudden shock?', 'Behind her, a twig snapped.', ['But the sun had already slipped behind the koppie.', 'Nobody had lived there for years.', 'It was Oom Koos, the man who had told the whole village that he was away.'], 'The very short sentence comes without warning and ends the chapter on the danger.'),
    k(5, 'Review A says: "Boring. I hate mysteries." Review B says: "The mystery kept me guessing, though a few chapters were slow." Which is the better review and why?', 'B, because it gives reasons and is fair to the book', ['A, because it is shorter and gets to the point quickly', 'A, because it states a strong opinion without any doubt', 'B, because it is longer and uses more difficult words'], 'A fair review explains its opinion with reasons and is balanced.'),
    k(5, 'In the extract, Zinhle sees "a pair of boots, then a hand holding a lantern" before she sees a face. Why does the writer reveal the person slowly?', 'To keep the reader guessing and make the twist stronger', ['To make the chapter longer so that the book has more pages', 'To explain what boots are made of and where they are sold', 'To show that Zinhle is much shorter than everyone around her'], 'Revealing details bit by bit builds suspense before the surprise.'),
  ],
};

// ───────────────────────── Unit 42: persuasive language, bias and stereotypes ─────────────────────────

const WORD_TEMP = `
<rect x="20" y="110" width="90" height="80" rx="10" fill="#bfe0f5" stroke="#333" stroke-width="2"/>
<rect x="110" y="110" width="90" height="80" fill="#e6efc9" stroke="#333" stroke-width="2"/>
<rect x="200" y="110" width="90" height="80" fill="#ffe0a8" stroke="#333" stroke-width="2"/>
<rect x="290" y="110" width="90" height="80" rx="10" fill="#f5a9a0" stroke="#333" stroke-width="2"/>
<path d="M30 230 h340" stroke="#333" stroke-width="3"/><path d="M360 220 l14 10 -14 10z" fill="#333" stroke="#333" stroke-width="2"/>
<circle cx="65" cy="60" r="22" fill="#fff6c7" stroke="#333" stroke-width="2"/><path d="M52 66 q13 12 26 0" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="58" cy="54" r="2.5" fill="#333"/><circle cx="72" cy="54" r="2.5" fill="#333"/>
<circle cx="335" cy="60" r="22" fill="#ffd2cc" stroke="#333" stroke-width="2"/><path d="M322 74 q13 -12 26 0" fill="none" stroke="#333" stroke-width="2.5"/><path d="M320 46 l12 5 M350 46 l-12 5" stroke="#333" stroke-width="2.5"/><circle cx="328" cy="58" r="2.5" fill="#333"/><circle cx="342" cy="58" r="2.5" fill="#333"/>
<g stroke="#333" stroke-width="2" fill="#fff"><circle cx="65" cy="150" r="9"/><circle cx="155" cy="150" r="9"/><circle cx="245" cy="150" r="9"/><circle cx="335" cy="150" r="9"/></g>
`;

const U42: Unit = {
  id: 'english-persuasive-bias',
  title: B('Oorredende taal en vooroordeel', 'Persuasive language, bias and stereotypes'),
  blurb: B('Hoe skrywers jou probeer oortuig, en hoe jy dit raaksien', 'How writers try to win you over, and how to spot the tricks'),
  pic: 'megaphone',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 4, 'Persuasive and emotive language and stereotypes'),
    cap('R', 6, 1, 'Stereotypes, hidden messages and how messages are manipulated'),
    cap('R', 6, 3, 'Stereotyping in texts'),
  ],
  pages: [
    pg(
      'How writers persuade',
      `To persuade is to try to make the reader agree or act. Persuasive writers use techniques.\n\nEmotive words stir up strong feelings (disaster, wonderful, cruel). Repetition makes a point stick. A rhetorical question is asked for effect and does not need an answer ("Who wants to be left behind?"). Exaggeration makes a thing sound bigger than it is. The bandwagon technique says "everyone is doing it" so that you join in.\n\nAlways ask: who wrote this, who is it for, and what do they want from me? That is the audience and purpose.`,
      { pic: 'megaphone' },
    ),
    pg(
      'Two letters to the editor',
      `Letter A: Dear Editor, our school day must be longer! Every single learner knows that two extra hours would change everything. Why should we rush through maths and rush through reading? Teachers could finally explain properly, and struggling learners would catch up. Everyone in Grade 6 agrees with me. Surely no sensible person wants children left behind? Yours, Palesa.\n\nLetter B: Dear Editor, a longer school day would be a disaster! Tired children cannot learn. After a full day my little brother falls asleep at the table, and nobody gets to play outside any more. Children need sport, family time and rest. Longer days would turn our school into a prison. Yours, Pieter.`,
      { pic: 'newspaper' },
    ),
    pg(
      'Fact, opinion and bias',
      `A fact can be checked and shown to be true or false: "The school day ends at 14:00." An opinion is what someone thinks or feels, and it often contains judging words such as best, terrible or boring: "Maths is the most boring subject."\n\nA writer who shows only one side is biased. Bias is not always a lie. It can be a choice of which facts to tell, which words to use and what to leave out.\n\nA stereotype is a fixed, simple idea about a whole group ("all teenagers are lazy"). It is unfair because every person is different.`,
      { fun: 'Some adverts show a famous person using a product. The company pays for this, so the message is chosen to persuade you, not to give you a balanced view.' },
    ),
    pg(
      'Words with feelings',
      `Every word has a denotation, its dictionary meaning, and often a connotation, the feelings that come with it. Thin, slim and skinny all mean "not fat", but slim sounds pleasant, thin is neutral, and skinny or bony sound unkind.\n\nWriters choose words to steer your feelings. A "determined" girl sounds admirable, a "stubborn" girl sounds annoying, yet both refuse to give up.\n\nTo make writing fair, swap emotive words for neutral ones: "The toilets are filthy and disgusting" becomes "The toilets were not clean."`,
      {
        diagram: dg(WORD_TEMP, [
          ['slim', 65, 150, 'slim', 'Warm, pleasant feeling: a compliment.'],
          ['thin', 155, 150, 'thin', 'Fairly neutral: simply describes.'],
          ['skinny', 245, 150, 'skinny', 'Slightly negative: suggests too thin.'],
          ['bony', 335, 150, 'bony', 'Strongly negative: sounds unhealthy and unkind.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'What are emotive words?', 'Words chosen to make the reader feel something strongly', ['Words that are always spelled correctly, even by experts', 'Words with exactly three syllables that rhyme in a poem', 'Words copied from a dictionary to show their meaning'], 'Words like "disaster" or "wonderful" are used to stir feelings.'),
    k(1, 'Which of these is a FACT?', 'The school bell rings at 07:50.', ['Mondays are terrible.', 'Maths is the best subject.', 'The cafeteria food is horrible.'], 'The bell time can be checked; the others are matters of opinion.'),
    k(1, 'What is a rhetorical question?', 'A question asked for effect, with no answer expected', ['A question with a very long answer that takes a page', 'A question about a poem that the teacher asks in class', 'A question that you ask your teacher when you need help'], 'It makes the reader think the answer is obvious, such as "Who wants to be left behind?"'),
    k(1, 'What is a stereotype?', 'A fixed, simple idea about a whole group of people', ['A kind of advert that is shown on television at night', 'A true fact about one single person that anyone can check', 'A long word that is difficult to spell and to pronounce'], 'Stereotypes treat all members of a group as the same, which is unfair.'),
    k(2, 'In "A longer school day would be a disaster!", which word is emotive?', 'disaster', ['school day', 'longer', 'would be'], '"Disaster" is a very strong word that makes the reader feel alarmed.'),
    k(2, 'Palesa writes: "Everyone in Grade 6 agrees with me." Which technique is this?', 'Bandwagon: suggesting that everybody agrees', ['Rhetorical question: asking something with no answer', 'Onomatopoeia: words that sound like their meaning', 'Statistics from a survey: numbers that prove her point'], 'It pressures the reader to join the majority, without proving that it is true.'),
    k(2, 'Which of these is an OPINION?', 'Rugby is the most exciting sport.', ['Rugby is played with an oval ball.', 'A rugby team has fifteen players.', 'The Springboks play in green and gold.'], '"Most exciting" is a judgement; others can disagree.'),
    k(2, '"Buy it now! It is fast! It is fresh! It is fun!" Which technique is used most?', 'Repetition of the same pattern', ['Metaphor: saying one thing is another', 'A balanced argument with two points of view', 'Personification: giving objects human feelings'], 'The same structure is repeated to make the message stick.'),
    k(2, 'What is the DENOTATION of a word?', 'Its dictionary meaning', ['The feelings people have about it', 'The way it sounds', 'The number of letters in it'], 'Denotation is the plain meaning; connotation is the feeling attached to it.'),
    k(2, 'Which word gives the warmest, most pleasant picture of a person?', 'slim', ['skinny', 'bony', 'scrawny'], 'Slim is a compliment; the other three sound unkind.'),
    k(3, 'Pieter writes that a longer day "would turn our school into a prison". What is this?', 'An exaggeration used to make the reader feel strongly', ['A statistic from a study of many schools in the province', 'A neutral fact that anyone can check in a reference book', 'A balanced opinion that shows both sides of the question'], 'A longer day is not really a prison; the writer overstates to persuade.'),
    k(3, 'Which sentence in Palesa\'s letter is a rhetorical question?', 'Surely no sensible person wants children left behind?', ['Dear Editor, I write to say that our school day must be longer!', 'Everyone in Grade 6 agrees with me, so it must be right.', 'Yours faithfully, Palesa, a learner in Grade 6.'], 'The question is not asking for information; it tries to make disagreement seem foolish.'),
    k(3, 'Why does Palesa use the words "left behind"?', 'To make readers worry about children who struggle', ['To describe a school bus that left early in the morning', 'To give the exact time of the school bell in the afternoon', 'To prove her facts with a number from a national survey'], 'The phrase is emotive: it brings up pity and worry.'),
    k(3, 'A story says: "Typical shopkeeper, greedy like all shopkeepers." Which words make this a stereotype?', 'like all shopkeepers', ['the word "story" in the title', 'the full stop at the end of it', 'the comma after "shopkeeper"'], 'It judges an entire group by one supposed trait.'),
    k(3, 'A poster says "Join the Reading Club: your imagination will thank you." Who is the audience and what is the purpose?', 'Children, to persuade them to join', ['Teachers, to give instructions on marking', 'Parents, to report on test marks', 'Shopkeepers, to sell books'], 'The poster speaks to young readers and tries to make them join.'),
    k(3, 'Which of these is a fair, balanced statement?', 'Some learners may enjoy extra sport, but others might be too tired.', ['Extra time is a wonderful idea that will help every single learner.', 'Only lazy learners would ever dislike long days at school.', 'Every learner will be miserable and exhausted for the whole year.'], 'It looks at both sides and uses neutral words.'),
    k(4, 'Pieter says his little brother falls asleep at the table after school. What kind of evidence is this?', 'One example that does not prove it for every child', ['A statistic from a national survey of many schools', 'A rule from the Department of Education on school hours', 'The expert opinion of a doctor who studies children'], 'One case shows what can happen but does not prove it is true for everyone.'),
    k(4, 'Which sentence is the most neutral version of "The disgusting, filthy toilets are a disgrace"?', 'The toilets were not clean.', ['The toilets were a nightmare.', 'The toilets were vile.', 'Nobody should ever use those toilets.'], 'Neutral writing states what is the case without strong feelings.'),
    k(4, 'Which advert uses the bandwagon technique?', 'Join the thousands who already love Mzansi Juice!', ['Mzansi Juice is made from oranges grown in Limpopo.', 'Mzansi Juice costs R18 a bottle at most shops.', 'Mzansi Juice is sold in two sizes, small and large.'], 'It tries to make you buy because many others do.'),
    k(4, 'Why should you ask "Who wrote this and why?" before you believe a text?', 'The writer may show only one side to get what they want', ['Because all writers lie in everything that they write', 'Because texts that have a name on them are always wrong', 'Because opinions are never allowed in a newspaper or book'], 'Knowing the writer\'s purpose helps you spot bias.'),
    k(4, 'Two adverts describe the same house: "cosy" and "cramped". What is the difference?', 'Cosy has a pleasant connotation, cramped an unpleasant one', ['Cosy is a fact and cramped is only an opinion about it', 'They have opposite dictionary meanings for the size of the house', 'Only one of them is a real English word in the dictionary'], 'Both point to a small space, but the feelings attached differ.'),
    k(5, 'A speaker says: "Everyone knows that the Springboks are the best team in the world." Why is this still an OPINION?', '"Best" is a judgement, and "everyone knows" proves nothing', ['Because it mentions the Springboks and not any other team', 'Because it is written as one sentence ending with a full stop', 'Because it contains the word "world", which is a big place'], 'Even a confident-sounding statement is an opinion if it cannot be checked.'),
    k(5, 'What do Palesa\'s and Pieter\'s letters have in common?', 'Both use exaggeration and emotive words to persuade', ['Both give statistics from a survey of many schools', 'Both are balanced and fair to the other side of the argument', 'Both avoid strong feelings and stick to the facts'], 'Palesa says "every single learner"; Pieter says "disaster" and "prison".'),
    k(5, 'Anele thinks: "She\'s from a rich suburb, so Chloe must be a snob." Later Chloe shares her lunch. What does this show?', 'The stereotype was wrong, because every person is different', ['Everyone from a rich suburb is generous and kind to every person', 'Chloe was only pretending to be kind to impress Anele', 'Stereotypes are usually correct about people from a place'], 'Judging a person by a group is unfair; Chloe\'s actions show who she is.'),
  ],
};

// ───────────────────────── Unit 43: perfect tenses ─────────────────────────

const PERFECT_TIMELINE = `
<path d="M20 170 H378" stroke="#333" stroke-width="4"/><path d="M366 158 l16 12 -16 12z" fill="#333"/>
<rect x="60" y="120" width="34" height="34" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="128" y="120" width="34" height="34" rx="6" fill="#bfe3b4" stroke="#333" stroke-width="2"/>
<circle cx="210" cy="170" r="15" fill="#ffd54a" stroke="#333" stroke-width="3"/>
<rect x="300" y="120" width="34" height="34" rx="6" fill="#f6c3d1" stroke="#333" stroke-width="2"/>
<path d="M94 106 q17 -34 34 0" fill="none" stroke="#333" stroke-width="2.5"/><path d="M122 98 l8 8 -12 2z" fill="#333"/>
<path d="M95 200 q60 40 115 0" fill="none" stroke="#333" stroke-width="2.5" stroke-dasharray="6 5"/>
<path d="M230 200 q50 40 85 0" fill="none" stroke="#333" stroke-width="2.5" stroke-dasharray="6 5"/>
<g stroke="#333" stroke-width="2"><path d="M77 170 v10 M145 170 v10 M317 170 v10"/></g>
`;

const U43: Unit = {
  id: 'english-perfect-tenses',
  title: B('Voltooide tye', 'Perfect tenses'),
  blurb: B('Het, het gehad, sal gedoen het: tyd en volgorde in werkwoorde', 'Have, had, will have: showing which thing happened before which'),
  pic: 'hourglass-not-done',
  ages: ['9-11'],
  caps: [
    cap('L', 6, 2, 'Present perfect tense'),
    cap('L', 6, 3, 'Past perfect and future perfect tenses'),
  ],
  pages: [
    pg(
      'The present perfect',
      `The present perfect is made with have or has and the past participle of the verb: I have finished, she has seen. It links the past to the present.\n\nUse it for something that has just happened or has a result now (She has just left), for experience up to now (Have you ever eaten biltong?) and for something that began in the past and still continues (I have lived here for ten years).\n\nSignal words: already, yet, just, ever, never, for (a length of time: for three weeks) and since (a starting point: since 2019).`,
      { pic: 'hourglass-not-done' },
    ),
    pg(
      'The past perfect',
      `The past perfect is made with had and the past participle: she had finished, we had left. It shows an action that happened BEFORE another action in the past.\n\nRead this short account:\n\nLindiwe reached the stadium at nine o'clock, but the junior race had already started. She had overslept because her alarm had not rung. By the time she found a seat, the winner had crossed the line. "I have never been so late!" she sighed. "By next Saturday I will have bought a new alarm clock."\n\nThe race started first, then she arrived. Had makes the order clear.`,
      { pic: 'clipboard' },
    ),
    pg(
      'The future perfect and irregular verbs',
      `The future perfect is made with will have and the past participle: By Friday I will have finished my project. It looks back from a point in the future and says the action will be complete by then.\n\nRegular verbs add -ed (walked, walked). Irregular verbs change: do, did, done; see, saw, seen; go, went, gone; write, wrote, written; eat, ate, eaten; begin, began, begun. You must learn these.\n\nWatch out: do not use the present perfect with a finished time such as yesterday or last June. Say "I saw him yesterday", not "I have seen him yesterday".`,
      {
        diagram: dg(PERFECT_TIMELINE, [
          ['early', 77, 137, 'Earlier past event', 'The past perfect (had + past participle): this happened first, for example "the race had started".'],
          ['later', 145, 137, 'Later past event', 'The simple past: this happened second, for example "Lindiwe arrived".'],
          ['now', 210, 170, 'Now', 'The present perfect (have/has + past participle) connects the past with now: "I have never been so late."'],
          ['future', 317, 137, 'Future deadline', 'The future perfect (will have + past participle): complete by that time, "By Saturday I will have bought a clock."'],
        ]),
      },
    ),
    pg(
      'Choosing the right tense',
      `Ask two questions. First: is the time finished, or does it reach up to now? "I lived in Cape Town in 2015" is finished. "I have lived in Cape Town since 2015" reaches now. Second: if two past things happened, which was first? Put had on the earlier one.\n\nFor or since? For goes with a length (for two weeks, for an hour). Since goes with a starting point (since Monday, since 2019).\n\nThe word had can also be a normal verb meaning "ate" or "owned": I had a sandwich. It is only the past perfect when it is followed by a past participle: I had finished.`,
      { fun: 'The word "perfect" in these tenses comes from a Latin word meaning "completed", because the action is seen as complete.' },
    ),
  ],
  asks: [
    k(1, 'How is the present perfect formed?', 'have or has + past participle', ['will + infinitive, as in "will go"', 'had been + -ing, as in "had been going"', 'am or is + -ing, as in "is going"'], 'Example: She has finished.'),
    k(1, 'What is the past participle of "write"?', 'written', ['wrote', 'writed', 'writing'], 'The forms are write, wrote, written.'),
    k(1, 'In "I have lived here for ten years", which tense is used?', 'Present perfect', ['Simple past tense', 'Past perfect tense', 'Future perfect tense'], 'The structure have + lived is the present perfect.'),
    k(1, 'Choose the word that fits: "I have lived in Gqeberha ___ 2019."', 'since', ['for', 'ago', 'during'], '"Since" is used with a starting point in time.'),
    k(2, 'Choose the correct word: "Thabo ___ already eaten his lunch."', 'has', ['have', 'had been', 'will'], 'Thabo is singular, so the present perfect needs has.'),
    k(2, '"When we arrived, the bus had left." Which happened first?', 'The bus left', ['We arrived', 'They happened at the same moment', 'We cannot tell'], 'The past perfect (had left) is the earlier action.'),
    k(2, 'Which sentence is in the past perfect?', 'He had finished the book.', ['He has finished the book.', 'He finished the book.', 'He will finish the book.'], 'Past perfect = had + past participle.'),
    k(2, 'What does the future perfect show?', 'An action that will be finished by a set time in the future', ['An action that is happening right now, at this very moment in time', 'An action that finished a long time ago in the past', 'An action that happens every day, at the same time'], '"By Friday I will have finished" means finished before or by Friday.'),
    k(2, 'Choose the correct word: "Zodwa has lived in Cape Town ___ three years."', 'for', ['since', 'at', 'from'], '"For" is used with a length of time.'),
    k(2, 'Choose the correct form: "He has ___ to Durban." (go)', 'gone', ['went', 'goed', 'going'], 'The past participle of go is gone.'),
    k(3, 'Choose the correct form: "By the time the guests arrived, Mama ___ the cake."', 'had baked', ['has baked', 'will have baked', 'bakes'], 'Baking was finished before the guests arrived: past perfect.'),
    k(3, 'Which sentence is correct?', 'I saw him yesterday.', ['I have seen him yesterday.', 'I had seen him yesterday.', 'I will have seen him yesterday.'], 'Present perfect cannot be used with a finished time word like yesterday.'),
    k(3, 'Choose the correct form: "By December the farmer ___ all the maize."', 'will have harvested', ['has already harvested', 'harvests every year', 'had harvested'], 'December is in the future, so use the future perfect.'),
    k(3, 'Why does the account say "She had overslept" instead of "She overslept"?', 'To show that oversleeping happened before she arrived', ['To show that she is still asleep as the story is told', 'To show that it will only happen again tomorrow morning', 'To make the sentence shorter and easier to pronounce'], 'Had marks the earlier event in the past.'),
    k(3, 'What does "ever" mean in "Have you ever eaten biltong?"', 'At any time in your life up to now', ['Every day of the week, without a break', 'Tomorrow, or any other day in the future', 'Only on Saturdays, when the shops are open'], 'Ever asks about experience at any point so far.'),
    k(3, 'Which tense is "They will have left by noon"?', 'Future perfect', ['Present perfect', 'Past perfect', 'Simple future'], 'Will have + past participle is the future perfect.'),
    k(4, 'Choose the best form: "Thabo played soccer because he ___ his homework."', 'had finished', ['has finished', 'will have finished', 'is finishing'], 'The homework was done before he played, so use the past perfect.'),
    k(4, '"Before the match started, the referee had checked the field." Which happened first?', 'The referee checked the field', ['The match started, then the field was checked', 'They happened at exactly the same time', 'The match ended with a final whistle'], 'Had checked is the earlier past action.'),
    k(4, 'Which is the correct way to fix "By next year, I have finished school"?', 'By next year, I will have finished school.', ['By next year, I had finished school.', 'By next year, I finished school three years ago.', 'By next year, I am going to finished school.'], 'A deadline in the future needs the future perfect.'),
    k(4, 'Which sentence shows a result that is still true now?', 'Mpho has lost his key, so he cannot get in.', ['Mpho lost his key last week and found it.', 'Mpho had lost his key before he found it.', 'Mpho will lose his key if he is not careful.'], 'The present perfect links an earlier action to its present result.'),
    k(4, 'It is 2026. Zodwa moved to Gqeberha in 2021. Which sentence is correct?', 'She has lived there for five years.', ['She has lived there since five years.', 'She lived there for five years now.', 'She had lived there for five years now.'], 'A length of time (five years) takes for; a starting point (2021) would take since.'),
    k(5, 'Which sentence tells you that Sam still lives in Soweto?', 'Sam has lived in Soweto for ten years.', ['Sam lived in Soweto for ten years.', 'Sam had lived in Soweto for ten years.', 'Sam will live in Soweto for ten years.'], 'The present perfect continues up to now; the simple past is finished.'),
    k(5, 'In which sentence is "had" NOT part of the past perfect?', 'I had a sandwich for lunch.', ['She had finished her work before supper.', 'They had already left when we arrived.', 'He had never seen snow until that day.'], 'In "had a sandwich" the verb had means "ate" on its own; it is not a helping verb.'),
    k(5, 'Mia says: "I have been to the Kruger Park twice." Her brother says: "I went to the Kruger Park last June." Why can he NOT say "I have gone to the Kruger Park last June"?', 'It cannot be used with a finished time such as "last June"', ['Because the Kruger Park is not a real place in South Africa today', 'Because "gone" is not a verb in the English language', 'Because June is in the future, not in the past'], 'With a definite past time use the simple past.'),
  ],
};

// ───────────────────────── Unit 44: clauses ─────────────────────────

const CLAUSE_BLOCKS = `
<rect x="20" y="30" width="360" height="60" rx="12" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="20" y="110" width="170" height="60" rx="12" fill="#fff1b8" stroke="#333" stroke-width="2"/>
<rect x="210" y="110" width="170" height="60" rx="12" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="20" y="190" width="360" height="60" rx="12" fill="#f6c3d1" stroke="#333" stroke-width="2"/>
<g stroke="#5b8fb0" stroke-width="3" stroke-linecap="round"><path d="M40 50 h210 M40 70 h290"/></g>
<g stroke="#c9ad55" stroke-width="3" stroke-linecap="round"><path d="M40 130 h110 M40 150 h80"/></g>
<g stroke="#7fa65f" stroke-width="3" stroke-linecap="round"><path d="M230 130 h110 M230 150 h90"/></g>
<g stroke="#c4708a" stroke-width="3" stroke-linecap="round"><path d="M40 210 h200 M40 230 h260"/></g>
<path d="M200 92 v16 M105 92 v16 M295 92 v16 M200 172 v16" stroke="#333" stroke-width="2"/>
`;

const U44: Unit = {
  id: 'english-clauses',
  title: B('Bysinne', 'Clauses: main, dependent, adverbial, adjectival, noun'),
  blurb: B('Breek sinne in hul dele en sien hoe elke deel werk doen', 'Break sentences into their parts and see the job each part does'),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 4, 'Main and dependent clauses'),
    cap('L', 5, 4, 'Noun clauses and verb clauses'),
    cap('L', 6, 4, 'Noun phrases and clauses; verb phrases and clauses'),
  ],
  pages: [
    pg(
      'Clauses and phrases',
      `A clause is a group of words with its own subject and verb: the learners ran. A phrase does not have its own subject and verb: after the game, in the garden, the old red bus.\n\nA main clause makes sense on its own (the learners ran). A dependent clause, also called a subordinate clause, cannot stand alone because it begins with a word such as because, when, although, if, who or which and leaves us waiting for more (because the bell had rung).\n\nA sentence is made when a main clause is joined to a dependent clause: The learners ran because the bell had rung.`,
      { pic: 'puzzle-piece' },
    ),
    pg(
      'What jobs do dependent clauses do?',
      `An adverbial clause tells when, why, how or under what condition something happens: when we reached Durban, because Dad wanted to avoid traffic, if it rains.\n\nAn adjectival clause describes a noun and often begins with who, which, that or whose: the boy who won the race, the sea, which was warm and blue.\n\nA noun clause does the job of a noun. It can be the subject or object: What we saw was amazing. Mom said that we should stay quiet. (Said what? That we should stay quiet.)`,
    ),
    pg(
      'Find the clauses',
      `We left Johannesburg before the sun came up because Dad wanted to avoid the traffic. When we reached Durban, the sea, which was warm and blue, made us all cheer. What I loved most was the smell of the salty air.\n\nLater that week we drove north to Phalaborwa, where we saw elephants that were walking across the road. Mom said that we should stay quiet.\n\nIn each sentence you can find one main clause. The rest are dependent clauses, and you can say whether each is adverbial, adjectival or noun.`,
      {
        pic: 'elephant',
        diagram: dg(CLAUSE_BLOCKS, [
          ['main', 105, 60, 'Main clause', 'The part that can stand alone: "We left Johannesburg before sunrise".'],
          ['adv', 105, 140, 'Adverbial clause', 'Tells when, why, how or if: "because Dad wanted to avoid the traffic".'],
          ['adj', 295, 140, 'Adjectival clause', 'Describes a noun: "which was warm and blue" describes the sea.'],
          ['noun', 110, 220, 'Noun clause', 'Acts like a noun: "that we should stay quiet" tells what Mom said.'],
        ]),
      },
    ),
    pg(
      'How to find the clauses',
      `Find the verbs. Each verb, with its subject, belongs to one clause. In "I know that you are tired because you did not sleep" the verbs are know, are and did sleep, so there are three clauses.\n\nNext, find the main clause: the one that can stand alone. Cover the others with your hand. If what is left is a full sentence, that is the main clause.\n\nFinally ask what each dependent clause does. Does it say when, why or if (adverbial)? Does it describe a noun (adjectival)? Does it answer "what?" (noun)?`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
  ],
  asks: [
    k(1, 'What does a clause always have?', 'Its own subject and verb', ['Only a noun and a full stop', 'A question mark at the end', 'More than ten words in a row'], 'A clause is a group of words built around a subject and a verb.'),
    k(1, 'What is a main clause?', 'A clause that makes sense on its own', ['A clause that begins with the word because', 'A group of words that has no verb in it', 'The longest part of any sentence you read'], 'A main clause is independent and can stand alone as a sentence.'),
    k(1, 'Which is a dependent clause?', 'because it was raining', ['We stayed inside all day', 'The rain on the roof', 'Thandi opened the front door'], 'It has a subject (it) and verb (was raining) but cannot stand alone.'),
    k(1, 'Which of these is a PHRASE and not a clause?', 'in the garden', ['the dog barked', 'when the bell rang', 'she was singing'], 'It has no subject and verb of its own.'),
    k(2, 'Which word usually begins an adverbial clause?', 'although', ['whoever', 'whose', 'whichever'], 'Although (and because, when, if) begin adverbial clauses; who, whose, which usually begin adjectival clauses.'),
    k(2, 'In "We waited until the bus arrived", what kind of clause is "until the bus arrived"?', 'Adverbial clause (it tells when)', ['Adjectival clause (it describes a noun)', 'Noun clause (it names a thing)', 'Main clause (it stands alone)'], 'It answers the question "until when?"'),
    k(2, 'In "the boy who won the race", what kind of clause is "who won the race"?', 'Adjectival clause', ['Adverbial clause of time', 'Noun clause as object', 'Main clause of the sentence'], 'It describes the noun boy.'),
    k(2, 'Which is a clause and not just a phrase?', 'after the game ended', ['after the final whistle', 'before the long lunch', 'on the green field'], '"The game ended" supplies a subject and a verb.'),
    k(2, 'What is the main clause in "When the bell rang, the learners ran outside"?', 'the learners ran outside', ['When the school bell rang', 'the bell rang', 'When the bell rang, the learners'], 'The other clause begins with when and cannot stand alone.'),
    k(2, 'In "What we saw was amazing", what is the noun clause?', 'What we saw', ['was amazing', 'What we saw was', 'saw was amazing'], 'It acts as the subject of the sentence: "What we saw" is the thing that was amazing.'),
    k(3, 'Which sentence contains an adjectival clause?', 'The town that we visited was small.', ['We visited the old town after school.', 'Visiting the town on Friday was fun.', 'The town was small and very quiet.'], '"That we visited" describes the noun town.'),
    k(3, 'Which dependent clause answers the question WHY?', 'because Dad wanted to avoid the traffic', ['when we finally reached the coast at Durban', 'which was warm and blue in summer', 'that we should stay quiet in the car'], 'Because answers why they left early.'),
    k(3, 'In "The dog, which was very old, slept all day", which part could be removed and still leave a complete sentence?', 'which was very old', ['The dog slept all day', 'slept all day', 'The dog, which was'], 'The adjectival clause only adds information; the main clause remains.'),
    k(3, 'What does the clause "which was warm and blue" tell us?', 'What the sea was like', ['When we reached Durban', 'Why Dad woke early', 'Where the elephants were'], 'It describes the noun sea.'),
    k(3, 'How many clauses are in "She sang and he danced"?', 'Two', ['One', 'Three', 'Four'], 'She sang and he danced each have their own subject and verb.'),
    k(3, 'In "Mom said that we should stay quiet", what is "that we should stay quiet"?', 'A noun clause that tells what Mom said', ['An adverbial clause of time that says when', 'An adjectival clause that describes Mom', 'A main clause that stands on its own'], 'It answers "Mom said what?", so it acts like a noun (the object).'),
    k(4, 'In "I will go if it stops raining", what kind of clause is "if it stops raining"?', 'An adverbial clause of condition', ['An adjectival clause that describes rain', 'A noun clause that names the thing', 'A main clause that can stand alone'], 'It tells under which condition the action will happen.'),
    k(4, 'Which sentence contains a noun clause?', 'Whoever finishes first can leave.', ['The boy who finished first left early.', 'He left the room after he finished.', 'He finished first and then he left.'], '"Whoever finishes first" acts as the subject of the sentence.'),
    k(4, 'Which group of words is NOT a clause?', 'under the old jacaranda tree', ['the old tree fell down in the wind', 'when the strong wind blew', 'which grew by the dusty road'], 'It has no verb, so it is a prepositional phrase.'),
    k(4, 'How many clauses are in "I know that you are tired because you did not sleep"?', 'Three clauses', ['Four separate clauses', 'Two clauses only', 'One long clause'], 'I know / that you are tired / because you did not sleep.'),
    k(4, 'In "My cousin, who lives next door, plays soccer", which noun does the clause "who lives next door" describe?', 'cousin', ['soccer', 'door', 'plays'], 'Who refers back to cousin.'),
    k(5, 'Which description of "When we arrived, we saw the lions that were sleeping under the tree" is correct?', 'Main: we saw the lions; adverbial: when we arrived; adjectival: that were sleeping under the tree', ['Main clause: when we arrived; adverbial: that were sleeping under the tree; noun: we saw the lions', 'Main clause: that were sleeping under the tree; adjectival: we saw the lions; noun: when we arrived', 'Two clauses: "when we arrived" and "we saw the lions that were sleeping under the tree"'], 'The main clause makes sense alone; the other two depend on it.'),
    k(5, 'Why is "Because it rained" NOT a complete sentence?', 'It cannot stand alone: it depends on a main clause', ['It has no verb in it, so it cannot be a sentence', 'It is too short, because sentences need five words', 'It does not begin with a capital letter as it should'], 'Because makes it dependent: the thought is unfinished.'),
    k(5, 'In "I wonder whether the rain will stop", what is "whether the rain will stop"?', 'A noun clause: it tells what I wonder', ['An adverbial clause of time: it tells when', 'An adjectival clause that describes the rain', 'A phrase that does not have a verb in it'], 'It answers "I wonder what?", so it acts as a noun.'),
  ],
};

// ───────────────────────── Unit 45: characterisation ─────────────────────────

const CHARACTER_WEB = `
<g stroke="#333" stroke-width="2.5"><path d="M200 150 L80 70 M200 150 L320 70 M200 150 L80 235 M200 150 L320 235"/></g>
<ellipse cx="200" cy="150" rx="55" ry="40" fill="#fff1b8" stroke="#333" stroke-width="3"/>
<circle cx="200" cy="140" r="14" fill="#ffd9b0" stroke="#333" stroke-width="2"/><path d="M180 175 q20 -26 40 0z" fill="#9ec9ee" stroke="#333" stroke-width="2"/>
<ellipse cx="80" cy="70" rx="55" ry="32" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<ellipse cx="320" cy="70" rx="55" ry="32" fill="#f6c3d1" stroke="#333" stroke-width="2"/>
<ellipse cx="80" cy="235" rx="55" ry="32" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<ellipse cx="320" cy="235" rx="55" ry="32" fill="#e4d4f5" stroke="#333" stroke-width="2"/>
<g stroke="#999" stroke-width="3" stroke-linecap="round"><path d="M50 66 h60 M55 80 h40 M290 66 h60 M295 80 h40 M50 231 h60 M55 245 h40 M290 231 h60 M295 245 h40"/></g>
`;

const U45: Unit = {
  id: 'english-characterisation',
  title: B('Karakterbeskrywing', 'Characterisation and character sketches'),
  blurb: B('Hoe skrywers vir jou wys wie ŉ karakter regtig is', 'How writers show you who a character really is, without just saying so'),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    cap('W', 4, 4, 'Writing a character sketch'),
    cap('R', 5, 0, 'Descriptions of characters'),
    cap('W', 6, 3, 'Writing a character sketch'),
  ],
  pages: [
    pg(
      'How we get to know a character',
      `Characterisation is how a writer shows us what a character is like. There are five main ways: what the character says, what they do, what they think, what they look like, and how others react to them.\n\nA trait is a part of someone's personality, such as brave, selfish, curious or kind. Appearance (tall, grey hair) is not a trait.\n\nGood writers show traits instead of telling. "Anna was selfish" tells. "Anna ate the last rusk without offering the others" shows. We call the words that prove a trait evidence.`,
      { pic: 'performing-arts' },
    ),
    pg(
      'Read: the shopkeeper',
      `Mr Naidoo straightened the tins on the shelf for the third time that morning. Every label had to face forward, and the bread had to be exactly in line with the milk. "No fingerprints on the glass, please," he told the boys at the door, tapping the window with his pen.\n\nThen a little girl came in with a handful of coins. "I need bread," she whispered, "but I only have four rand." Mr Naidoo frowned and counted the coins slowly. The bread cost nine rand.\n\n"Hmm. Today the bread is on special," he muttered, though no sign said so. He wrapped the loaf, added a packet of biscuits, and pushed it across the counter. "And do not tell the others," he said gruffly. "They will want one too."\n\nAs she left, he went back to his tins, but he was smiling.`,
      { pic: 'convenience-store' },
    ),
    pg(
      'Evidence, change and mood',
      `To describe a trait, find evidence. Mr Naidoo straightens tins for the third time (fussy, neat). He adds biscuits and invents a "special" (kind, generous, tactful). He speaks gruffly but smiles when nobody sees (his tough manner hides a soft heart).\n\nA round character has several traits and may change during the story. A flat character has one simple trait and stays the same.\n\nMood is the feeling the reader gets from a text. The story of Mr Naidoo has a warm, heart-warming mood.`,
      {
        diagram: dg(CHARACTER_WEB, [
          ['centre', 200, 150, 'Mr Naidoo', 'The character at the centre. Each bubble around him is a trait with evidence from the story.'],
          ['fussy', 80, 70, 'Fussy', 'Evidence: he straightens the tins for the third time and warns the boys about fingerprints.'],
          ['kind', 320, 70, 'Kind and generous', 'Evidence: he gives the girl bread and adds biscuits, though she cannot pay.'],
          ['tactful', 80, 235, 'Tactful', 'Evidence: he pretends the bread is "on special" so that she is not embarrassed.'],
          ['gruff', 320, 235, 'Gruff outside, soft inside', 'Evidence: he speaks "gruffly" but is smiling when she leaves.'],
        ]),
      },
    ),
    pg(
      'Setting, mood and change',
      `A character does not live in empty space. The setting, the time and place, can shape what a character does. A girl alone in a dark, empty house behaves differently from the same girl at a noisy taxi rank.\n\nTone is the writer's attitude; mood is the feeling the reader gets. The same character can seem comic in one story and frightening in another because of the words around them.\n\nWatch for change. If a character starts selfish and ends generous, the story is partly about how and why that change happens. The writer shows the change through new actions, not just by telling us.`,
      { pic: 'detective' },
    ),
  ],
  asks: [
    k(1, 'What is characterisation?', 'How a writer shows what a character is like', ['The place and time where the story happens', 'The ending of a story, where the problem is solved', 'The title that a writer gives to a story'], 'Characterisation is the way the writer builds up a character.'),
    k(1, 'Which of these is a character TRAIT?', 'brave', ['tall', 'wearing a hat', 'twelve years old'], 'A trait is part of a personality; the others are appearance or facts.'),
    k(1, 'Which is one way a writer shows character?', 'By what the character says and does', ['By the number of chapters in the book', 'By the price of the book in the shop', 'By the colour of the cover and the font'], 'Speech and actions reveal who a person is.'),
    k(1, 'What is "evidence" in a character sketch?', 'Words or actions from the text that prove a trait', ['A picture on the cover that shows the main hero', 'The writer\'s name printed on the title page', 'A guess that a friend makes without reading the book'], 'Evidence is what the text shows, not just what we think.'),
    k(2, 'Mr Naidoo straightens the tins for the third time. Which trait does this show?', 'Fussy and neat', ['Lazy and slow', 'Careless and messy', 'Shy and quiet'], 'Repeating a task to get things exactly right shows fussiness.'),
    k(2, 'He adds a packet of biscuits to the girl\'s bread. What does this show?', 'He is kind and generous', ['He is greedy and selfish', 'He is forgetful and muddled', 'He is angry and impatient'], 'He gives more than she paid for.'),
    k(2, 'The story says he spoke "gruffly". How did he speak?', 'In a rough, rather unfriendly voice', ['In a very soft, shy, nervous voice', 'In a loud, cheerful, laughing voice', 'In a slow, yawning, sleepy voice'], 'Gruff means rough and low.'),
    k(2, 'Which of these describes APPEARANCE and not a trait?', 'tall with grey hair', ['generous and kind-hearted', 'fussy about small things', 'tactful and polite'], 'What someone looks like is appearance; traits describe personality.'),
    k(2, '"As she left, he was smiling." What does this suggest?', 'He is pleased that he helped her', ['He wants her to come back and pay', 'He is laughing at her', 'He is thinking about tins'], 'The smile shows what he feels inside.'),
    k(2, 'In a character web, what do the bubbles around the centre show?', 'The character\'s traits, with evidence', ['The names of all the chapters in order', 'The writer\'s family and where they live', 'The setting of the story and its time'], 'Each bubble names a trait and the proof for it.'),
    k(3, 'Which detail is the best evidence that Mr Naidoo is generous?', 'He added biscuits and pushed the bag across the counter.', ['He tapped the window with his pen while he waited.', 'He counted the coins slowly, one by one, on the counter.', 'He frowned and looked at the girl over his glasses.'], 'Generosity is giving more than is expected.'),
    k(3, 'Why does Mr Naidoo say the bread is "on special" when no sign says so?', 'To help the girl without making her feel embarrassed', ['Because he wants to sell more bread before the shop closes', 'Because he made a mistake and forgot to put up the sign', 'Because he cannot read the price printed on the loaf'], 'He gives her a reason to accept the bread with her pride intact.'),
    k(3, 'Why does the writer show him smiling at the end?', 'To show that he is kinder than he lets others see', ['To show that the shop is full of happy customers today', 'To show that he dislikes children and wants them gone', 'To show that it is early morning and the shop just opened'], 'The smile shows his real feeling.'),
    k(3, 'What is a ROUND character?', 'A character with several traits who may change', ['A character who appears only in the first chapter', 'A character who never speaks in the whole story', 'A character with a round face and glasses'], 'Round characters are complex, like real people.'),
    k(3, 'Mr Naidoo seems strict but he is kind. What does this teach us?', 'People can seem different outside from who they are inside', ['Shopkeepers are always kind to every child who walks into the shop', 'Strict people are never kind to anybody, not even when they try', 'The first impression of a person is always the right one'], 'A character\'s actions can show more than his manner.'),
    k(3, 'Sipho gave his seat to an old woman on the taxi and carried her bag. Which trait does this show?', 'Considerate', ['Selfish and rude', 'Lazy and bored', 'Careless and hasty'], 'He thinks of other people\'s needs.'),
    k(4, 'Zodwa checks her answers three times and rubs out every small mistake. Which trait fits best?', 'Careful and perfectionist', ['Careless and always in a hurry', 'Impatient and quick to give up', 'Forgetful and rather lazy'], 'Checking and correcting small errors shows a need to get it exactly right.'),
    k(4, 'At the start Lwazi never shared his sweets; at the end he gave them all away. What has happened?', 'Lwazi has changed and become generous', ['Lwazi has stayed exactly the same person', 'Lwazi has become forgetful and silly', 'Lwazi has lost all of his sweets by accident'], 'A round character can develop during a story.'),
    k(4, 'Which sentence TELLS instead of showing?', 'Anna was selfish.', ['Anna ate the last rusk without offering the others.', 'Anna kept her sister\'s pencil in her own bag.', 'Anna turned away when her friend asked for help.'], 'It names the trait directly; the others show it through actions.'),
    k(4, 'Why do writers often prefer "showing" to "telling"?', 'Readers work out the trait themselves, which convinces them', ['It makes the whole story shorter and quicker to read aloud', 'It avoids difficult verbs, so the sentences are much simpler', 'It means the character does not have any real feelings'], 'Evidence in actions is more vivid and believable.'),
    k(4, 'Thandi ran to call for help. Pieter stood still and filmed the accident. Which statement is best supported?', 'Thandi acted to help, while Pieter did not', ['Pieter is braver than Thandi because he stood still', 'Both of them helped, each in a different way', 'Thandi did not even notice that there was an accident'], 'Their actions are the evidence.'),
    k(5, 'A boy laughs loudly at others\' mistakes but panics when he makes one himself. Which inference is best?', 'He is harsh on others but cannot accept his own mistakes', ['He is a very patient person who forgives mistakes easily', 'He never makes any mistakes, which is why he laughs at others', 'He enjoys being laughed at by the other children'], 'His behaviour contradicts itself; the evidence supports an unfair double standard.'),
    k(5, 'Why might the writer have Mr Naidoo frown before helping the girl?', 'To create a contrast that makes the kind act a surprise', ['To show that he does not want to sell any bread to children', 'To show that he does not understand how rand coins work', 'To show that the shop is very cold in winter'], 'The frown suggests a refusal, so the generosity is more surprising.'),
    k(5, 'Which word best describes the MOOD of the shopkeeper story?', 'Heart-warming', ['Terrifying and tense', 'Mysterious and eerie', 'Gloomy and sad'], 'Mood is the feeling the reader gets; a kind act in secret feels warm.'),
    k(5, 'A character is described only as "the grumpy neighbour", who appears once and never changes. What kind of character is this?', 'A flat character', ['A round character', 'The narrator', 'The main character'], 'A character with one trait that never changes is flat.'),
  ],
};

// ───────────────────────── Unit 46: critical reading ─────────────────────────

const CAUSE_CHAIN = `
<rect x="130" y="14" width="140" height="48" rx="10" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="130" y="86" width="140" height="48" rx="10" fill="#e6efc9" stroke="#333" stroke-width="2"/>
<rect x="130" y="158" width="140" height="48" rx="10" fill="#ffe0a8" stroke="#333" stroke-width="2"/>
<rect x="130" y="230" width="140" height="48" rx="10" fill="#f5a9a0" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="3" fill="#333"><path d="M200 64 v18 M200 136 v18 M200 208 v18" fill="none"/><path d="M192 78 l8 10 8 -10z M192 150 l8 10 8 -10z M192 222 l8 10 8 -10z"/></g>
<g stroke="#8aa9bd" stroke-width="3" stroke-linecap="round"><path d="M150 38 h100"/></g>
<g stroke="#9aaa66" stroke-width="3" stroke-linecap="round"><path d="M150 110 h100"/></g>
<g stroke="#c9a55b" stroke-width="3" stroke-linecap="round"><path d="M150 182 h100"/></g>
<g stroke="#c4786e" stroke-width="3" stroke-linecap="round"><path d="M150 254 h100"/></g>
`;

const U46: Unit = {
  id: 'english-critical-reading',
  title: B('Kritiese lees', 'Critical reading: inference, cause and effect, point of view'),
  blurb: B('Lees tussen die reëls en toets of ŉ skrywer reg is', 'Read between the lines and test whether a writer is right'),
  pic: 'thinking-face',
  ages: ['9-11'],
  caps: [
    cap('R', 5, 4, 'Cause and effect'),
    cap('R', 6, 4, 'Cause and effect, inferences, fact and opinion'),
    cap('R', 6, 1, 'Validity of information and hidden messages'),
  ],
  pages: [
    pg(
      'Stated and implied',
      `Some meanings are stated: the text says them straight out. Others are implied: you work them out from clues. This is called making an inference.\n\nFor example: "Lesego pulled her scarf tighter and blew on her fingers." Nobody says it is cold, but the clues tell you.\n\nA cause is why something happens; an effect is what happens as a result. Signal words include because, since, so, therefore and as a result. Often one effect becomes the cause of the next, a chain.`,
      { pic: 'thinking-face' },
    ),
    pg(
      'Read: a river that stopped',
      `Until five years ago the Kleinspruit ran all year round, and farmers along its banks watered their orchards from it. Then several things happened. First, the area received much less rain than usual for four winters in a row. As a result, the soil became dry and the river's springs weakened. At the same time, a new housing estate upstream began pumping water from the river for its gardens and swimming pools. Because there was less water to begin with, the extra pumping was enough to stop the flow. By last summer the riverbed was a ribbon of cracked mud. The farmers lost many of their trees, and the egrets that once fed in the shallows moved away.`,
      { pic: 'droplet' },
    ),
    pg(
      'Read: an opinion piece',
      `I say the estate is entirely to blame. Greedy developers sucked our river dry, and the council did nothing. Surely a town that cares about its farmers would never have allowed it? Everybody knows that rich people care only about their swimming pools.\n\nCompare the two texts. The first one informs: it gives causes in order and mostly uses neutral words. The second one persuades: it uses emotive words (greedy), a rhetorical question, and a generalisation (rich people care only about pools). A generalisation is a sweeping statement about all members of a group.`,
      { pic: 'newspaper' },
    ),
    pg(
      'Judging a text',
      `Ask these questions of any text. What is the writer's purpose: to inform, to persuade or to entertain? What is the point of view: who is speaking, and what do they gain? Is it fact or opinion? Is the conclusion supported by evidence in the text?\n\nA good conclusion can be traced to words on the page. A weak one jumps beyond the evidence.\n\nOne event usually has more than one cause. A reader who says "the estate caused it" overlooks the drought, which weakened the river first.`,
      {
        diagram: dg(CAUSE_CHAIN, [
          ['c1', 200, 38, 'Less rain', 'Four dry winters in a row: the first cause.'],
          ['c2', 200, 110, 'Weak springs, dry soil', 'An effect of the drought, and also a cause of the next step.'],
          ['c3', 200, 182, 'Extra pumping', 'The estate takes water from a river that is already low.'],
          ['c4', 200, 254, 'River stops', 'The final effect: a cracked riverbed, lost trees and egrets gone.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'What is an effect?', 'What happens as a result of something', ['The reason that something happens at all', 'A word that begins a sentence or a clause', 'The writer\'s name at the top of the page'], 'A cause leads to an effect.'),
    k(1, 'What does it mean to make an inference?', 'To work something out from clues in the text', ['To copy a sentence word for word from the page', 'To count all the words in every paragraph', 'To guess at the answer without reading the text'], 'An inference uses evidence from the text plus what you know.'),
    k(1, 'Which of these words signals a cause?', 'because', ['however', 'finally', 'although'], 'Because introduces the reason for something.'),
    k(1, 'What is the purpose of a factual information text?', 'To inform the reader', ['To make the reader laugh', 'To scare the reader', 'To sell something'], 'A factual text gives information.'),
    k(2, 'According to the text about the Kleinspruit, what weakened the river\'s springs?', 'Less rain for four winters', ['Too many farmers using the water', 'A flood that washed the soil away', 'Cold weather that froze the springs'], 'The text says the soil dried and the springs weakened as a result of the rain shortage.'),
    k(2, 'What happened to the farmers because the river dried up?', 'They lost many of their trees', ['They built a new dam on the farm', 'They started selling water to the town', 'They moved the egrets to another farm'], 'The text states that they lost orchard trees.'),
    k(2, 'What does "As a result" show in the text?', 'The effect of the lack of rain', ['The writer\'s opinion about the estate', 'A new character who joins the story', 'A question that the writer wants answered'], 'As a result introduces what followed from the dry winters.'),
    k(2, 'Which sentence from the opinion piece is an OPINION?', 'Greedy developers sucked our river dry.', ['The council did nothing about it for years.', 'The estate is built upstream of the town.', 'The river was dry by last summer.'], '"Greedy" is a judgement, not something that can be proved.'),
    k(2, 'What did the estate use the river water for?', 'Gardens and swimming pools', ['Orchards and fields of maize', 'Drinking water for the whole town', 'A factory and a bottling plant'], 'The text names the gardens and swimming pools.'),
    k(2, 'What does "a ribbon of cracked mud" tell you about the riverbed?', 'It was dry and narrow', ['It was full of fish', 'It was wide and deep', 'It was covered by ice'], 'A ribbon is a thin strip, and mud cracks when it dries.'),
    k(3, 'Why was "the extra pumping enough to stop the flow"?', 'Because the river was already weak from the drought', ['Because the estate is very large and has many houses', 'Because the farmers were angry and shouted at the council', 'Because there were no egrets left to drink from it'], 'The river was low to begin with, so a small extra loss was too much.'),
    k(3, 'What is the purpose of the opinion piece?', 'To persuade readers to blame the estate and the council', ['To explain how rivers form and how they flow to the sea', 'To entertain readers with a funny story about a river', 'To give readers a recipe for a dish made with river fish'], 'Emotive words and a rhetorical question show it tries to persuade.'),
    k(3, 'Which words in the opinion piece show bias?', 'Greedy developers sucked our river dry', ['the council did nothing about it', 'the estate is built upstream of the town', 'the farmers lost many of their trees'], 'The words are loaded and give only one view.'),
    k(3, 'Which statement is NOT supported by the information text?', 'The estate was the only cause of the river drying up', ['Rainfall was lower than usual for four winters', 'The estate pumped water from the river to its gardens', 'The farmers lost many of their trees as the water failed'], 'The text gives the drought as a cause as well.'),
    k(3, 'Which is the FIRST event in the chain of causes?', 'Four winters with little rain', ['The estate begins pumping water', 'The river stops flowing completely', 'The egrets leave the river bank'], 'Everything else followed from the lack of rain, or happened after it.'),
    k(3, 'Which sentence is a generalisation?', 'Everybody knows that rich people only care about pools.', ['The estate has swimming pools, gardens and its own pumps.', 'The farmers lost many trees when the water failed.', 'The riverbed was already dry by the end of last summer.'], 'It says all members of a group are the same.'),
    k(4, 'Which statement is best supported by the information text?', 'Both the weather and the pumping played a part', ['Only the weather caused the problem, not the people', 'The farmers pumped the river dry for their trees', 'The council closed the river to stop the flow'], 'The text names the drought and the pumping.'),
    k(4, 'What hidden message does the opinion piece contain about rich people?', 'That they are all selfish: a stereotype', ['That they are always generous with their water', 'That they plant trees for the whole town', 'That they never use any water from the river'], 'The sentence judges a whole group unfairly.'),
    k(4, 'Why is the information text more reliable than the opinion piece?', 'It gives several causes and mostly avoids emotive words', ['It is longer, and longer texts are always more reliable', 'It has fewer sentences, so it must be more careful', 'It mentions the Kleinspruit by name more often'], 'Balanced, detailed writing with neutral wording is more trustworthy.'),
    k(4, 'Lesego missed the taxi because his alarm did not ring, so he was late and had to run. What is the FIRST cause?', 'His alarm did not ring', ['He had to run to the rank', 'The taxi was already full', 'He was late and in trouble'], 'Each following event happened because of the one before.'),
    k(4, 'The text says that "the egrets moved away". What can you infer?', 'The shallows no longer offered the birds food', ['The egrets were frightened by the estate\'s music', 'The egrets joined the farmers', 'The egrets built a nest in the orchards'], 'They fed in the shallows; when the shallows dried, their food was gone.'),
    k(5, 'A reader says: "The estate pumped water, so it caused the river to dry." Why is this too simple?', 'The text names other causes too, so there was more than one', ['The text says that the estate never pumped any water at all', 'Estates are never allowed to pump water out of any river', 'Rivers never dry up, not even after years without any rain'], 'A good reader looks at all the causes given in the text.'),
    k(5, 'Why might a farmer and the estate manager write different accounts of the same event?', 'Each has a different point of view, shaped by their interests', ['One of them cannot read or write, so he tells it wrongly on purpose', 'The event never really happened, so they each made up a story', 'Only farmers can ever know the real facts about a river'], 'Point of view affects which facts are chosen and which words are used.'),
    k(5, 'Which conclusion goes beyond the evidence in the information text?', 'The estate will be closed down', ['The riverbed was cracked mud last summer', 'The rain was less for four winters', 'Egrets used to feed in the shallows'], 'Nothing in the text says what will happen to the estate.'),
  ],
};

// ───────────────────────── Unit 47: advanced figures of speech ─────────────────────────

const FIGURE_CARDS = `
<rect x="20" y="20" width="110" height="110" rx="14" fill="#f6c3d1" stroke="#333" stroke-width="2"/>
<rect x="145" y="20" width="110" height="110" rx="14" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="270" y="20" width="110" height="110" rx="14" fill="#fff1b8" stroke="#333" stroke-width="2"/>
<rect x="82" y="160" width="110" height="110" rx="14" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="208" y="160" width="110" height="110" rx="14" fill="#e4d4f5" stroke="#333" stroke-width="2"/>
<path d="M45 105 l30 -60 30 60z" fill="#fff" stroke="#333" stroke-width="2.5"/>
<path d="M175 105 h50 M175 85 h35 M175 65 h20" stroke="#333" stroke-width="5" stroke-linecap="round"/>
<path d="M295 100 q35 -80 60 0" fill="none" stroke="#333" stroke-width="3"/><path d="M295 100 q35 20 60 0" fill="none" stroke="#333" stroke-width="3"/>
<circle cx="115" cy="215" r="22" fill="#fff" stroke="#333" stroke-width="2.5"/><circle cx="165" cy="215" r="14" fill="#fff" stroke="#333" stroke-width="2.5"/>
<path d="M235 200 l40 0 -20 40z M248 252 h14" fill="#ffd54a" stroke="#333" stroke-width="2.5"/>
`;

const U47: Unit = {
  id: 'english-figures-advanced',
  title: B('Ander stylfigure', 'Advanced figures of speech'),
  blurb: B('Oordrywing, ironie, woordspel en meer: taal wat nie letterlik bedoel word nie', 'Hyperbole, irony, puns and more: language that does not mean what it says'),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 3, 'Oxymoron'),
    cap('L', 5, 4, 'Metonymy'),
    cap('L', 6, 4, 'Understatement, pun, ambiguity and symbol'),
  ],
  pages: [
    pg(
      'Saying more, or less',
      `A figure of speech uses words in a special way to create an effect.\n\nHyperbole is deliberate exaggeration: "I waited a million years." Nobody believes it; it shows how long it felt. Understatement does the opposite: it makes a big thing sound small: "It was a bit damp" after a flood.\n\nIrony means the opposite of what is expected or said. A fire station that burns down is ironic. Sarcasm is ironic speech, usually meant to hurt or mock: "Well, that is just brilliant," when something went wrong.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Words that play',
      `An oxymoron puts two opposite words together: a deafening silence, bittersweet. A pun plays on a word with two meanings: "I used to be a banker, but I lost interest." A euphemism is a gentler word for something unpleasant: "passed away" for died.\n\nLitotes says something by denying its opposite: "not bad" means quite good; "I'm not unhappy" means I am rather pleased.\n\nA paradox is a statement that seems to contradict itself but contains truth: "The more you learn, the more you realise you do not know."`,
    ),
    pg(
      'One thing stands for another',
      `Metonymy replaces a name with something closely linked to it: "The pen is mightier than the sword" (writing is stronger than fighting). "The crown" can mean the king or queen.\n\nSynecdoche uses a part for the whole: "All hands on deck" means all people on the ship.\n\nA symbol is an object that stands for an idea: a dove for peace, a heart for love.\n\nAmbiguity means a sentence can be understood in two ways: "I saw the man with the telescope." Who had the telescope?`,
      {
        diagram: dg(FIGURE_CARDS, [
          ['hyp', 75, 75, 'Hyperbole', 'The big triangle: exaggeration, making something much bigger than it is.'],
          ['under', 200, 75, 'Understatement', 'The small bars: making something big sound small.'],
          ['irony', 325, 75, 'Irony', 'The curve: meaning the opposite, or a result opposite to what is expected.'],
          ['pun', 137, 215, 'Pun', 'Two circles: one word, two meanings.'],
          ['metonymy', 263, 215, 'Metonymy and symbol', 'A crown stands for a king; one thing stands for another.'],
        ]),
      },
    ),
    pg(
      'Read: my brother the genius',
      `My brother Zola says he is a genius. Yesterday he complained that he had waited a million years for his toast. Then his maths test came home with 31% in red pen. "Not my best result," Zola said calmly.\n\n"Well, that is just brilliant," groaned Mama, and she did not mean it. Zola answered with a deafening silence.\n\nLater he whispered, "Perhaps the maths teacher and I do not quite see eye to eye." Mama sighed. "Zola, I do not think the teacher is the problem. Your homework is still in your school bag."`,
      { pic: 'speech-balloon' },
    ),
  ],
  asks: [
    k(1, 'What is hyperbole?', 'Deliberate exaggeration', ['Understatement', 'A word that sounds like its meaning', 'A comparison using "like"'], 'Hyperbole makes things bigger than they are, for effect.'),
    k(1, 'What is an oxymoron?', 'Two opposite words put together', ['Two words that rhyme', 'A word that sounds like its meaning', 'A very long word'], 'For example "deafening silence" or "bittersweet".'),
    k(1, 'What is a pun?', 'A play on words that have two meanings', ['A very long poem that tells a story', 'A kind of exaggeration that is used for effect', 'A word that has three syllables or more'], 'Puns are jokes using double meaning.'),
    k(1, 'What is a euphemism?', 'A gentler word used for something unpleasant', ['A word that sounds like the noise it describes', 'A word borrowed from another language and kept', 'A stronger word for something pleasant'], '"Passed away" is gentler than "died".'),
    k(2, '"I waited a million years for my toast." Which figure of speech is this?', 'Hyperbole', ['Understatement', 'Euphemism', 'Litotes'], 'It exaggerates how long the wait felt.'),
    k(2, 'Which figure of speech is "a deafening silence"?', 'Oxymoron', ['Hyperbole', 'Pun', 'Symbol'], 'Silence cannot be loud, so the two words oppose each other.'),
    k(2, 'Zola gets 31% and says "Not my best result". Which figure of speech is this?', 'Understatement', ['Hyperbole (exaggeration)', 'Metonymy (a related name)', 'Pun'], 'It makes a bad result sound small.'),
    k(2, 'In "The crown ruled the land", what does "the crown" stand for?', 'The king or queen', ['A gold hat worn on the head', 'The land and its farms', 'A gold coin used as money'], 'This is metonymy: something closely linked stands for the person.'),
    k(2, 'Which of these is a symbol?', 'A white dove standing for peace', ['A dog barking at a stranger outside', 'A road sign', 'A shopping list stuck on the fridge'], 'A symbol is an object that stands for an idea.'),
    k(2, 'What does "He passed away" mean?', 'He died', ['He walked past', 'He fell asleep', 'He moved house'], 'It is a euphemism for death.'),
    k(3, 'Mama groans "Well, that is just brilliant" about the 31%. Which figure of speech?', 'Sarcasm', ['Hyperbole', 'Euphemism', 'Oxymoron'], 'She says the opposite of what she means, and she is cross.'),
    k(3, 'What does "I am not unhappy" most likely mean?', 'I am rather pleased', ['I am very sad and upset', 'I am angry with everyone', 'I am completely confused'], 'Litotes says something by denying its opposite.'),
    k(3, 'In "All hands on deck!", what do the "hands" stand for?', 'The whole crew', ['Only the hands', 'The captain', 'The deck'], 'Synecdoche: a part (hands) stands for the whole person.'),
    k(3, '"I used to be a banker, but I lost interest." What does the pun play on?', 'The two meanings of "interest"', ['The word "banker" and its meaning', 'The word "used" and its tense', 'The word "lost" and where it was lost'], 'Interest can mean liking something, or money earned on savings.'),
    k(3, 'A fire station burns down. What kind of irony is this?', 'A result opposite to what we would expect', ['A kind of exaggeration used for strong effect', 'A figure of sound, like rhyme or alliteration', 'A comparison using the words like or as'], 'Fire stations are meant to prevent fires.'),
    k(3, 'Which of these is NOT hyperbole?', 'The queue was 40 people long.', ['The queue was so long it reached the moon.', 'I have told you a billion times.', 'I am so hungry I could eat a whole giraffe.'], 'A plain count is literal; the others exaggerate.'),
    k(4, 'After a huge storm floods the street, a neighbour says: "It was a bit damp." Which figure?', 'Understatement', ['Hyperbole (exaggeration)', 'Oxymoron', 'Metonymy (a related name)'], 'He makes a big event sound small, for humour.'),
    k(4, '"I saw the man with the telescope." Why is this sentence ambiguous?', 'It is unclear whether I or the man had the telescope', ['It has no verb, so it can only be part of a sentence', 'It uses a big exaggeration to make a point about telescopes', 'It is a question that is missing its question mark'], 'Ambiguity means two possible meanings.'),
    k(4, 'Which phrase is an oxymoron?', 'bittersweet', ['very sweet', 'dark chocolate', 'bitter gourd'], 'Bitter and sweet are opposites joined in one word.'),
    k(4, 'A man shivers on a freezing winter morning and says: "Lovely weather for a swim!" Which figure?', 'Sarcasm', ['Hyperbole', 'Euphemism', 'Metonymy'], 'He says the opposite of what he means.'),
    k(4, '"The Union Buildings announced new rules." What do the Union Buildings stand for?', 'The government that works there', ['The architect', 'A tourist guide who shows people around', 'The city of Pretoria and nothing else'], 'Metonymy: a place stands for the people who work there.'),
    k(5, '"The restaurant was so slow that I grew a year older while I waited." Why is this hyperbole and not a lie?', 'Nobody takes it literally; it is exaggeration for effect', ['Because it is written in two parts, one after the other', 'Because it has a number in it, and numbers are exaggerations', 'Because it is true, since waiting makes people older'], 'A lie tries to be believed; hyperbole is understood as exaggeration.'),
    k(5, 'Which sentence is a PARADOX?', 'The more you learn, the more you realise you do not know.', ['The wind was a wild horse that galloped across the empty veld.', 'He was as tall as a tree in the middle of the field.', 'The cat sat on the mat and looked out of the window.'], 'It seems to contradict itself but holds a truth.'),
    k(5, 'In the passage, Zola says "Perhaps the maths teacher and I do not quite see eye to eye." Which figure is this and what does it really mean?', 'Understatement: they disagree strongly', ['Hyperbole: they stare into each other\'s eyes', 'Oxymoron: they are friends who sometimes fight', 'Metonymy: the eyes stand for the whole teacher'], 'He plays down a serious disagreement.'),
    k(5, 'In the passage, Mama says: "I do not think the teacher is the problem. Your homework is still in your school bag." What does she suggest?', 'That the bad mark came from Zola not doing his work', ['That the teacher marked the whole test very unfairly', 'That Zola should buy a bigger school bag for his books', 'That the test was far too easy for a boy like Zola'], 'She hints, without saying it directly, that Zola did not do his homework.'),
  ],
};

// ───────────────────────── Unit 48: word origins and word building ─────────────────────────

const PORT_TREE = `
<path d="M200 270 V150" stroke="#8a6a3b" stroke-width="16" stroke-linecap="round"/>
<path d="M200 190 L90 120 M200 190 L310 120 M200 165 L150 70 M200 165 L255 70" stroke="#8a6a3b" stroke-width="8" stroke-linecap="round" fill="none"/>
<ellipse cx="200" cy="278" rx="80" ry="14" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><ellipse cx="80" cy="105" rx="58" ry="32" fill="#cfe8f7"/><ellipse cx="320" cy="105" rx="58" ry="32" fill="#f6c3d1"/><ellipse cx="140" cy="50" rx="52" ry="28" fill="#fff1b8"/><ellipse cx="260" cy="50" rx="52" ry="28" fill="#d5ecc2"/></g>
<circle cx="200" cy="215" r="22" fill="#ffd54a" stroke="#333" stroke-width="2.5"/>
<g stroke="#999" stroke-width="3" stroke-linecap="round"><path d="M50 105 h60 M290 105 h60 M112 50 h56 M232 50 h56"/></g>
`;

const U48: Unit = {
  id: 'english-word-origins',
  title: B('Woordherkoms en woordvorming', 'Word origins and word building'),
  blurb: B('Waar woorde vandaan kom en hoe jy nuwe woorde kan bou', 'Where words come from and how to build new ones'),
  pic: 'input-latin-letters',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 1, 'Borrowed words'),
    cap('L', 5, 0, 'Word building: gender, diminutives and derived words'),
  ],
  pages: [
    pg(
      'Words that travel',
      `English is a borrower. A borrowed word is taken from another language and used as it is. Etymology is the study of where words come from.\n\nSouth African English has borrowed braai, trek and veld from Afrikaans, and indaba (a meeting) and ubuntu (humanity towards others) from the Nguni languages such as isiZulu and isiXhosa. From elsewhere come pizza (Italian), kindergarten (German), tsunami (Japanese) and safari (Swahili).\n\nWords also change meaning as they travel. In most of the world a robot is a machine; in South Africa a robot is also a traffic light.`,
      { pic: 'globe-showing-europe-africa' },
    ),
    pg(
      'Read: the story of the word robot',
      `The word robot is only about a hundred years old. It first appeared in a play by the Czech writer Karel Čapek in 1920. His brother Josef suggested it, from the Czech word robota, which means hard, forced work. In the play, robots were artificial workers made in a factory.\n\nThe word was so useful that it spread to many languages within a few years. In South Africa, though, "robot" also came to mean a traffic light, and nobody is quite sure why.`,
      { pic: 'robot', fun: 'Many dictionaries add new words every year. In recent years they have added words such as "selfie", "emoji" and "load shedding".' },
    ),
    pg(
      'New words and word building',
      `New words are made all the time. A blend joins parts of two words: breakfast + lunch = brunch. Some are made from an existing word, such as selfie from self. Others are borrowed, such as emoji from Japanese.\n\nMany English words are built from roots. port = carry (transport, export, import, portable). graph = write (autograph, paragraph). tele = far (telephone, telescope). bio = life (biology, biography). auto = self. Prefixes join the front: ex- = out, im- = in, trans- = across, re- = back.\n\nSuffixes build new word classes: happy to happiness, decide to decision, move to movement, free to freedom, brave to bravery. The suffix -let makes a small version (booklet, piglet).`,
      {
        diagram: dg(PORT_TREE, [
          ['root', 200, 215, 'Root: port', 'port means "carry" and comes from Latin. It is the trunk of the family.'],
          ['transport', 80, 105, 'transport', 'trans- (across) + port (carry): to carry across.'],
          ['export', 320, 105, 'export', 'ex- (out) + port (carry): to carry goods out of a country.'],
          ['import', 140, 50, 'import', 'im- (in) + port (carry): to bring goods into a country.'],
          ['portable', 260, 50, 'portable', 'port (carry) + -able (able to be): can be carried.'],
        ]),
      },
    ),
    pg(
      'Males, females and small versions',
      `Some animals have different words for male and female: stallion and mare (horses), bull and cow, ram and ewe (sheep), lion and lioness.\n\nA diminutive means a small version. The suffix -let does this in English: book to booklet, pig to piglet, river to rivulet. Afrikaans does the same with endings such as -ie, so kop (hill) becomes koppie, a word that English has borrowed.\n\nWhen you meet a new word, look for a root, prefix or suffix you know. That is how word detectives work out meanings.`,
      { pic: 'detective' },
    ),
  ],
  asks: [
    k(1, 'What is a borrowed word?', 'A word taken from another language', ['A word that has lost its meaning over time', 'A word that rhymes with another word', 'A word that is spelled wrongly on purpose'], 'English has borrowed thousands of words.'),
    k(1, 'Which language did the word "braai" come from?', 'Afrikaans', ['Portuguese', 'Italian', 'Japanese'], 'Braai, trek and veld are borrowed from Afrikaans.'),
    k(1, 'What does the root "tele" mean?', 'far', ['near', 'write', 'life'], 'Telephone is a sound from far; television is vision from far.'),
    k(1, 'What is a blend?', 'A new word made by joining parts of two words', ['A word that is spelled backwards on purpose in a poem', 'A word that has silent letters in the middle', 'A very old word that nobody uses these days'], 'Brunch comes from breakfast and lunch.'),
    k(2, 'Which of these words was borrowed from Japanese?', 'emoji', ['pizza', 'veld', 'indaba'], 'Pizza is Italian; veld is Afrikaans; indaba is Nguni.'),
    k(2, 'What does the root "port" mean?', 'carry', ['write down', 'look at', 'far away'], 'Transport, import and export all involve carrying.'),
    k(2, 'Which noun is built from the verb "decide"?', 'decision', ['decidement', 'decidation', 'decideness'], 'Decide becomes decision.'),
    k(2, 'Which of these is a diminutive (small version)?', 'piglet', ['pigsty', 'piggery', 'pig farmer'], 'The suffix -let makes things small.'),
    k(2, 'A ewe is the female of which animal?', 'sheep', ['horse', 'lion', 'cow'], 'A male sheep is a ram.'),
    k(2, 'Which noun is built from the adjective "free"?', 'freedom', ['freeness', 'freeity', 'freely'], 'Free + -dom makes the noun freedom.'),
    k(3, 'The prefix ex- means "out". What does "export" literally mean?', 'carry out', ['carry in', 'carry across', 'carry back'], 'ex- (out) + port (carry).'),
    k(3, '"Portable" means', 'able to be carried', ['very heavy', 'made of metal', 'impossible to move'], 'port (carry) + -able (able to be).'),
    k(3, 'The prefix auto- means self. What does "autograph" literally mean?', 'self-written', ['far writing', 'life writing', 'carry writing'], 'auto (self) + graph (write): someone\'s own signature.'),
    k(3, 'What did the Czech word "robota" mean?', 'hard, forced work', ['a machine that talks', 'a traffic light', 'a factory'], 'The play named its artificial workers after hard labour.'),
    k(3, 'What has happened to the word "robot" in South Africa?', 'It has gained an extra meaning: a traffic light', ['It has lost its meaning in South African English', 'It now means a large rock used in building', 'It is no longer used by anyone in this country'], 'Words can change meaning when they travel.'),
    k(3, 'Which noun is built from the adjective "brave"?', 'bravery', ['braverness', 'bravement', 'bravedom'], 'Brave + -ery gives bravery.'),
    k(4, 'Bio means life and graph means write. What is a biography?', 'A written account of a person\'s life', ['A study of rocks and how they are formed', 'A picture of a person who lives far away', 'A diary that is written by a child'], 'bio + graph = life + writing.'),
    k(4, 'A telegraph sent messages over long distances. What does it literally mean?', 'far writing', ['life writing', 'self writing', 'carry writing'], 'tele (far) + graph (write).'),
    k(4, 'Why is "selfie" a NEW word and not a borrowed one?', 'It was made recently in English from the word self', ['It comes from French and was used there long ago', 'It is only used in Cape Town and nowhere else', 'It was invented in Afrikaans and copied into English'], 'Not every new word comes from another language.'),
    k(4, '"Portable" and "exporter" share the root port. What idea links them?', 'Carrying or moving things', ['Writing things down on paper', 'Being far away from home', 'The life of a living thing'], 'Both contain port, which means carry.'),
    k(4, 'The prefix re- means "back". What would a reporter literally do?', 'Carry (news) back', ['Carry (news) out of town', 'Carry (goods) across the sea', 'Write (news) far away'], 're (back) + port (carry): bring news back.'),
    k(5, 'Why does English have so many borrowed words?', 'People who speak different languages meet and trade, and words travel too', ['Because English had no words of its own and had to borrow them', 'Because borrowed words are always shorter and easier to spell than English ones', 'Because dictionary makers add them by mistake when they copy'], 'Contact between speakers lets words move.'),
    k(5, 'A shop sells imported fruit. Using im- (in) and port (carry), what happened to the fruit?', 'It was brought into the country from elsewhere', ['It was carried out of the country to be sold abroad', 'It was written down in a list at the harbour', 'It was grown far away and never moved at all'], 'im (in) + port (carry): carried in.'),
    k(5, 'Which word is NOT a blend?', 'booklet', ['brunch', 'smog (smoke + fog)', 'motel (motor + hotel)'], 'Booklet is the word book plus the suffix -let; the others join parts of two words.'),
  ],
};

// ───────────────────────── Unit 49: advanced grammar ─────────────────────────

const TENSE_GRID = `
<g stroke="#333" stroke-width="2">
<rect x="20" y="20" width="85" height="80" fill="#cfe8f7"/><rect x="110" y="20" width="85" height="80" fill="#cfe8f7"/><rect x="200" y="20" width="85" height="80" fill="#cfe8f7"/><rect x="290" y="20" width="90" height="80" fill="#cfe8f7"/>
<rect x="20" y="110" width="85" height="80" fill="#fff1b8"/><rect x="110" y="110" width="85" height="80" fill="#fff1b8"/><rect x="200" y="110" width="85" height="80" fill="#fff1b8"/><rect x="290" y="110" width="90" height="80" fill="#fff1b8"/>
<rect x="20" y="200" width="85" height="80" fill="#d5ecc2"/><rect x="110" y="200" width="85" height="80" fill="#d5ecc2"/><rect x="200" y="200" width="85" height="80" fill="#d5ecc2"/><rect x="290" y="200" width="90" height="80" fill="#d5ecc2"/>
</g>
<g stroke="#777" stroke-width="3" stroke-linecap="round"><path d="M35 50 h55 M35 66 h40 M125 50 h55 M125 66 h40 M215 50 h55 M215 66 h40 M305 50 h60 M305 66 h40 M35 140 h55 M35 156 h40 M125 140 h55 M125 156 h40 M215 140 h55 M215 156 h40 M305 140 h60 M305 156 h40 M35 230 h55 M35 246 h40 M125 230 h55 M125 246 h40 M215 230 h55 M215 246 h40 M305 230 h60 M305 246 h40"/></g>
`;

const U49: Unit = {
  id: 'english-advanced-grammar',
  title: B('Gevorderde grammatika', 'Advanced tenses, conditionals and phrases'),
  blurb: B('Voortdurende voltooide tye, die derde voorwaardelike en frasewerkwoorde', 'Perfect progressive tenses, the third conditional and phrasal verbs'),
  pic: 'link',
  ages: ['9-11'],
  caps: [
    cap('L', 6, 0, 'Tenses, conditionals and phrases (master list)'),
  ],
  pages: [
    pg(
      'Perfect progressive tenses',
      `A perfect progressive (continuous) tense shows how long an action has been going on. It is made with a form of have + been + the -ing form.\n\nPresent perfect progressive: I have been waiting for an hour. (still waiting)\nPast perfect progressive: I had been waiting for an hour when the bus came. (before another past event)\nFuture perfect progressive: By five o'clock I will have been waiting for two hours.\n\nCompare "I have read the book" (finished) with "I have been reading for two hours" (the activity and its length matter).`,
      { pic: 'hourglass-not-done' },
    ),
    pg(
      'Talking about the future, and unreal pasts',
      `Will is used for decisions made now and predictions: I will help you. Going to is used for plans and for things we can see are about to happen: I am going to visit Gran; Look at those clouds, it is going to rain. The present simple is used for timetables: The train leaves at 08:15 tomorrow.\n\nThe third conditional talks about an unreal past: if + past perfect, would have + past participle. If I had studied harder, I would have passed. (But I did not study, and I did not pass.) Never say "If I would have known".`,
    ),
    pg(
      'Phrasal verbs, linking verbs and modals',
      `A phrasal verb is a verb plus a small word, and the meaning is often different from the parts: give up (stop trying), look after (take care of), turn down (refuse), switch off.\n\nA copulative (linking) verb joins the subject to a description instead of showing an action: She seems tired. He became a doctor.\n\nModals show how sure we are. Must have: almost certain about the past (The lights are off, so they must have gone out). Should or ought to: expected to happen (The match should finish by five). Might, could: possible.\n\nWalking down the road, Sipho met Aunt Rina. The words "Walking down the road" form a participial phrase telling us who was walking: Sipho.`,
    ),
    pg(
      'Read and map the tenses',
      `Nandi stared at the empty field. Three hours earlier she had been sitting on that very spot, and she had been watching the clouds when the helicopter landed. Before that, she had been waiting for her brother, who had been studying in Cape Town for six years.\n\nNow, as she watched him walk across the grass, she could not stop smiling. By the time the sun set, they would have been talking for hours.\n\nThe story begins in the past, goes back further with the past perfect progressive, and ends by looking ahead.`,
      {
        diagram: dg(TENSE_GRID, [
          ['ps', 62, 150, 'Present simple', 'I walk to school. Also used for timetables: The train leaves at 08:15.'],
          ['pp', 242, 150, 'Present perfect', 'I have finished my homework. A link between the past and now.'],
          ['ppc', 332, 150, 'Present perfect progressive', 'I have been waiting for an hour: still going on, and the length matters.'],
          ['pap', 242, 60, 'Past perfect', 'She had left before I arrived: an earlier past action.'],
          ['papc', 332, 60, 'Past perfect progressive', 'She had been studying for six years before she came home.'],
          ['fpc', 332, 240, 'Future perfect progressive', 'By five o\'clock I will have been waiting for two hours.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'How is the present perfect progressive formed?', 'have or has + been + -ing form', ['will + infinitive, as in "will go"', 'had + past participle, as in "had gone"', 'am or is + -ing form, as in "is going"'], 'Example: I have been waiting.'),
    k(1, 'What does the phrasal verb "give up" mean?', 'stop trying', ['hand over a present', 'stand up', 'look for'], 'Phrasal verbs often have a new meaning.'),
    k(1, 'What does a copulative verb such as "seem" do?', 'It links the subject to a description', ['It shows a fast action that is happening now', 'It shows a plan for something in the future', 'It asks a question about the subject of the sentence'], 'In "She seems tired", seems links she and tired.'),
    k(1, 'How is the third conditional formed?', 'if + past perfect, would have + past participle', ['if + present simple, will + infinitive of the verb', 'if + past simple, would + the infinitive of the verb', 'if + will + infinitive, would + past participle'], 'Example: If I had known, I would have told you.'),
    k(2, 'Choose the correct form: "I ___ waiting for an hour."', 'have been', ['will have', 'would be', 'am being'], 'It is still going on: present perfect progressive.'),
    k(2, 'Choose the best form: "I ___ visit Gran this weekend. I have already bought the tickets."', 'am going to', ['will', 'was going to', 'might possibly'], 'A plan already made uses going to.'),
    k(2, 'Choose the correct form: "The train ___ at 08:15 tomorrow."', 'leaves', ['is leaving yesterday', 'left', 'has left'], 'The present simple can describe a timetable.'),
    k(2, 'Choose the phrasal verb: "Please ___ the baby while I cook."', 'look after', ['look around', 'look away', 'look into'], 'Look after means take care of.'),
    k(2, 'In "She became a doctor", what kind of verb is "became"?', 'A copulative (linking) verb', ['A phrasal verb (with a particle)', 'A modal verb (like can or must)', 'An infinitive (to + verb)'], 'It links she to the description a doctor.'),
    k(2, 'Choose the best modal: "The lights are off and the car has gone. They ___ gone out."', 'must have', ['should have', 'might', 'ought'], 'Must have shows we are almost certain.'),
    k(3, 'Complete: "If I had studied harder, I ___ passed."', 'would have', ['will have been', 'would had', 'had been'], 'Third conditional: would have + past participle.'),
    k(3, 'Which tense is "By June he will have been working here for ten years"?', 'Future perfect progressive', ['Present perfect progressive', 'Past perfect progressive', 'Future simple'], 'Will have been + -ing.'),
    k(3, 'Which sentence describes something unreal in the past?', 'If I had won, I would have bought a bicycle.', ['If I win the race, I will buy a bicycle.', 'If I won the race today, I would buy a new bicycle.', 'Whenever I win a race, I buy a bicycle.'], 'The third conditional pictures a past that did not happen.'),
    k(3, 'Why does the passage say "she had been waiting for her brother"?', 'To show the waiting went on for a while before it landed', ['To show that she will be waiting again tomorrow morning at home', 'To show that the waiting is already finished for good', 'To show that she was never there to wait for him at all'], 'Past perfect progressive: an earlier ongoing action.'),
    k(3, 'Choose the best modal: "The match ___ finish by five" (we expect it to).', 'should', ['must have', 'might not', 'couldn\'t'], 'Should shows what we expect.'),
    k(3, 'In "Walking down the road, Sipho met Aunt Rina", who was walking?', 'Sipho', ['Aunt Rina', 'Both of them', 'Nobody'], 'The participial phrase belongs to the subject, Sipho.'),
    k(4, 'Which sentence is correct?', 'I have been learning English since I was five.', ['I have been learning English for I was five.', 'I am learning English since I was five years old.', 'I learn English since I am five years old.'], 'Since a starting point, with a perfect progressive.'),
    k(4, 'Which sentence has a mistake?', 'If I would have known, I would have told you.', ['If I had known, I would have told you.', 'If she had left earlier, she would have caught the bus.', 'If we had planned better, we would have finished.'], 'After if, the third conditional uses had + past participle, not would have.'),
    k(4, 'Choose the best form: "Look at those dark clouds! It ___ rain."', 'is going to', ['will have been', 'would have', 'had been'], 'Going to is used when we can see that something is about to happen.'),
    k(4, 'She turned down the offer. What did she do?', 'She refused it', ['She accepted it', 'She made it louder', 'She forgot it'], 'Turn down means refuse.'),
    k(4, 'Which sentence stresses how long the action continued?', 'I have been reading for two hours.', ['I have read the whole book once.', 'I read the book on Saturday night.', 'I will read the book tomorrow night.'], 'The perfect progressive focuses on the activity and its length.'),
    k(5, 'Choose the best form: "By the time Dad arrived, we ___ for two hours."', 'had been waiting', ['have been waiting', 'will have been waiting', 'are waiting'], 'The waiting went on before another past event: past perfect progressive.'),
    k(5, 'Choose the best form: "If the bus had not broken down, we ___ on time."', 'would have arrived', ['will have arrived', 'would arrive', 'had already arrived'], 'The bus broke down, so we were late: an unreal past.'),
    k(5, 'Which sentence shows the speaker is almost certain?', 'That must be Thabo\'s bike.', ['That could be Thabo\'s bike.', 'That might be Thabo\'s bike.', 'That may not be Thabo\'s bike.'], 'Must shows near-certainty; could, might and may not show possibility.'),
  ],
};

// ───────────────────────── Unit 50: poetry analysis ─────────────────────────

const POEM_LAYERS = `
<rect x="20" y="20" width="360" height="75" rx="12" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="20" y="112" width="360" height="75" rx="12" fill="#fff1b8" stroke="#333" stroke-width="2"/>
<rect x="20" y="204" width="360" height="75" rx="12" fill="#f6c3d1" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2" fill="#fff"><path d="M60 40 q-12 30 0 40 q12 -10 0 -40z"/></g>
<path d="M120 80 q40 -50 90 -20 t90 -10" fill="none" stroke="#9ac4e6" stroke-width="8" stroke-linecap="round"/>
<path d="M50 150 q40 -30 70 0 t70 0 t70 0" fill="none" stroke="#bbb" stroke-width="10" stroke-linecap="round"/>
<g fill="#7fa0b8" stroke="#333" stroke-width="1.5"><circle cx="270" cy="150" r="5"/><circle cx="296" cy="146" r="5"/><circle cx="322" cy="150" r="5"/></g>
<path d="M60 246 q15 -20 30 0 q15 20 30 0" fill="none" stroke="#333" stroke-width="3"/>
<circle cx="280" cy="242" r="20" fill="#fff6c7" stroke="#333" stroke-width="2"/><path d="M270 250 q10 10 20 0" fill="none" stroke="#333" stroke-width="2"/><circle cx="274" cy="238" r="2" fill="#333"/><circle cx="286" cy="238" r="2" fill="#333"/>
`;

const U50: Unit = {
  id: 'english-poetry-analysis',
  title: B('Gedigontleding', 'Poetry analysis: tone, mood, imagery, theme'),
  blurb: B('Lees ŉ gedig soos ŉ speurder: toon, beeldspraak en boodskap', 'Read a poem like a detective: tone, imagery and message'),
  pic: 'rainbow',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 0, 'Poetry: literal and figurative meaning, imagery and theme'),
    cap('R', 5, 0, 'Poetry: word choice, tone and sound devices'),
    cap('R', 6, 3, 'Poetry: tone and mood'),
    cap('R', 6, 4, 'Reading and responding critically to a poem'),
  ],
  pages: [
    pg(
      'Layers of meaning',
      `A poem can be read on layers. The literal meaning is what the words actually say. The figurative meaning is what they suggest. The rain "is a silver snake" does not mean there is a real snake. It means that a thin, shiny line of water winds down the glass.\n\nImagery is language that paints pictures for the senses: sight, sound, smell, taste and touch. Word choice matters: "drag" and "dance" both describe movement, but one feels heavy and the other light. The feelings attached to a word are its connotation.`,
      { pic: 'cloud-with-rain' },
    ),
    pg(
      'Tone, mood and theme',
      `Tone is the poet's attitude to the subject: gloomy, joyful, angry, tender. Mood is the feeling the poem creates in the reader. They are often alike, but not the same.\n\nThe subject is what the poem is about (rain). The theme is the message about the subject: for example, "a grey day can make a person feel lonely".\n\nTo find the theme, ask what the poet wants me to think or feel about this subject, and which lines prove it. Line breaks, repetition and punctuation also help: short lines can feel slow; repeated words can imitate a sound.`,
    ),
    pg(
      'Two poems about rain',
      `Grey Wednesday\n\nThe rain drags its heavy feet across the roof.\nGrey fingers tap the window: tap, tap, tap.\nThe street is empty. The puddles are cold mirrors\nthat show me only clouds.\nMama's tea has gone cold; the clock is slow.\nI wait for the sun, but the sky says no.\n\nHighveld Storm\n\nHere it comes, the afternoon rain,\ndrumming, dancing on the zinc roof!\nWe splash, we shout, we spin in the street,\nour bare feet slapping the warm, wet ground.\nThe dust smells sweet. The mielies are drinking.\nEveryone is laughing, and the whole world is singing.`,
      { pic: 'umbrella-with-rain-drops' },
    ),
    pg(
      'Compare the poems',
      `Both poems have the same subject, rain on a roof, but they have different tones and themes.\n\n"Grey Wednesday" uses heavy, slow words (drags, cold, empty, slow), short sentences, and the repeated "tap, tap, tap". Its mood is gloomy and lonely. Its theme: a grey day can make a person feel lonely and bored.\n\n"Highveld Storm" uses lively verbs (drumming, dancing, splash, spin) and exclamation. Its tone is joyful. Its theme: rain brings joy and life to a thirsty land.`,
      {
        diagram: dg(POEM_LAYERS, [
          ['literal', 60, 58, 'Literal layer', 'What the words say: a stream of rain runs down the window.'],
          ['figure', 210, 60, 'Figurative layer', '"A silver snake": the winding, shiny line of water is compared to a snake.'],
          ['image', 296, 148, 'Imagery', 'Pictures for the senses: sights, sounds, smells and touch described in words.'],
          ['feel', 280, 242, 'Feeling layer', 'Tone and mood: how the poet feels and how the reader feels.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'What is the "tone" of a poem?', 'The poet\'s attitude to the subject', ['The number of lines in each verse', 'The rhyme pattern at the end of lines', 'The title and the name of the poet'], 'Tone is the way the poet feels, such as gloomy or joyful.'),
    k(1, 'What is "mood"?', 'The feeling the poem creates in the reader', ['The first line of a poem, which sets the scene', 'The poet\'s name and the year it was written', 'The rhyming words at the end of the lines'], 'Mood belongs to the reader\'s experience.'),
    k(1, 'What is imagery?', 'Words that paint pictures for the senses', ['A list of the rhyming words in each verse', 'The page number on which a poem starts', 'The number of verses and lines in a poem'], 'Imagery appeals to sight, sound, smell, taste or touch.'),
    k(1, 'What is the difference between subject and theme?', 'The subject is what the poem is about; the theme is its message', ['They mean exactly the same thing, so poets use either word', 'The subject is the poet who wrote it; the theme is the reader', 'The theme is the title of the poem; the subject is the last line'], 'Both poems have rain as their subject but different themes.'),
    k(2, '"The rain drags its heavy feet across the roof." What does this suggest about the rain?', 'It is slow and tiring', ['It is quick and light', 'It is warm and sweet', 'It is dangerous'], '"Drags" and "heavy" suggest slow, tired movement.'),
    k(2, 'What is the tone of "Grey Wednesday"?', 'Gloomy', ['Joyful', 'Angry', 'Excited'], 'The cold tea, empty street and the sky saying no create a gloomy tone.'),
    k(2, 'What is the tone of "Highveld Storm"?', 'Joyful and excited', ['Sad and lonely', 'Bored and sleepy', 'Frightened and nervous'], 'Splashing, shouting and laughing are joyful.'),
    k(2, 'In "Grey Wednesday", what are the puddles compared to?', 'Cold mirrors', ['Silver snakes', 'Warm blankets', 'Soft pillows'], 'The puddles reflect only clouds, like mirrors.'),
    k(2, 'What do the repeated words "tap, tap, tap" imitate?', 'The sound of raindrops on the window', ['A clock striking the hour in the hall', 'Footsteps hurrying down the street', 'A drum band marching past outside'], 'The repetition copies the rhythm of the rain.'),
    k(2, 'If rain is called "a silver snake" sliding down the glass, what is suggested?', 'A thin, shiny, winding line of water', ['A dangerous animal hiding in the house', 'A loud, hissing noise on the roof', 'A warm breeze blowing through the window'], 'The comparison paints a picture; there is no real snake.'),
    k(3, 'Which line in "Highveld Storm" appeals to the sense of smell?', 'The dust smells sweet.', ['We splash, we shout, we spin in the street', 'drumming, dancing on the zinc roof', 'our bare feet slapping the warm, wet ground'], 'Smells sweet names a smell.'),
    k(3, '"The mielies are drinking." What does it mean?', 'The maize plants are soaking up the rain', ['The children are drinking mielie meal porridge', 'The farmers are having a party in the fields', 'The rain is a cold drink poured into a cup'], 'The plants are given human behaviour: they drink.'),
    k(3, 'Which pair of words creates the joyful mood in "Highveld Storm"?', 'drumming, dancing', ['dragging, dripping', 'empty, cold', 'slow, quiet'], 'Lively, rhythmic verbs create a cheerful mood.'),
    k(3, 'Which lines best support the theme that rain brings life to a thirsty land?', 'The dust smells sweet. The mielies are drinking.', ['Here it comes, the afternoon rain, drumming, dancing on the zinc roof!', 'We splash, we shout, we spin in the street', 'Everyone is laughing, and the whole world is singing.'], 'The dry dust and the plants drinking show that the land needed the rain.'),
    k(3, '"The street is empty." What is the effect of this short sentence?', 'It makes the mood lonely and still', ['It makes the poem sound funny and light', 'It makes the mood excited and noisy', 'It names the poet who wrote the poem'], 'A short, flat sentence feels bare and quiet.'),
    k(3, 'What is the subject of BOTH poems?', 'Rain', ['A tea party', 'The Highveld only', 'A school'], 'Both are about rain, but they treat it differently.'),
    k(4, 'How does the word choice in the two poems differ?', '"Grey Wednesday" uses slow, heavy words; "Highveld Storm" lively ones', ['Both poems use exactly the same words to describe the falling rain', 'Only "Grey Wednesday" uses verbs, while "Highveld Storm" has none at all', 'Only "Highveld Storm" uses nouns, while "Grey Wednesday" has none at all'], 'Word choice creates the different tones.'),
    k(4, '"The sky says no." What does this mean, literally and figuratively?', 'Literally a sky cannot speak; figuratively the clouds stay', ['Literally it is raining hard; figuratively it is windy as well', 'Literally the sky is blue; figuratively the day is cold and wet', 'It has no meaning at all, because a sky cannot say anything'], 'The poet gives the sky a voice to show the disappointment.'),
    k(4, 'What is the effect of ending "Grey Wednesday" with "but the sky says no"?', 'It leaves a disappointed, hopeless feeling', ['It makes the reader laugh out loud at the end', 'It makes the whole poem feel joyful and bright', 'It explains how clouds form from water vapour'], 'The poem ends on refusal, not on hope.'),
    k(4, 'Which line from "Grey Wednesday" gives rain a human feature?', 'Grey fingers tap the window', ['The puddles are cold mirrors', 'Mama\'s tea has gone cold; the clock is slow.', 'The street is empty. The puddles are cold mirrors'], 'Rain is given fingers, which makes the image alive.'),
    k(4, 'Why does the poet write "the whole world is singing"?', 'To show how big the joy feels, using exaggeration', ['Because the whole world has a choir that sings', 'To give the weather report for the whole country', 'To name a famous song that people sing in the rain'], 'The poet exaggerates for effect.'),
    k(5, 'Both poems start with rain on a roof. What is the main difference between them?', 'The poets show different attitudes to the rain', ['One of them is a poem and the other is a story', 'One has rain on a roof and the other has none', 'One of them has a title and the other has none'], 'The same subject can give different tones and themes.'),
    k(5, 'Which new title best captures the theme of "Highveld Storm"?', 'Rain That Wakes the Land', ['A Quiet Afternoon Indoors', 'The Empty Street at Noon', 'The Slow Clock on the Wall'], 'The poem shows rain bringing joy and life.'),
    k(5, 'A third poem says: "The rain washed the dust from the road and the sadness from my face." What does this suggest?', 'The rain brought relief and a lighter mood', ['The rain made everything much dirtier than before', 'The speaker is angry with the road and its dust', 'The poem is a recipe for cleaning dusty roads'], 'Washing away sadness is a figurative way to say it felt better.'),
    k(5, 'Why might the poet of the gloomy poem use short sentences?', 'Short sentences make the poem feel slow and dull', ['Short sentences always rhyme with the line before', 'Short sentences make any poem sound joyful and fast', 'Poets are never allowed to use long sentences'], 'The structure helps to create the mood.'),
  ],
};

export const UNITS_ENGLISH5: Unit[] = [U41, U42, U43, U44, U45, U46, U47, U48, U49, U50];
