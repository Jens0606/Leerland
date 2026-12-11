// Deep course "english", coverage units: descriptive writing and reports, proofreading, sentence craft,
// speeches, formal letters and memos. The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

// ───────────────────────── descriptive essay and report ─────────────────────────

const U1: Unit = {
  id: 'english-write-descriptive',
  title: B('Beskrywende opstel en verslag skryf', 'Writing a description and an information report'),
  blurb: B('Skilder ŉ prentjie met woorde en skryf ŉ feitelike verslag oor ŉ dier of plek.', 'Paint a picture in words, and write a factual report about an animal or a place.'),
  pic: 'artist-palette',
  ages: ['9-11'],
  caps: [
    cap('W', 4, 3, 'Writing a descriptive paragraph and an information text'),
    cap('W', 5, 4, 'Writing a descriptive essay and a report'),
    cap('W', 6, 4, 'Writing a descriptive paragraph and essay'),
  ],
  pages: [
    pg(
      'The descriptive essay',
      `A descriptive essay paints a picture of a person, place, animal or object so that the reader can see, hear, smell and feel it.\n\nStructure:\n1. Identification (opening): name what you are describing and give a general impression. "The Saturday market in our town is a noisy, colourful maze."\n2. Description: one paragraph for each aspect, for example sights, sounds, smells, and people.\n3. Closing comment: a personal feeling or final picture.\n\nUse the present tense or the past tense, but do not mix them. Use precise adjectives, strong verbs, and figures of speech: similes, metaphors, alliteration and personification.`,
      { pic: 'artist-palette' },
    ),
    pg(
      'Words that paint',
      `Compare:\nWeak: "The market was big and nice. There were many people."\nStrong: "The market buzzed like a beehive. Women in bright doeks called out prices, and the smell of frying vetkoek drifted over crates of glistening oranges."\n\nHow the strong version works:\n- the five senses (sound, smell, sight)\n- a simile (buzzed like a beehive)\n- exact nouns (doeks, vetkoek, crates) rather than "things"\n- strong verbs (called out, drifted) rather than "was"\n\nOrder your details: near to far, left to right, or top to bottom, so that the reader is not confused. Avoid vague words such as nice, good, thing and stuff.`,
      { pic: 'tangerine' },
    ),
    pg(
      'The information report',
      `A report gives facts about a class of things, such as an animal, a plant or a place. It is not a story and does not use "I". It is written in the present tense and in the third person.\n\nStructure:\n1. General classification: what it is and what group it belongs to.\n2. Description: appearance, habitat (where it lives), food, behaviour, enemies, and any special feature.\n3. A concluding fact or comment.\n\nExample:\n"The Cape sugarbird is a bird that lives only in the fynbos of the Western Cape. It has a very long tail and a curved beak. It feeds on the nectar of proteas, and it helps to pollinate them. The male is larger than the female and sings loudly to attract a mate."\n\nUse technical words (nectar, pollinate) and explain them. Use headings and sub-headings in longer reports.`,
      { pic: 'bird' },
    ),
    pg(
      'Checking your writing',
      `Description checklist:\n- Did I name what I describe in the opening?\n- Did I use at least three of the five senses?\n- Did I use a simile or metaphor, and strong verbs?\n- Are my paragraphs in a logical order?\n- Did I keep one tense?\n\nReport checklist:\n- Is there a general classification?\n- Did I use the present tense and the third person?\n- Did I stay with facts and leave out my opinion?\n- Did I use words to link facts: also, however, for example, because?\n\nCAPS lengths: a descriptive essay of about 100-120 words in Grade 4, 120-140 in Grade 5, and 140-150 in Grade 6.`,
      { pic: 'check-mark-button' },
    ),
  ],
  asks: [
    k(1, 'What does a descriptive essay do?', 'It paints a picture of something in words', ['It gives steps to follow in order for making something', 'It argues for a change in a law', 'It tells the news of the day'], 'Description helps the reader to picture a person, place or thing.'),
    k(1, 'In which tense is an information report written?', 'Present tense', ['Past tense, as the events are over', 'Future tense', 'Command form'], 'Reports state facts that are generally true now.'),
    k(1, 'Which of these is a sense (used in description)?', 'Smell', ['Rhyme', 'Quotation', 'Headline'], 'The five senses are sight, hearing, smell, taste and touch.'),
    k(1, 'The opening of a report names the thing and its group. What is this called?', 'General classification', ['Final comment', 'Time connective such as first or then', 'Stage direction'], 'It tells what the thing is and which class it belongs to.'),
    k(2, 'Which sentence uses a simile?', 'The market buzzed like a beehive.', ['The market was full of people.', 'The market opens at nine every Saturday.', 'We bought bread at the market on Saturday.'], 'It compares the market to a beehive with the word like.'),
    k(2, 'Which is the stronger sentence?', 'Women in bright doeks called out prices across the crowded stalls.', ['There were some women and they were doing things. It was a nice day.', 'It was a nice place with lots of stuff.', 'The market was big and good and nice.'], 'Exact nouns and strong verbs make writing vivid.'),
    k(2, 'Which word is a vague word to avoid in description?', 'nice', ['glistening', 'drifted', 'crates'], 'Nice does not tell the reader anything specific.'),
    k(2, 'A report on the lion does NOT usually include...', 'the writer\'s personal opinion about lions', ['where the lion lives in the African grassland and bush', 'what the lion eats', 'what the lion looks like'], 'A report states facts, not opinions.'),
    k(2, 'In which person is an information report usually written?', 'Third person', ['First person (I)', 'Second person (you) only', 'It makes no difference'], 'A report is about the subject, not the writer.'),
    k(2, 'What is a habitat?', 'The place where an animal or plant lives', ['The food that an animal eats', 'The sound that an animal makes when it is happy', 'The age to which an animal lives'], 'It is the natural home of a living thing.'),
    k(3, 'Which sentence would you find in a report on the springbok?', 'The springbok lives in dry grassland and eats grass and leaves.', ['I think springbok are the prettiest animals in the world. I love them.', 'Last week I saw a springbok and ran away.', 'Please feed the springbok before sunset.'], 'It is a general fact in the present tense and in the third person.'),
    k(3, 'A learner describes the beach and moves from the water, to the sand, to the dunes behind. What order is this?', 'From near to far', ['From weak to strong', 'From past to present', 'From question to answer'], 'Describing in a clear spatial order helps readers picture the scene.'),
    k(3, 'Which tense error is in this description? "The kitchen smells of cinnamon. Gogo stood by the stove."', 'It mixes present and past tense', ['It uses too many adjectives', 'It has no capital letters', 'It uses the wrong word for cinnamon'], 'Smells is present while stood is past.'),
    k(3, 'Which detail uses the sense of hearing?', 'The tin roof drummed under the rain.', ['The bread was warm and soft. It came from the oven.', 'The paint was bright yellow.', 'The air smelled of woodsmoke.'], 'Drummed is a sound.'),
    k(3, 'Which of these is a technical word that a report on a bird might explain?', 'pollinate', ['beautiful', 'nice', 'thing'], 'Technical words are special words for the subject.'),
    k(4, 'Which opening best suits a descriptive essay on a local taxi rank?', 'The taxi rank is a loud, restless place where engines never rest.', ['A taxi is a vehicle that carries passengers for a fare. for short trips', 'First you must find out which taxi goes to your town.', 'I had a lovely day at my gran\'s house last year.'], 'It names the subject and gives a general impression.'),
    k(4, 'Which sentence has a personification?', 'The wind whistled through the gaps and the old gate groaned back.', ['The gate was grey and rusty.', 'The gate stood next to the fence.', 'Cows walked through the gate in a line. towards the barn at dusk every day'], 'The gate groans like a person.'),
    k(4, 'In a report on the baobab, which pair of sentences links facts correctly?', 'The baobab stores water in its trunk. Therefore it survives droughts.', ['The baobab stores water in its trunk. Yesterday it was hot. in the north', 'The baobab stores water in its trunk. Please plant one.', 'The baobab stores water in its trunk. I like it too.'], 'Therefore links the cause to the result.'),
    k(4, 'Which of these should be removed from a report on the elephant?', 'I felt afraid when I saw one at Addo.', ['Elephants live in herds led by a female.', 'An elephant eats about 150 kg of plants a day.', 'Elephants use their trunks to drink and to smell.'], 'It is personal and in the first person, so it does not belong in a report.'),
    k(4, 'Which describes a metaphor?', 'The classroom was a beehive of noise.', ['The classroom was as loud as a beehive.', 'The classroom was loud.', 'The class sat in rows of desks.'], 'A metaphor says one thing is another.'),
    k(5, 'A learner writes: "It was a nice day and I saw nice things and had a nice time." How can this best be improved?', 'Replace "nice" with exact words and add details of what was seen and felt', ['Add the word "nice" more times', 'Write it again in the future tense and keep every nice word in it so it sounds the same', 'Remove all verbs'], 'Specific detail replaces vague words.'),
    k(5, 'Which sentence mixes report and description in the best way for a school project on penguins?', 'Penguins are flightless seabirds; their sleek bodies cut through the water.', ['I love penguins because they are funny and I want one as a pet. and I want to see one soon', 'Penguins is a lot of birds and they do things and eat stuff.', 'Yesterday a penguin waddled past and I laughed loudly.'], 'It states a fact in the present tense, with an image.'),
    k(5, 'A report has three paragraphs: appearance, habitat and food. What should come BEFORE them?', 'A general classification of the animal', ['A story about meeting the animal on a farm trip last year', 'The writer\'s favourite colour', 'A joke about the animal'], 'The report starts by telling what the thing is and its group.'),
    k(5, 'Which closing comment would suit a descriptive essay about a quiet evening on the farm?', 'As the light faded, the farm sighed and settled into sleep, and I felt at peace.', ['The farm has forty cows and sixty sheep.', 'Please give the farmer a call before visiting. about the new price for a stay of a week at the farm', 'The farm is located twelve kilometres from town.'], 'It ends with a personal feeling and a final picture.'),
  ],
};

// ───────────────────────── editing and proofreading ─────────────────────────

const U2: Unit = {
  id: 'english-edit-proofread',
  title: B('Wysig en proeflees', 'Edit and proofread: be your own editor'),
  blurb: B('Vind die foute in ŉ teks: spelling, hoofletters, leestekens, kongruensie en tyd.', 'Spot the mistakes in a text: spelling, capitals, punctuation, agreement and tense.'),
  pic: 'pencil',
  ages: ['9-11'],
  caps: [
    cap('W', 4, 0, 'Writing process: revising, editing and proofreading'),
    cap('W', 5, 0, 'Editing for grammar, spelling and punctuation'),
    cap('W', 6, 0, 'Proofreading and presenting a neat final version'),
  ],
  pages: [
    pg(
      'Revise, edit, proofread',
      `The writing process has stages. After drafting, three checking jobs follow.\n\nRevising: improve the ideas and organisation. Is the order clear? Can I add detail? Should I cut something?\nEditing: correct grammar, spelling and punctuation, and improve word choice and sentences.\nProofreading: the final careful read of the neat copy to catch small errors that remain.\n\nTips: read your work aloud, slowly. Read it backwards sentence by sentence to catch spelling. Leave it for a while and come back. Check one kind of mistake at a time.`,
      { pic: 'pencil' },
    ),
    pg(
      'A checklist: CUPS',
      `Use CUPS.\n\nC: Capitals. Names, places, days, months and the start of each sentence. Also "I".\nU: Usage (grammar). Do the subject and verb agree? Is the tense consistent? Is the right word used (there/their, its/it's)?\nP: Punctuation. End marks, commas in lists, apostrophes (possession and contractions), quotation marks for speech.\nS: Spelling. Check words you are unsure about, and common traps (receive, separate, necessary, their).\n\nFor example: "me and sipho was going to the shop their" has several mistakes. Corrected: "Sipho and I were going to their shop."`,
      { pic: 'check-mark-button' },
    ),
    pg(
      'Practice passage with mistakes',
      `Read this and find the mistakes:\n\n"last friday, we goes to the farm in the Karoo. Their was a lot to see. We seen sheep, goats and a old windmill. My cousin sipho climbed the windmill but he were scared. At lunch we ate Biltong and bread, and then we drive home."\n\nMistakes: last (capital), goes (should be went), Their (There), seen (saw), a old (an old), sipho (Sipho), were (was), Biltong (biltong: common noun), drive (drove).\n\nCorrected: "Last Friday, we went to the farm in the Karoo. There was a lot to see. We saw sheep, goats and an old windmill. My cousin Sipho climbed the windmill, but he was scared. At lunch we ate biltong and bread, and then we drove home."`,
      { pic: 'wind-face' },
    ),
    pg(
      'Common traps',
      `Watch for these:\n\nRun-on sentences: "I was tired I went to bed" needs a full stop, a conjunction or a semicolon: "I was tired, so I went to bed."\nSubject-verb agreement: "The children is playing" should be "The children are playing."\nApostrophes: "Banana's for sale" should be "Bananas for sale."\nIts and it's: its = belongs to it; it's = it is.\nDouble negatives: "I don't have no pencil" should be "I don't have any pencil."\nWord choice: "They're", "their" and "there" are different words.\n\nWhen you edit, change only what is wrong; do not rewrite your whole text each time.`,
      { pic: 'warning' },
    ),
  ],
  asks: [
    k(1, 'What is proofreading?', 'The final careful check for small mistakes', ['Writing the first rough draft', 'Planning the story on a mind map before you write the draft', 'Choosing a title for the text'], 'Proofreading comes last, on the neat copy.'),
    k(1, 'In CUPS, what does the letter P stand for?', 'Punctuation', ['Paragraph breaks', 'Poem', 'Planning'], 'CUPS is Capitals, Usage, Punctuation, Spelling.'),
    k(1, 'Which word should start with a capital letter?', 'Friday', ['holiday', 'morning', 'weekend'], 'Days of the week are proper nouns.'),
    k(1, 'Which sentence has the correct ending?', 'Where are you going?', ['Where are you going.', 'Where are you going!', 'Where are you going,'], 'A question needs a question mark.'),
    k(2, 'Which is correct?', 'Sipho and I were going to the shop.', ['Me and Sipho was going to the shop.', 'Sipho and me was going to the shop.', 'Me and Sipho were going the shop.'], 'Sipho and I is the subject, and plural subjects take were.'),
    k(2, 'Which sentence is correct?', 'The children are playing outside.', ['The children is playing outside.', 'The childrens are playing outside.', 'The children are play outside.'], 'Children is plural, so it takes are.'),
    k(2, 'Which spelling is correct?', 'separate', ['seperate', 'seprate', 'separete'], 'There is "a rat" in separate.'),
    k(2, 'Which sentence is a run-on?', 'I was tired I went to bed.', ['I was tired, so I went to bed.', 'I was tired. I went to bed.', 'I was tired; I went to bed.'], 'Two sentences have been run together with no punctuation.'),
    k(2, 'Which word is correct? "___ was a lot to see on the farm."', 'There', ['Their', 'They\'re', 'Thare'], 'There is used to say that something exists.'),
    k(2, 'Revising is mainly about...', 'improving ideas and organisation', ['correcting spelling only and nothing else at all', 'copying the text neatly', 'adding a title page'], 'Revising comes before editing and looks at content.'),
    k(3, 'Which sentence has an apostrophe mistake?', 'Fresh banana\'s for sale.', ['The dog\'s bowl is empty.', 'It\'s time to go.', 'The children\'s toys are here.'], 'Plurals do not take an apostrophe: bananas.'),
    k(3, 'Which is the corrected version of "We seen sheep and a old windmill"?', 'We saw sheep and an old windmill.', ['We seen sheep and an old windmill.', 'We saw sheep and a old windmill.', 'We see sheep and a old windmill.'], 'Saw is the past tense and an goes before a vowel sound.'),
    k(3, 'Which word is wrong in "Its a lovely day and the dog wagged it\'s tail"?', 'Its (first word) and it\'s (later)', ['lovely (the adjective before the noun day)', 'wagged', 'day'], 'The first should be It\'s (it is) and the second its (belonging to it).'),
    k(3, 'Which sentence has a tense that does not match?', 'We went to the farm and see the sheep.', ['We went to the farm and saw the sheep.', 'We go to the farm and see the sheep.', 'We went to the farm and watched the sheep.'], 'Went (past) and see (present) clash.'),
    k(3, 'Which sentence contains a double negative?', 'I don\'t have no pencil.', ['I don\'t have a pencil.', 'I have no pencil.', 'I do not have any pencil.'], 'Don\'t and no both make a negative.'),
    k(3, 'Which of these is a good way to find spelling errors?', 'Read the text backwards, one sentence at a time', ['Read only the first line of every paragraph', 'Skip any word that is long or unfamiliar', 'Ask someone to rewrite it'], 'Reading backwards slows you down and shows each word.'),
    k(4, 'Which is the correct version? "me and my cousin sipho climbs the windmill"', 'My cousin Sipho and I climbed the windmill.', ['Me and my cousin Sipho climbed the windmill.', 'My cousin sipho and I climbs the windmill.', 'My cousin Sipho and me climbed the windmill.'], 'Capital for Sipho, "and I" as subject, and the past tense.'),
    k(4, 'How many mistakes are in "last friday we goes to the farm"?', 'Three: last, goes and the missing comma', ['One: last', 'Two: goes and farm only, because the others are fine', 'None at all'], 'Last should be Last, a comma is needed after Friday, and goes should be went.'),
    k(4, 'Which sentence is punctuated correctly?', '"I\'m hungry," said Neo.', ['"I\'m hungry" said Neo.', '"I\'m hungry, said Neo."', 'I\'m hungry, "said Neo".'], 'The comma goes inside the quotation marks before said.'),
    k(4, 'A learner changes every sentence in her draft when editing. What is the problem?', 'She should change only what is wrong and keep what works', ['She should never edit at all', 'She should use only short words', 'She should leave all mistakes for the teacher to find later'], 'Editing is targeted: fix errors and improve, but do not start again.'),
    k(4, 'Which sentence is a fragment (incomplete)?', 'Because the road was flooded.', ['The road was flooded.', 'The road flooded after rain. It was a very bad flood.', 'Was the road flooded?'], 'It has no main clause: it leaves us waiting for the result.'),
    k(5, 'Which version corrects ALL the mistakes? "Their was alot of food, and we all eats it."', 'There was a lot of food, and we all ate it.', ['Their was a lot of food, and we all ate it.', 'There was alot of food, and we all ate it.', 'There was a lot of food, and we all eat it.'], 'Fix there, a lot, and the tense of ate.'),
    k(5, 'Which sentence is correctly edited? "The teacher give the learners homework and they was unhappy."', 'The teacher gave the learners homework and they were unhappy.', ['The teacher give the learners homework and they were unhappy.', 'The teacher gave the learners homework and they was unhappy.', 'The teacher gives the learners homework and they was unhappy.'], 'Both verbs must be fixed: gave, and were.'),
    k(5, 'Why is it a good idea to read your work aloud when you edit?', 'You hear missing words, awkward sentences and wrong endings', ['It makes the text longer', 'It removes the need for capital letters and full stops at the ends', 'It replaces proofreading'], 'Hearing the text reveals problems your eyes miss.'),
    k(5, 'The sentence "Its important to check it\'s spelling" has two errors. What is the correct form?', 'It\'s important to check its spelling.', ['Its important to check its spelling.', 'It\'s important to check it\'s spelling.', 'Its important to check it\'s spelling.'], 'It\'s means it is, and its shows belonging.'),
  ],
};

// ───────────────────────── sentence craft ─────────────────────────

const U3: Unit = {
  id: 'english-sentence-craft',
  title: B('Beter sinne bou', 'Sentence craft: joining, varying and expanding'),
  blurb: B('Maak kort sinne beter: verbind, varieer en brei uit.', 'Turn short, choppy sentences into smooth ones: join, vary and expand.'),
  pic: 'link',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 1, 'Simple and complex sentences'),
    cap('L', 5, 3, 'Simple and compound sentences'),
    cap('L', 6, 4, 'Compound and complex sentences in writing'),
  ],
  pages: [
    pg(
      'Choppy writing',
      `Read this: "It was Saturday. I went to the shop. I bought bread. I bought milk. I went home."\n\nIt is correct, but choppy. Good writers join ideas so that the text flows.\n\nWith conjunctions: "On Saturday I went to the shop and bought bread and milk, and then I went home."\nWith a subordinate clause: "After I bought bread and milk, I went home."\n\nThe aim is not just longer sentences but better sentences: a mixture of short and long.`,
      { pic: 'link' },
    ),
    pg(
      'Fixing run-ons and splices',
      `A run-on sentence joins two main clauses with no punctuation: "It was raining we stayed inside."\nA comma splice joins them with only a comma: "It was raining, we stayed inside."\n\nFour ways to fix them:\n1. Full stop: "It was raining. We stayed inside."\n2. Comma plus conjunction: "It was raining, so we stayed inside."\n3. Semicolon: "It was raining; we stayed inside."\n4. Subordinating conjunction: "Because it was raining, we stayed inside."\n\nCheck that each sentence has a subject and a verb and makes complete sense alone.`,
      { pic: 'umbrella-with-rain-drops' },
    ),
    pg(
      'Vary and expand',
      `Vary how sentences begin.\nSubject first: "The dog barked."\nAdverb first: "Suddenly, the dog barked."\nPhrase first: "At the back of the garden, the dog barked."\nClause first: "When the gate creaked, the dog barked."\n\nExpand with details by answering: Which? How? Where? When? Why?\n"The dog barked." becomes "The small brown dog barked furiously at the gate because a stranger was coming."\n\nAvoid repeating the same noun again and again: use pronouns (it, they) and synonyms. And avoid starting every sentence with "and then".`,
      { pic: 'dog-face' },
    ),
  ],
  asks: [
    k(1, 'Which word joins two ideas of equal importance?', 'and', ['because', 'although', 'before'], 'And is a coordinating conjunction.'),
    k(1, 'What is wrong with "It was raining we stayed inside"?', 'It is a run-on sentence', ['It uses a capital letter', 'It has too many commas', 'It has no verb'], 'Two main clauses are run together without punctuation.'),
    k(1, 'Which is a sentence?', 'The dog barked loudly.', ['The big brown dog.', 'Barking in the garden.', 'When the gate creaked.'], 'It has a subject and a verb and expresses a complete idea.'),
    k(1, 'Choppy writing is writing with...', 'many short sentences that do not flow', ['many long sentences full of commas and big words', 'no verbs at all', 'only questions'], 'Joining ideas helps the text to flow.'),
    k(2, 'Which sentence joins these two ideas best? "It was cold. I wore a jersey."', 'It was cold, so I wore a jersey.', ['It was cold I wore a jersey.', 'It was cold, I wore a jersey.', 'It was cold so, I wore a jersey.'], 'A comma plus so joins two main clauses correctly.'),
    k(2, 'Which is a comma splice?', 'It was raining, we stayed inside.', ['It was raining, so we stayed inside.', 'It was raining; we stayed inside.', 'Because it was raining, we stayed inside.'], 'Only a comma joins two main clauses.'),
    k(2, 'How can "I was late. I missed the bus." be joined with a subordinating conjunction?', 'I missed the bus because I was late.', ['I missed the bus, I was late. So I ran.', 'I was late I missed the bus.', 'I missed the bus and, I was late.'], 'Because makes one clause depend on the other.'),
    k(2, 'Which sentence begins with an adverb?', 'Suddenly, the dog barked.', ['The dog barked.', 'At the gate, the dog barked.', 'When it saw him, the dog barked.'], 'Suddenly is an adverb.'),
    k(2, 'Which sentence is the most expanded?', 'The small brown dog barked furiously at the gate.', ['The dog barked at the gate and then ran back to the house.', 'A dog barked.', 'It barked at the gate.'], 'It adds adjectives, an adverb and a place.'),
    k(2, 'What can you use to avoid repeating a noun?', 'A pronoun', ['A question mark', 'A heading', 'A bullet point'], 'Pronouns such as it and they replace nouns.'),
    k(3, 'Which version fixes the run-on? "We missed the bus we walked to school."', 'We missed the bus, so we walked to school.', ['We missed the bus we walked, to school. today', 'We missed, the bus we walked to school.', 'We missed the bus, we walked to school.'], 'A comma and so join two main clauses properly.'),
    k(3, 'Which sentence is a compound sentence?', 'I wanted ice cream, but the shop was closed.', ['After the shop closed, I went home. that night', 'The shop was closed.', 'Because I was hungry, I waited.'], 'It has two main clauses joined by but.'),
    k(3, 'Which sentence is a complex sentence?', 'When the bell rang, the learners ran outside.', ['The bell rang, and the learners ran outside. to play', 'The bell rang.', 'The bell rang; the learners ran.'], 'It has a main clause and a dependent clause starting with when.'),
    k(3, 'Which sentence begins with a clause?', 'When the gate creaked, the dog barked.', ['Suddenly, the dog barked. at the gate again', 'The dog barked.', 'At the back, the dog barked.'], 'When the gate creaked has a subject and a verb.'),
    k(3, 'What is the best way to join: "The soup was hot. We ate it slowly."?', 'The soup was hot, so we ate it slowly.', ['The soup was hot and so, we ate it slowly.', 'The soup hot was we ate slowly.', 'The soup was hot we ate it, slowly.'], 'A comma and so show the cause and result.'),
    k(4, 'Which is a correct way to fix "It was late, we went home"?', 'It was late; we went home.', ['It was late; we went home;', 'It was late, we went; home.', 'It was late we, went home.'], 'A semicolon can join two related main clauses.'),
    k(4, 'Which sentence is the best combination of: "Lerato has a bike. It is red. It has a basket."?', 'Lerato has a red bike with a basket.', ['Lerato has a bike, it is red, it has a basket.', 'Lerato has a bike red a basket.', 'Lerato has a bike and a red and it has.'], 'It joins the details smoothly.'),
    k(4, 'Which sentence uses a phrase to start?', 'In the middle of the night, a baboon raided the kitchen.', ['Baboons raid kitchens at night.', 'A baboon raided the kitchen, and we woke up. with a loud noise', 'Because it was dark, the baboon raided the kitchen.'], '"In the middle of the night" is a prepositional phrase.'),
    k(4, 'A learner starts every sentence with "Then". What is the best advice?', 'Vary your sentence openings with time words and clauses', ['Use only "then" so that all sentences match each other nicely', 'Remove every verb', 'Write all the sentences as questions'], 'Variety makes writing more interesting.'),
    k(4, 'Which sentence is expanded to answer "Why?"', 'She stayed at home because she was ill.', ['She stayed at home.', 'She stayed at home on Monday. and then went out later', 'She stayed at home quietly.'], 'Because gives the reason.'),
    k(5, 'Which of these is the BEST version of the passage? "Sipho ran. Sipho ran fast. Sipho ran to the station."', 'Sipho ran fast to the station.', ['Sipho ran, fast, ran to the station Sipho.', 'Sipho ran. Fast. To the station.', 'Sipho ran fast and Sipho ran to the station and Sipho.'], 'It removes repetition and keeps all the information.'),
    k(5, 'Which sentence has a comma splice AND needs a fix?', 'The sun set, the stars came out, we went inside.', ['The sun set, and the stars came out. that night in winter', 'As the sun set, the stars came out.', 'The sun set; the stars came out.'], 'Three clauses joined with commas only; they need conjunctions or full stops.'),
    k(5, 'Which sentence has the right structure for "a complex sentence with a contrast"?', 'Although the road was flooded, we reached school on time.', ['The road was flooded, we reached school.', 'The road was flooded and we reached school on time. and we were happy', 'The road was flooded. School on time.'], 'Although introduces a dependent clause showing contrast.'),
    k(5, 'A learner writes: "I like football, I play every day, my brother does too." What is the best correction?', 'I like football, and I play every day; my brother does too.', ['I like football I play every day my brother does too.', 'I like football, and, I play every day, my brother does too.', 'I like football. And I play. Every day. My brother does too.'], 'A conjunction and a semicolon give a clearer structure.'),
  ],
};

// ───────────────────────── speeches ─────────────────────────

const U4: Unit = {
  id: 'english-speeches',
  title: B('Toesprake skryf', 'Written speeches and talks'),
  blurb: B('Groet, haak, hoofgedeelte en slot: bou ŉ toespraak wat mense onthou.', 'Greeting, hook, main points and closing: build a speech that people remember.'),
  pic: 'microphone',
  ages: ['9-11'],
  caps: [
    cap('W', 5, 0, 'Writing short formal and informal speeches'),
    cap('W', 6, 0, 'Written speeches, vote of thanks and eulogies'),
    cap('R', 6, 0, 'Reading and analysing a speech: purpose, audience and language'),
  ],
  pages: [
    pg(
      'Think of the audience and purpose',
      `A speech is a text written to be spoken aloud. Before you write, ask:\n\nWho is my audience (classmates, parents, the whole school)?\nWhat is my purpose: to inform, to persuade, to entertain, to welcome, to thank, or to honour someone?\nHow long do I have? (A two-minute speech is about 250 words.)\n\nA formal speech (at an assembly or a prize-giving) uses polite, full sentences. An informal speech (among friends) can be chatty. Choose your register to match your audience.`,
      { pic: 'microphone' },
    ),
    pg(
      'The shape of a speech',
      `1. Greeting: "Good morning, Mr Mokoena, teachers and fellow learners."\n2. Opening hook: a question, a surprising fact or a short story to catch attention. "Have you ever thrown away a plastic bottle and wondered where it goes?"\n3. Main points: usually two or three, each in its own paragraph with a reason or example.\n4. Closing: a short summary and a strong last line that the audience will remember, often a call to action: "Let us make our school plastic-free."\n5. Thanks: "Thank you."\n\nUse signal words such as first, second, finally.`,
      { pic: 'clapping-hands' },
    ),
    pg(
      'Words that work when spoken',
      `Because the audience cannot re-read, use techniques that are easy to hear.\n\nRepetition: "We can recycle. We can reuse. We can reduce."\nThe rule of three: three items sound complete and memorable.\nRhetorical questions: "Who will clean our beaches if we do not?"\nDirect address: "you", "we", "our".\nShort sentences for impact.\nEmotive words: "precious", "shameful", "proud".\n\nSpecial speeches: a vote of thanks thanks a speaker or host on behalf of the audience; a welcome speech greets guests; a eulogy honours a person who has died, with kind memories.`,
      { pic: 'loudspeaker' },
    ),
    pg(
      'A model: a welcome speech',
      `Good morning, parents, teachers and friends. Welcome to our Heritage Day celebration!\n\nToday we celebrate who we are: our languages, our foods and our songs. First, look at the colours around you. Every dress, every shirt and every flag tells a story. Second, listen: you will hear isiXhosa, Afrikaans, Sesotho, English and many more. Third, taste: our tables are full of food from every corner of our country.\n\nWe are different, and that is what makes us strong. Let us enjoy this day together. Thank you.`,
      { pic: 'party-popper' },
    ),
  ],
  asks: [
    k(1, 'What is a speech written for?', 'To be spoken aloud to an audience', ['To be read silently in a library by yourself', 'To be hidden from other people', 'To be put in a story book'], 'A speech is written for speaking.'),
    k(1, 'What should a speech begin with?', 'A greeting', ['A list of sources', 'The final summary', 'A glossary'], 'A greeting acknowledges the audience first.'),
    k(1, 'What is the purpose of a vote of thanks?', 'To thank a speaker or host on behalf of the audience', ['To start an argument', 'To correct the speaker', 'To announce the next speaker and read the whole programme to the hall'], 'It expresses the audience\'s gratitude.'),
    k(1, 'Which is a rhetorical question?', 'Who will clean our beaches if we do not?', ['What is the time?', 'How many chairs are in the hall? And is it open to everyone?', 'Where is the principal?'], 'It is asked for effect, not for an answer.'),
    k(2, 'Which of these is a good opening hook?', 'Have you ever wondered where a plastic bottle goes after you throw it away?', ['My name is on the list.', 'I will now start my speech.', 'This speech has three parts. and I will now begin with the first one right away'], 'A question makes the audience think.'),
    k(2, 'In a speech, the closing should usually...', 'sum up and leave a memorable last line', ['add several brand new points that we have not yet discussed', 'apologise for being late', 'repeat the greeting again'], 'The closing wraps up and sticks in the memory.'),
    k(2, 'Which greeting is the most formal?', 'Good morning, Mr Mokoena, teachers and fellow learners.', ['Hey guys!', 'Hi everyone, how is it going? I hope you are all doing well today.', 'What\'s up, class?'], 'It uses polite titles and full address.'),
    k(2, 'How many main points does a short speech usually have?', 'Two or three', ['Twenty', 'One hundred and one', 'None'], 'Short speeches keep to a few points.'),
    k(2, 'What do we call "We can recycle. We can reuse. We can reduce."?', 'Repetition in a list of three', ['A contradiction', 'A dictionary entry with a long definition', 'A passive sentence'], 'The repeated pattern and the three items make it memorable.'),
    k(2, 'Which signal words help the audience follow main points?', 'First, second, finally', ['However, but, although', 'Is, are, was', 'Red, blue, green'], 'Sequence words show the order.'),
    k(3, 'A speech to Grade 1 learners should be...', 'simple and friendly, with short sentences', ['full of long technical words', 'written in a very formal register and full of long words', 'without any examples'], 'Match the register to the audience.'),
    k(3, 'Which sentence is a call to action?', 'Let us make our school plastic-free.', ['Plastic is a material.', 'The bin is next to the door.', 'In the past, bottles were made of glass.'], 'It urges the audience to do something.'),
    k(3, 'Why does a speaker use direct address ("you", "we")?', 'To make the audience feel involved', ['To make the speech more difficult', 'To avoid giving facts', 'To make the speech sound like a recipe'], 'It builds a connection with listeners.'),
    k(3, 'What is a eulogy?', 'A speech honouring a person who has died', ['A speech about a new school rule for next term', 'A speech to start a race', 'A speech selling a product'], 'A eulogy shares kind memories.'),
    k(3, 'Which of these suits a speech at a school assembly?', 'Short, clear sentences and polite language', ['Slang and text-message abbreviations that only friends use', 'Whispering the whole time', 'A list of numbers with no explanation'], 'A formal setting needs clear and respectful language.'),
    k(4, 'In the model welcome speech, which words show the three main points?', 'First, look; second, listen; third, taste', ['Good morning; thank you; welcome to everyone', 'Dress, shirt, flag', 'Colours, songs, languages, flags'], 'The speech uses first, second and third to look, listen and taste.'),
    k(4, 'Which sentence from the model speech is the closing idea?', 'We are different, and that is what makes us strong.', ['Welcome to our Heritage Day celebration! Thank you all.', 'First, look at the colours around you.', 'Every dress tells a story.'], 'It sums up the message of the speech.'),
    k(4, 'A speaker wants to persuade the audience to save water. Which technique is best?', 'Give a surprising fact and end with a call to action', ['Read the dictionary definition of water to the audience', 'Tell a joke about something else', 'Use only long words'], 'Facts and a call to action are persuasive.'),
    k(4, 'Which line is NOT suitable for a speech to the school?', 'Whatever, I do not really care about this.', ['We have much to be proud of today. as a school', 'Let me thank everyone who helped.', 'I would like to begin with a story.'], 'It is rude and unfocused.'),
    k(4, 'A learner has only two minutes. What should she do?', 'Choose two or three key points and keep sentences short', ['Cram in as many facts as possible', 'Speak very quickly without a plan', 'Add a long introduction about herself and a long list of thanks'], 'Limited time needs a focused speech.'),
    k(4, 'Why is the rule of three useful in speeches?', 'Three items sound balanced and are easy to remember', ['Three is the only number allowed', 'It makes speeches shorter than a minute for every audience', 'It means the speech has no ending'], 'The rhythm of three is memorable.'),
    k(5, 'Compare "We should look after the planet" and "Our planet is precious, and it is ours to protect." Which is more effective, and why?', 'The second, because emotive words and "ours" involve the audience', ['The first, because it is shorter', 'The second, because it is longer', 'Both are the same because they mean the same thing to all the listeners'], 'Emotive language and inclusive pronouns persuade.'),
    k(5, 'A vote of thanks says: "On behalf of everyone here, thank you for a wonderful talk." What does "on behalf of" mean?', 'speaking for the whole audience', ['talking behind the speaker', 'speaking in a language of the past', 'sitting next to the speaker'], 'The thanker represents the audience.'),
    k(5, 'Which opening would hold a Grade 6 audience best in a speech about reading?', 'Imagine a door that opens onto any place in the world: that door is a book.', ['I am here to talk about reading. I hope that you will listen to what I say today.', 'Today I want to say some words.', 'This speech is long.'], 'It uses vivid imagery to make the audience curious.'),
    k(5, 'A speaker says "Um, I forgot my speech" in the middle. What helps most to prevent this?', 'Prepare cue cards with key words and practise aloud', ['Write the whole speech in tiny letters on the back of her hand', 'Speak faster so that you do not forget', 'Avoid practising before the day'], 'Cue cards and practice build confidence.'),
  ],
};

// ───────────────────────── formal letters, memos and minutes ─────────────────────────

const LETTER = `
<rect x="60" y="8" width="280" height="284" rx="6" fill="#fffdf5" ${S}/>
<path d="M250 28 h70 M250 40 h70 M250 52 h55" fill="none" ${S}/>
<path d="M250 72 h60" fill="none" ${S}/>
<path d="M80 92 h80 M80 104 h90 M80 116 h60" fill="none" ${S}/>
<path d="M80 140 h60" fill="none" ${S}/>
<path d="M80 160 h150" fill="none" stroke-width="4" stroke="#c0392b"/>
<path d="M80 184 h240 M80 198 h240 M80 212 h240 M80 226 h200" fill="none" ${S}/>
<path d="M80 252 h100 M80 270 h70" fill="none" ${S}/>
`;

const U5: Unit = {
  id: 'english-formal-documents',
  title: B('Amptelike briewe, memo\'s en notules', 'Formal letters, memos, agendas and minutes'),
  blurb: B('Hoe ŉ amptelike brief, memo en vergadering se agenda en notule lyk.', 'How an official letter, a memo, an agenda and minutes are laid out.'),
  pic: 'file-folder',
  ages: ['9-11'],
  caps: [
    cap('W', 5, 4, 'Writing formal letters of request, complaint and thanks'),
    cap('W', 6, 0, 'Transactional texts: formal letters, memoranda, agendas and minutes'),
    cap('R', 6, 0, 'Reading transactional texts: audience, purpose and format'),
  ],
  pages: [
    pg(
      'The official letter',
      `A formal (official) letter is written to someone you do not know well: a principal, a manager, a council or a company. It is polite, clear and short.\n\nLayout (tap the parts):\n1. Your address (top right), then the date.\n2. The receiver's name, title and address (left).\n3. Salutation: "Dear Sir/Madam" or "Dear Mr Dlamini".\n4. Subject line (heading): what the letter is about.\n5. Body: paragraph 1 states the reason; paragraph 2 gives details; paragraph 3 says what you want (or thanks).\n6. Closing: "Yours faithfully" if you began "Dear Sir/Madam"; "Yours sincerely" if you used a name.\n7. Your signature and printed name.`,
      {
        pic: 'envelope',
        diagram: dg(LETTER, [
          ['addr', 285, 40, 'Your address', 'The writer\'s address, at the top right. Do not write your name here.'],
          ['date', 280, 72, 'Date', 'Write the date in full: 12 March 2026.'],
          ['to', 120, 105, 'Receiver\'s address', 'The name, title and address of the person or company you are writing to.'],
          ['sal', 110, 140, 'Salutation', 'Dear Sir/Madam, or Dear Ms Naidoo when you know the name.'],
          ['subj', 155, 160, 'Subject line', 'A short heading that states what the letter is about, often underlined or in bold.'],
          ['body', 200, 205, 'Body', 'Short, polite paragraphs: why you are writing, the details, and what you want.'],
          ['close', 130, 252, 'Closing and signature', 'Yours faithfully (after Dear Sir/Madam) or Yours sincerely (after a name), then your signature and name.'],
        ]),
      },
    ),
    pg(
      'Requests, complaints and thanks',
      `Language of formal letters: polite, no slang, no short forms.\nRequest: "I would be grateful if you could..." "Could you please..."\nComplaint: state the problem calmly with facts, then what you want done. "I bought a pair of shoes on 5 May. The sole came off after one week. I would like a replacement or a refund."\nThanks: "Thank you very much for the talk on Friday. The learners enjoyed it greatly."\n\nAvoid anger and insults. Be clear and specific: what, when, where. End by saying what you expect: "I look forward to your reply."`,
      { pic: 'handshake' },
    ),
    pg(
      'Memos, agendas and minutes',
      `A memo (memorandum) is a short note inside an organisation, such as a school.\nHeading: MEMO. Then To, From, Date, Subject. Then a short message of two or three sentences. No salutation or closing.\n\nAn agenda lists what will be discussed at a meeting, in order:\n1. Welcome and apologies\n2. Minutes of the last meeting\n3. Matters arising\n4. Main item(s)\n5. General\n6. Closure\n\nMinutes are the written record of the meeting: date, time, venue, who attended, who sent apologies (could not come), what was discussed and decided, who will do what by when. They are written in the past tense and in the third person: "It was decided that the fete would be held on 4 June."`,
      { pic: 'clipboard' },
    ),
  ],
  asks: [
    k(1, 'Where does the writer\'s address go in a formal letter?', 'At the top right', ['At the bottom left', 'In the middle of the body', 'After the signature'], 'The sender\'s address is at the top right.'),
    k(1, 'Which closing goes with "Dear Sir/Madam"?', 'Yours faithfully', ['Yours sincerely always', 'Love from', 'See you soon'], 'Dear Sir/Madam is closed with Yours faithfully.'),
    k(1, 'Which closing goes with "Dear Mr Dlamini"?', 'Yours sincerely', ['Yours faithfully', 'Cheers', 'Bye'], 'When a name is used, close with Yours sincerely.'),
    k(1, 'What is a memo?', 'A short note within an organisation', ['A long novel with forty chapters and a map', 'A poem in four lines', 'A newspaper advert'], 'A memo is brief and used inside a school or company.'),
    k(2, 'What does the subject line of a letter do?', 'It tells what the letter is about', ['It gives the writer\'s age', 'It names the receiver\'s family and all her friends', 'It says goodbye'], 'It is a heading for the topic.'),
    k(2, 'Which is the most suitable greeting in a letter to an unknown manager?', 'Dear Sir/Madam', ['Hey there', 'To whom it never concerns', 'Hello mate'], 'It is polite and formal.'),
    k(2, 'Which sentence is polite enough for a formal request?', 'I would be grateful if you could send me a brochure.', ['Send me a brochure now. I am waiting for it right now.', 'Gimme a brochure.', 'Why have you not sent a brochure yet?'], 'It is polite and clear.'),
    k(2, 'Minutes are written in...', 'the past tense', ['the future tense', 'the command form', 'a rhyming pattern'], 'They record what happened.'),
    k(2, 'What do "apologies" mean in an agenda?', 'People who could not attend and said so', ['People who made a mistake in the last meeting', 'People who spoke the loudest', 'People who left early without saying'], 'Apologies lists absent members who sent notice.'),
    k(2, 'Which does a memo NOT have?', 'A closing like "Yours faithfully"', ['A heading MEMO in capital letters at the top', 'A "To" line', 'A subject'], 'Memos are brief and have no formal closing.'),
    k(3, 'Which of these is the best first paragraph of a letter of complaint?', 'I am writing to complain about a pair of shoes I bought on 5 May.', ['You are the worst shop in the whole world! I will never come back to this awful place.', 'Hello! How is everyone at your shop?', 'I like shoes a lot and I have many pairs.'], 'It states the reason for writing and the facts.'),
    k(3, 'Which agenda item usually comes first?', 'Welcome and apologies', ['General business at the end', 'Closure', 'Matters arising'], 'Meetings begin with welcome and apologies.'),
    k(3, 'Which sentence belongs in minutes?', 'It was decided that the fete would be held on 4 June.', ['Please remember to bring your own chairs. to the next meeting', 'Dear members, you are invited.', 'Can we have the fete on 4 June?'], 'Minutes record decisions in the past tense.'),
    k(3, 'A learner writes a formal letter with "Hey Mr Principal, wassup?" What is the problem?', 'The language is too casual for a formal letter', ['The letter is too long', 'The letter has no pictures', 'The letter is written in black ink on plain white paper'], 'Formal letters need respectful language.'),
    k(3, 'Where should the date go in a formal letter?', 'Under the writer\'s address, at the top', ['At the very end after the signature in small letters', 'In the subject line only', 'Next to the closing'], 'Address first, then date.'),
    k(4, 'A letter begins "Dear Ms Naidoo". How should it end?', 'Yours sincerely, then the signature and name', ['Yours faithfully, then only the date and her phone number', 'Love, then the signature', 'Thanks, then no name'], 'A named salutation takes Yours sincerely.'),
    k(4, 'Which statement about a complaint letter is true?', 'It should state facts calmly and say what you want done', ['It should be written in capital letters from the first word to the last', 'It should insult the company', 'It should say as little as possible'], 'Calm facts and a clear request get results.'),
    k(4, 'Which part of minutes tells who must do what?', 'The action points or decisions', ['The title page', 'The list of apologies', 'The date of the letter and the writer\'s address'], 'Minutes record who will do what by when.'),
    k(4, 'What is wrong with this memo? "Dear Ms Pillay, There is a staff meeting. Yours sincerely, Mr Zulu"', 'A memo has no salutation or closing and needs To, From, Date and Subject', ['It is too short for a school to be called a proper memo at all and it needs many more pages', 'It mentions a meeting', 'It was signed by a man'], 'A memo has a different format from a letter.'),
    k(4, 'Which is the best subject line for a letter requesting a school visit to a museum?', 'Request for a Grade 5 visit to the museum', ['Hello', 'Please read this', 'A letter from a learner to the museum manager'], 'It states the topic clearly and briefly.'),
    k(5, 'The principal writes a memo to teachers. Which line is best for the Subject?', 'Change of time for Friday\'s assembly', ['Assembly for all learners and teachers', 'Please listen carefully, everyone.', 'Dear Teachers'], 'It is specific and informative.'),
    k(5, 'A learner is writing to a company about a broken toy. Which order of paragraphs is best?', 'Reason for writing, details of the problem, what she wants done', ['What she wants done, a poem, a goodbye and her address, signed at the top', 'A joke, the reason, her address', 'The signature, the date, the problem'], 'A clear order helps the reader act.'),
    k(5, 'Why do formal letters avoid slang and short forms like "don\'t" and "can\'t"?', 'They sound more respectful and serious', ['They are against the law in all South African schools', 'They are harder to read', 'They make a letter shorter'], 'Register must fit the situation.'),
    k(5, 'In minutes, which line is the best record of a decision?', 'Mr Zulu will book the hall by Friday 10 March.', ['Mr Zulu loves booking halls.', 'Does anyone want to book the hall? on Friday 10 March', 'The hall is big and has blue chairs.'], 'It names who, what and by when.'),
  ],
};

export const UNITS_ENGLISH33: Unit[] = [U1, U2, U3, U4, U5];
