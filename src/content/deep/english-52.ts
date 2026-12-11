// Deep course "english" (English Home Language, CAPS Gr 1-3), units 52+, ages 6-8 only: coverage gap-fill.
// Reading and viewing: very short stories for Gr 1, 2 and 3, fact texts, main idea, predicting and opinions.
// The question text repeats the sentence it needs, because questions are shown without the lesson.
import { B, type Ask, type Both, type CapsRef, type Page, type Unit } from './kit';

// The lesson language is English only: the same English text fills both the `af` and `en` fields.
const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why, picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: never } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
});
const EN = 'English Home Language';
const cap = (grade: number, term: CapsRef['term'], topic: string): CapsRef => ({ grade, term, subject: EN, topic });

const STORY1: Unit = {
  id: 'english-g-story-gr1',
  title: B('Klein stories: Graad 1', 'Tiny stories: Grade 1'),
  blurb: B('Lees drie baie kort stories en antwoord.', 'Read three very short stories and answer.'),
  pic: 'hatching-chick',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Reading and Viewing: listens to and discusses a story'), cap(1, 2, 'Reading and Viewing: main idea and main characters'), cap(1, 3, 'Reading and Viewing: sequence, cause and effect')],
  pages: [
    pg('Sipho and the hen', 'Sipho has a hen. The hen is brown. It sits in a box. The hen has an egg.', { pic: 'hatching-chick' }),
    pg('The wet day', 'It is a wet day. Mia has a big umbrella. She jumps in a puddle. Splash! Her socks are wet. Mia laughs.', { pic: 'umbrella-with-rain-drops' }),
    pg('Gogo\'s pot', 'Gogo has a big pot. She puts in water. Then she puts in rice. The rice gets hot. We eat it with a spoon.', { pic: 'cooked-rice' }),
  ],
  asks: [
    k(1, 'Sipho has a hen. What does Sipho have?', 'a hen', ['a dog', 'a cat', 'a goat'], 'The story says Sipho has a hen.', 'hatching-chick'),
    k(1, 'The hen is brown. What colour is the hen?', 'brown', ['black', 'white', 'red'], 'The hen is brown.'),
    k(1, 'The hen sits in a box. Where does the hen sit?', 'in a box', ['on a bed', 'in a tree', 'on a chair'], 'It sits in a box.'),
    k(1, 'Mia has a big umbrella. What does Mia have?', 'an umbrella', ['a kite', 'a ball', 'a hat and coat'], 'Mia has a big umbrella.', 'umbrella-with-rain-drops'),
    k(2, 'Mia jumps in a puddle. Splash! What is wet?', 'her socks', ['her book', 'her hat', 'her school bag'], 'Her socks are wet.'),
    k(2, 'Gogo puts in water. Then she puts in rice. What goes in first?', 'water', ['rice', 'a spoon', 'salt'], 'The water goes in first.'),
    k(2, 'Gogo has a big pot. What does Gogo have?', 'a big pot', ['a big bag', 'a big hat', 'a big dog'], 'Gogo has a big pot.'),
    k(2, 'We eat the rice with a spoon. What do we eat with?', 'a spoon', ['a stick', 'a cup', 'a hand'], 'We use a spoon.', 'spoon'),
    k(2, 'Who is in the story The wet day?', 'Mia', ['Sipho', 'Gogo', 'Zola'], 'Mia is the girl in the story.'),
    k(3, 'It is a wet day. What is the weather?', 'rainy', ['sunny', 'windy', 'hot'], 'A wet day means rain.', 'cloud-with-rain'),
    k(3, 'Mia jumps in a puddle. Why are her socks wet?', 'The puddle is wet.', ['She is very cold.', 'She is very hot.', 'The sun is out today.'], 'A puddle has water in it.'),
    k(3, 'Which is the best title for the story about the hen?', 'Sipho and the hen', ['The wet day at school', 'Gogo\'s big pot', 'A big umbrella'], 'The story is about Sipho and his hen.'),
    k(3, 'Mia laughs. How does Mia feel?', 'happy', ['sad', 'angry', 'scared'], 'We laugh when we are happy.', 'grinning-face'),
    k(3, 'The hen has an egg. What may come out one day?', 'a chick', ['a puppy', 'a fish', 'a frog'], 'A hen\'s egg can hatch into a chick.', 'baby-chick'),
    k(4, 'Gogo puts in rice. The rice gets hot. What did Gogo make?', 'a hot meal', ['a cold drink', 'a cake', 'a sandwich'], 'She cooked rice.'),
    k(4, 'Which happens last in Gogo\'s pot?', 'We eat the rice.', ['She puts in water.', 'She puts in rice.', 'The pot is empty.'], 'We eat when the rice is cooked.'),
    k(4, 'Mia has an umbrella and a puddle is near. What will she do?', 'play in the rain', ['go to sleep', 'eat her lunch', 'read a long story book'], 'She jumps in the puddle.'),
    k(5, 'Which sentence is NOT in the stories?', 'The cat is on the mat.', ['The hen is brown.', 'Mia laughs.', 'We eat it with a spoon.'], 'There is no cat in these stories.'),
  ],
};

const STORY2: Unit = {
  id: 'english-g-story-gr2',
  title: B('Kort stories: Graad 2', 'Short stories: Grade 2'),
  blurb: B('Drie stories met wie, wat, waar en hoekom.', 'Three stories with who, what, where and why.'),
  pic: 'running-shoe',
  ages: ['6-8'],
  caps: [cap(2, 1, 'Reading and Viewing: key details and sequence'), cap(2, 2, 'Reading and Viewing: main characters, setting and cause and effect'), cap(2, 4, 'Reading and Viewing: opinions with reasons')],
  pages: [
    pg('The lost shoe', 'Neo got ready for school. He could not find his left shoe. He looked under his bed and behind the door. At last he found it in the garden. The dog had it! Neo laughed and put it on.', { pic: 'running-shoe' }),
    pg('Gogo\'s garden', 'Every morning Gogo waters her garden. She grows pumpkins, spinach and tomatoes. Last week the tomatoes were green. Now they are red and ripe. Today Gogo picked six tomatoes for supper.', { pic: 'tomato' }),
    pg('The big match', 'Lebo plays soccer for her school. On Saturday it rained and the field was muddy. Lebo slipped, but she got up and scored a goal. Her team won two to one.', { pic: 'soccer-ball' }),
  ],
  asks: [
    k(1, 'Neo could not find his left shoe. What could Neo not find?', 'his left shoe', ['his hat', 'his school bag', 'his green jersey'], 'The story says his left shoe.', 'running-shoe'),
    k(1, 'Neo found it in the garden. Where was the shoe?', 'in the garden', ['under the bed', 'behind the door', 'in the car'], 'He found it in the garden.'),
    k(1, 'Gogo waters her garden every morning. When does she water it?', 'every morning', ['every night', 'every Sunday', 'every second day'], 'She waters it every morning.'),
    k(1, 'Gogo picked six tomatoes. How many did she pick?', 'six', ['four', 'ten', 'two'], 'The story says six.'),
    k(2, 'Who had the shoe?', 'the dog', ['the cat', 'Gogo', 'the teacher'], 'The dog had it!', 'dog'),
    k(2, 'Last week the tomatoes were green. What colour are they now?', 'red', ['blue', 'white', 'black'], 'Now they are red and ripe.', 'tomato'),
    k(2, 'It rained on Saturday. What was the field like?', 'muddy', ['dry', 'dusty', 'icy'], 'The field was muddy.'),
    k(2, 'Her team won two to one. Which team won?', 'Lebo\'s team', ['the other team', 'nobody', 'Neo\'s team'], 'Lebo\'s team won.'),
    k(2, 'Where does Neo look first? He looked under his bed and behind the door.', 'under his bed', ['behind the door', 'in the garden', 'in the car'], 'Under his bed comes first.'),
    k(3, 'Neo laughed when he found his shoe. Why did he laugh?', 'The dog had it.', ['He was very cross.', 'He was late for school.', 'He was sad.'], 'It was funny that the dog had the shoe.'),
    k(3, 'The tomatoes are red and ripe. What does ripe mean?', 'ready to eat', ['too small', 'still hard', 'very dry and old'], 'Ripe fruit is ready to eat.'),
    k(3, 'Lebo slipped, but she got up. What kind of girl is Lebo?', 'brave', ['lazy', 'selfish', 'rude'], 'She did not give up.'),
    k(3, 'Which is the best title for the story about Gogo?', 'Gogo\'s garden', ['The lost shoe', 'The big match', 'A rainy day'], 'The story is about Gogo and her garden.'),
    k(3, 'Where is Gogo when she picks tomatoes?', 'in her garden', ['at school', 'at the beach', 'in a shop in town'], 'The tomatoes grow in her garden.'),
    k(4, 'What happened first? Neo looked under his bed. Neo put on his shoe.', 'He looked under his bed.', ['He put on his school shoe.', 'He laughed at the dog.', 'He went to school.'], 'He had to find it before he put it on.'),
    k(4, 'The tomatoes were green and now they are red. What happened to them?', 'They grew ripe.', ['They got smaller.', 'They went bad.', 'They were eaten.'], 'They ripened over time.'),
    k(4, 'Lebo scored a goal. Do you think she was happy?', 'yes, her team won', ['no, it rained', 'no, she slipped', 'we cannot know at all'], 'She scored and her team won.'),
    k(5, 'The field was muddy. Why did Lebo slip?', 'Mud is slippery.', ['She was tired.', 'She was tall.', 'She had no shoes.'], 'Mud is wet and slippery.'),
  ],
};

const STORY3: Unit = {
  id: 'english-g-story-gr3',
  title: B('Stories wat jou laat dink: Graad 3', 'Stories that make you think: Grade 3'),
  blurb: B('Lees tussen die reëls en gee jou mening.', 'Read between the lines and give your opinion.'),
  pic: 'purse',
  ages: ['6-8'],
  caps: [cap(3, 1, 'Reading and Viewing: main idea and characters'), cap(3, 3, 'Reading and Viewing: plot and opinion with reasons'), cap(3, 4, 'Reading and Viewing: characters, problem, values')],
  pages: [
    pg('The honest boy', 'Kabelo found a purse outside the spaza shop. Inside was R50 and a card with a phone number. He was hungry and could buy a vetkoek. But the purse was not his. He took it to the shop and gave it to Mrs Naidoo. "It is mine," she said. "You are an honest boy."', { pic: 'purse' }),
    pg('The storm', 'Dark clouds rolled over the hills. Pule and his sister Lindi were far from home. The wind howled and big drops fell. "Run!" shouted Pule. They hid in a cave and sat close together. Lightning flashed, but they were dry. After the storm a rainbow stretched across the sky.', { pic: 'cloud-with-lightning' }),
    pg('Tortoise and the marula', 'Tortoise wanted the ripe marula fruit at the top of the tree, but he could not climb. Monkey laughed. "Too slow!" Tortoise did not shout back. He waited under the tree. When the wind blew, the ripe fruit fell. Tortoise ate until he was full.', { pic: 'turtle' }),
  ],
  asks: [
    k(1, 'Kabelo found a purse. Where did he find it?', 'outside the spaza shop', ['in the garden at home', 'at school on the field', 'inside a full taxi'], 'He found it outside the spaza shop.', 'purse'),
    k(1, 'Pule and Lindi hid in a cave. Where did they hide?', 'in a cave', ['in a car', 'in a shop', 'in a tree'], 'They hid in a cave.'),
    k(1, 'Tortoise wanted the ripe marula fruit. What did Tortoise want?', 'the fruit', ['the monkey', 'the wind', 'the tree'], 'He wanted the marula fruit.'),
    k(1, 'After the storm there was a rainbow. What came after the storm?', 'a rainbow', ['a cave', 'a monkey', 'a vetkoek'], 'A rainbow stretched across the sky.', 'rainbow'),
    k(2, 'Kabelo was hungry. What could he buy with R50?', 'a vetkoek', ['a car', 'a house', 'a bicycle'], 'The story says he could buy a vetkoek.'),
    k(2, 'Who owned the purse?', 'Mrs Naidoo', ['Kabelo', 'Lindi', 'Mrs Naidoo\'s son'], '"It is mine," she said.'),
    k(2, 'Monkey said "Too slow!" Who did he laugh at?', 'Tortoise', ['Pule', 'Kabelo', 'Mrs Naidoo'], 'He laughed at Tortoise.'),
    k(2, 'Pule shouted "Run!" Why did he shout?', 'The storm was coming.', ['He saw a cave nearby.', 'He lost his purse.', 'He was very hungry.'], 'Big drops had started to fall.'),
    k(3, 'Kabelo gave the purse back. What does that show?', 'He is honest.', ['He is greedy.', 'He is rude.', 'He is lazy.'], 'An honest person returns what is not theirs.'),
    k(3, 'Tortoise did not shout back. What kind of animal is he?', 'calm and patient', ['angry and loud', 'quick and noisy', 'shy and a bit scared'], 'He waited quietly.'),
    k(3, 'The wind howled. What does howled mean here?', 'made a loud sound', ['stopped completely', 'smelled very sweet', 'was cold'], 'A howling wind is loud.'),
    k(3, 'Why did the marula fruit fall?', 'The wind blew.', ['Monkey threw it.', 'Tortoise climbed.', 'It rained.'], 'The wind shook the tree.'),
    k(3, 'Which is the best title for the story about Pule and Lindi?', 'The storm', ['The honest boy', 'The spaza shop', 'Marula fruit'], 'The story is about a storm.'),
    k(4, 'Why was Kabelo\'s choice a hard one?', 'He was hungry and had no money.', ['He was in a hurry to get home.', 'He could not read the card.', 'He was tired and wanted to sleep.'], 'He could have bought food, but chose to be honest.'),
    k(4, 'The marula fruit fell. Why did Monkey stay hungry?', 'He stayed in the branches.', ['He was too full to eat more.', 'He was asleep in the sun.', 'He did not like marula fruit.'], 'Tortoise was waiting where the fruit fell.'),
    k(4, 'What will Mrs Naidoo probably do next?', 'say thank you again', ['shout at him', 'call the police', 'close the shop and go home'], 'She was glad to get her purse back.'),
    k(4, 'What can we learn from the story about Tortoise?', 'Being patient can pay off.', ['Monkeys are always mean.', 'Tortoises can climb trees.', 'Marula fruit is very sour.'], 'Waiting quietly won him the fruit.'),
    k(5, 'Pule and Lindi stayed dry. Why?', 'They hid in a cave.', ['The rain stopped.', 'They had umbrellas.', 'They went home.'], 'The cave gave shelter.', 'cloud-with-rain'),
  ],
};

const FACTS: Unit = {
  id: 'english-g-read-facts',
  title: B('Feite lees', 'Reading facts'),
  blurb: B('Pikkewyne, bobbejaanbome en ŉ tafelberg.', 'Penguins, baobabs and a table mountain.'),
  pic: 'penguin',
  ages: ['6-8'],
  caps: [cap(3, 2, 'Reading and Viewing: sources of information'), cap(3, 4, 'Reading and Viewing: fiction and non-fiction'), cap(2, 1, 'Reading and Viewing: key details')],
  pages: [
    pg('African penguins', 'African penguins live at Boulders Beach near Cape Town. They cannot fly, but they swim very fast. They eat small fish. Their call sounds like a donkey.', { pic: 'penguin' }),
    pg('The baobab', 'The baobab tree grows in Limpopo. Its trunk is very wide and can store water. In winter it has no leaves. Some baobabs live for more than a thousand years.', { pic: 'deciduous-tree' }),
    pg('Table Mountain', 'Table Mountain is in Cape Town. It has a flat top. A cable car takes people up. Sometimes a cloud covers the top like a tablecloth.', { pic: 'mountain' }),
  ],
  asks: [
    k(1, 'African penguins live near Cape Town. Where do they live?', 'near Cape Town', ['near Durban', 'near Polokwane', 'near Kimberley'], 'They live at Boulders Beach.', 'penguin'),
    k(1, 'Penguins cannot fly. What can they do very fast?', 'swim', ['run', 'climb', 'jump'], 'They swim very fast.'),
    k(1, 'The baobab grows in Limpopo. Where does it grow?', 'Limpopo', ['Gauteng', 'Free State', 'Cape Town'], 'The text says Limpopo.'),
    k(1, 'Table Mountain has a flat top. What shape is the top?', 'flat', ['pointy', 'round', 'curved'], 'The top is flat.', 'mountain'),
    k(2, 'Penguins eat small fish. What do they eat?', 'small fish', ['grass', 'bread', 'insects and worms'], 'They eat small fish.', 'fish'),
    k(2, 'A baobab trunk can store water. What does it store?', 'water', ['sand', 'milk', 'seeds'], 'The wide trunk stores water.'),
    k(2, 'A cable car takes people up. What takes people up Table Mountain?', 'a cable car', ['a train', 'a taxi', 'a small plane'], 'A cable car goes up the mountain.'),
    k(2, 'In winter the baobab has no leaves. When does it have no leaves?', 'in winter', ['in summer', 'in spring', 'all year'], 'It loses its leaves in winter.'),
    k(2, 'The penguin\'s call sounds like a donkey. What does it sound like?', 'a donkey', ['a lion', 'a bird', 'a barking dog'], 'The call sounds like a donkey.'),
    k(3, 'Which sentence is a fact?', 'Penguins eat small fish.', ['Penguins are the best animals.', 'Penguins are beautiful.', 'Everyone loves penguins.'], 'A fact can be checked. The others are opinions.'),
    k(3, 'Which sentence is an opinion?', 'Table Mountain is beautiful.', ['Table Mountain is in Cape Town.', 'It has a flat top.', 'A cable car goes up.'], 'Beautiful is what someone thinks.'),
    k(3, 'What is a tablecloth cloud?', 'a cloud on top of Table Mountain', ['a cloth for a table in a kitchen', 'a cloud that is over the sea', 'a very black rain cloud'], 'The cloud covers the top like a cloth.'),
    k(3, 'Which is the best title for the text about the baobab?', 'The baobab tree', ['Penguins at the beach', 'Table Mountain', 'Fish in the sea'], 'The text is about the baobab.'),
    k(3, 'Which book would tell us about penguins?', 'a book about animals', ['a book about cars', 'a book about cooking', 'a book about space'], 'A book about animals has penguins.'),
    k(4, 'A baobab may live a thousand years. What does that tell us?', 'It is very old.', ['It is very small.', 'It grows fast.', 'It has fruit.'], 'A thousand years is a very long time.'),
    k(4, 'Why can penguins swim so fast?', 'They have flippers.', ['They have wings for flying.', 'They have long legs.', 'They have fur.'], 'Penguins use their flippers to swim.'),
    k(4, 'Which of these is true for BOTH penguins and baobabs?', 'They live in South Africa.', ['They have leaves in winter.', 'They can fly very high.', 'They eat small fish.'], 'Both are found in South Africa.'),
    k(5, 'Where would you look to find the page about baobabs?', 'the index', ['the cover', 'the last page', 'the title'], 'An index lists topics and page numbers.'),
  ],
};

const MAINIDEA: Unit = {
  id: 'english-g-main-idea',
  title: B('Hoofgedagte en titel', 'Main idea and title'),
  blurb: B('Waaroor gaan dit regtig?', 'What is it really about?'),
  pic: 'light-bulb',
  ages: ['6-8'],
  caps: [cap(1, 2, 'Reading and Viewing: main idea'), cap(3, 1, 'Reading and Viewing: main idea and details'), cap(3, 1, 'Listening and Speaking: is this the best title?')],
  pages: [
    pg('The main idea', 'The main idea is what a text is mostly about. Read: My dog Rex loves water. He swims in the dam. He plays in the rain. The main idea is that Rex loves water.', { pic: 'dog' }),
    pg('Details', 'Details tell more about the main idea. Rex swims in the dam. Rex plays in the rain. These are details about Rex and water.', { pic: 'sweat-droplets' }),
    pg('The best title', 'A title tells the main idea in a few words. A good title for this text is Rex Loves Water. A title that is too small, like The Dam, is not best.', { pic: 'books' }),
  ],
  asks: [
    k(1, 'What is the main idea of a text?', 'what it is mostly about', ['the last word on the page', 'the first letter of each line', 'the title page of the book'], 'It is what the text is mostly about.'),
    k(1, 'Rex swims in the dam. Is this a detail?', 'yes', ['no', 'it is the title', 'it is a question'], 'It tells more about Rex.'),
    k(1, 'A title is ...', 'the name of a text', ['a full stop at the end', 'the last page', 'a picture on the cover'], 'A title is the name.'),
    k(1, 'My cat is soft. My cat is white. My cat purrs. The text is about ...', 'my cat', ['my dog', 'a soft bed', 'a purr'], 'All the sentences are about the cat.', 'cat'),
    k(2, 'I like rain. Rain makes plants grow. Rain fills the dams. What is the main idea?', 'Rain is good.', ['Dams are big.', 'I like plants.', 'It is cold.'], 'All the sentences say why rain is good.', 'cloud-with-rain'),
    k(2, 'Zola has a bike. She rides to school. She rides in the park. What is the main idea?', 'Zola rides her bike.', ['Zola goes to school.', 'The park is big.', 'Bikes are red.'], 'Every sentence is about riding the bike.', 'bicycle'),
    k(2, 'Which is the best title? A frog hops. A frog swims. A frog eats flies.', 'All about frogs', ['A fly in the pond', 'Hops and jumps', 'The pond'], 'It tells what the text is about.', 'frog'),
    k(2, 'Which sentence is a detail? Fish live in water. Fish have fins.', 'Fish have fins.', ['Animals are good.', 'I like pets.', 'Water is wet.'], 'Fins are a detail about fish.', 'fish'),
    k(2, 'Which is the best title for a text about a lion?', 'The lion', ['Meat', 'A tree', 'Sleeping'], 'It names what the text is about.', 'lion'),
    k(3, 'Bees make honey. Bees live in hives. Bees fly from flower to flower. What is the main idea?', 'Bees', ['Honey is sweet', 'Flowers are red', 'Hives are made of wood'], 'Everything is about bees.', 'honeybee'),
    k(3, 'Our school has a garden. We grow beans. We water it every day. What is the best title?', 'Our school garden', ['Beans', 'Water every day', 'A big day at school'], 'It covers the whole text.'),
    k(3, 'Which sentence does NOT belong? I love soccer. I play it on Saturdays. My gran makes tea. I scored two goals.', 'My gran makes tea.', ['I love soccer.', 'I play it on Saturdays.', 'I scored two goals.'], 'The others are about soccer.', 'soccer-ball'),
    k(3, 'Which title is too small for a text about the whole farm?', 'The red gate', ['Life on the farm', 'Our farm', 'A day on the farm'], 'The gate is only one part.'),
    k(3, 'Which sentence gives the main idea? Winter is cold. We wear jerseys. We drink hot soup.', 'Winter is cold.', ['We wear jerseys.', 'We drink hot soup.', 'Soup is hot.'], 'The other sentences are details.', 'snowflake'),
    k(4, 'Sipho hurt his knee. Mum put a plaster on it. Sipho felt better. What is the main idea?', 'Mum helped Sipho.', ['Sipho likes plasters.', 'Knees are sore.', 'Mum has a car.'], 'The text is about Mum helping.'),
    k(4, 'A text is about how a seed grows. Which is the best title?', 'From seed to plant', ['A small seed', 'In the ground', 'The sun and the rain'], 'It tells the whole story of growing.', 'seedling'),
    k(4, 'Which detail fits the main idea Elephants are big?', 'An elephant weighs as much as a truck.', ['Elephants live in Africa and Asia.', 'Elephants like to play in water.', 'Baby elephants play with their mothers.'], 'It shows how big they are.', 'elephant'),
    k(5, 'The text says: Penguins swim. Penguins eat fish. Penguins lay eggs. Which main idea is TOO BIG?', 'Animals', ['Penguins', 'What penguins do', 'About penguins'], 'Animals would cover many other animals too.', 'penguin'),
  ],
};

const PREDICT: Unit = {
  id: 'english-g-predict-opinion',
  title: B('Voorspel en sê wat jy dink', 'Predict and say what you think'),
  blurb: B('Ek dink ... omdat ...', 'I think ... because ...'),
  pic: 'thinking-face',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Reading and Viewing: predicts from the cover'), cap(2, 4, 'Reading and Viewing: opinion with reasons'), cap(3, 4, 'Reading and Viewing: values and what might have happened')],
  pages: [
    pg('Predict', 'Look at the cover and the title. They give clues. A book called The Lost Puppy with a sad dog on the cover may be about a puppy that gets lost. Then we read to check.', { pic: 'thinking-face' }),
    pg('My opinion', 'An opinion is what you think. Say why. I liked the story because it was funny. I did not like it because it was too scary.', { pic: 'smiling-face-with-hearts' }),
    pg('What if?', 'We can ask what would have happened if something was different. If Kabelo had kept the purse, Mrs Naidoo would be sad. A good story often teaches a value, like honesty or kindness.', { pic: 'purse' }),
  ],
  asks: [
    k(1, 'What do we look at to predict what a book is about?', 'the cover and title', ['the last page of the book', 'the page numbers', 'the price on the back'], 'The cover and title give clues.'),
    k(1, 'To predict means to ...', 'guess what comes next', ['read very fast to the end', 'close the book at once', 'copy a word'], 'We use clues to guess.'),
    k(1, 'An opinion is ...', 'what you think', ['a fact you can check', 'a title', 'a number'], 'It is what you think and feel.'),
    k(1, 'Which word often comes before a reason?', 'because', ['and', 'but', 'although'], 'Because gives a reason.'),
    k(2, 'A cover shows a sad puppy in the rain. What may the book be about?', 'a lost puppy', ['a birthday party', 'a football game', 'a space trip'], 'A sad puppy in the rain may be lost.', 'dog'),
    k(2, 'A book is called The Big Storm. What may happen in it?', 'a storm comes', ['a baby is born', 'a cake is baked', 'a race is run'], 'The title tells about a storm.', 'cloud-with-lightning'),
    k(2, 'Which sentence gives an opinion with a reason?', 'I liked it because it was funny.', ['I liked it a lot, and I read it.', 'It was long, and it had ten pages.', 'It has ten pages and a cover.'], 'It says what I think and why.'),
    k(2, 'Which is an opinion?', 'This story is the best.', ['The story has ten pages.', 'The book is on the shelf.', 'The story is about a dog.'], 'Best is what someone thinks.'),
    k(2, 'The sky is dark and the wind blows. What will happen next?', 'It will rain.', ['It will be a hot day.', 'It will snow.', 'It will be night.'], 'Dark clouds and wind bring rain.', 'cloud-with-rain'),
    k(3, 'Zola did not like the story. Which reason fits?', 'It was too scary.', ['It was her book.', 'It was a long story.', 'It had many words in it.'], 'It gives a reason.'),
    k(3, 'Kabelo found a purse and gave it back. What value does that show?', 'honesty', ['greed', 'laziness', 'pride'], 'Giving it back is honest.', 'purse'),
    k(3, 'Sam shared his lunch with a friend. What value does that show?', 'kindness', ['anger', 'fear', 'rudeness'], 'Sharing is kind.', 'sandwich'),
    k(3, 'Which sentence is a prediction?', 'I think the fox will run away.', ['The fox is red and has a tail.', 'The fox ran away yesterday.', 'Foxes eat meat and eggs.'], 'I think ... will is a guess about what comes next.', 'fox'),
    k(3, 'Which reason fits? I like soccer because ...', 'it is fun to play', ['it is a round ball', 'it is a Tuesday game', 'it has legs'], 'Fun is a reason.', 'soccer-ball'),
    k(4, 'If Kabelo had kept the purse, what might Mrs Naidoo have felt?', 'sad', ['happy', 'proud', 'sleepy'], 'She would have lost her money.'),
    k(4, 'If Tom had not taken an umbrella, what would have happened in the rain?', 'He would have got wet.', ['He would have been dry.', 'He would have found a coin.', 'He would have flown.'], 'Without an umbrella, he would get wet.', 'umbrella-with-rain-drops'),
    k(4, 'A book cover shows a lion and a mouse. Which story might it be?', 'a lion and a mouse become friends', ['a trip to the moon in a rocket', 'a rainy day in a big school', 'a baker making a birthday cake'], 'The cover has a lion and a mouse.', 'lion'),
    k(5, 'Which is the best opinion with a good reason?', 'I like it because the hero was brave.', ['I like the ending because it is the very last part.', 'I like it because I do like it a lot.', 'The ending is on the last page of the book.'], 'A good reason says something about the story.'),
  ],
};

export const UNITS_ENGLISH52: Unit[] = [STORY1, STORY2, STORY3, FACTS, MAINIDEA, PREDICT];
