// Stories that are read to the child: five pages each, with pictures, and
// questions that are answered by tapping a picture.
import { P, QP, tale, type Tale } from './types';

export const HEARD: Tale[] = [
  tale('elephant-water', 'heard', ['3-5', '6-8'], 'elephant', 'Die klein olifant soek water', 'The little elephant looks for water', [
    P('elephant sun', 'Dit is ’n baie warm dag. Die klein olifant is dors.', 'It is a very hot day. The little elephant is thirsty.'),
    P('elephant tree', 'Hy soek water onder die groot boom. Maar daar is niks nie.', 'He looks for water under the big tree. But there is nothing.'),
    P('monkey banana', '’n Aap sit in die boom en eet ’n piesang. “Loop na die berg toe,” sê die aap.', 'A monkey sits in the tree and eats a banana. “Walk to the mountain,” says the monkey.'),
    P('mountain water-wave', 'Die klein olifant loop en loop. By die berg is daar ’n rivier vol water.', 'The little elephant walks and walks. At the mountain there is a river full of water.'),
    P('elephant droplet heart', 'Hy drink en drink. Toe spuit hy water oor sy rug. Nou is hy bly!', 'He drinks and drinks. Then he sprays water over his back. Now he is happy!'),
  ], [
    QP('Wie was dors?', 'Who was thirsty?', 'elephant lion giraffe'),
    QP('Wat het die aap geëet?', 'What did the monkey eat?', 'banana apple bread'),
    QP('Waar was die water?', 'Where was the water?', 'mountain tree house'),
    QP('Wat het daardie warm dag geskyn?', 'What was shining on that hot day?', 'sun moon star'),
  ]),

  tale('chick-sleep', 'heard', ['3-5', '6-8'], 'chick', 'Die kuiken wat nie kon slaap nie', 'The chick that could not sleep', [
    P('chick moon', 'Dit is nag. Die maan skyn. Maar die klein kuiken kan nie slaap nie.', 'It is night. The moon is shining. But the little chick cannot sleep.'),
    P('chick cow', 'Sy loop na die koei toe. “Koei, hoe slaap jy?” “Ek tel sterre,” sê die koei.', 'She walks to the cow. “Cow, how do you sleep?” “I count stars,” says the cow.'),
    P('star star star', 'Die kuiken tel: een, twee, drie ... Maar daar is te veel sterre!', 'The chick counts: one, two, three ... But there are too many stars!'),
    P('chicken feather', 'Toe roep haar ma. “Kom hier, my kuiken.” Onder Ma se vlerk is dit sag en warm.', 'Then her mother calls. “Come here, my chick.” Under Mom’s wing it is soft and warm.'),
    P('chick zzz', 'Die kuiken maak haar oë toe. Lekker slaap, klein kuiken!', 'The chick closes her eyes. Sleep well, little chick!'),
  ], [
    QP('Wie kon nie slaap nie?', 'Who could not sleep?', 'chick cow duck'),
    QP('Wat het in die nag geskyn?', 'What was shining in the night?', 'moon sun fire'),
    QP('Wat het die koei getel?', 'What did the cow count?', 'star egg flower'),
    QP('By wie het die kuiken aan die slaap geraak?', 'Who was the chick with when she fell asleep?', 'chicken cow dog'),
  ]),

  tale('birthday-cake', 'heard', ['3-5', '6-8'], 'cake', 'Konyn bak ’n koek', 'Rabbit bakes a cake', [
    P('tortoise rabbit', 'Skilpad en Konyn is maats. Vandag verjaar Skilpad.', 'Tortoise and Rabbit are friends. Today is Tortoise’s birthday.'),
    P('rabbit egg milk', 'Konyn wil ’n koek bak. Hy kry eiers en melk.', 'Rabbit wants to bake a cake. He gets eggs and milk.'),
    P('rabbit strawberry', 'Hy pluk rooi aarbeie in die tuin en sit hulle bo-op die koek.', 'He picks red strawberries in the garden and puts them on top of the cake.'),
    P('cake candle door', 'Konyn sit drie kerse op die koek. Dan klop hy aan Skilpad se deur.', 'Rabbit puts three candles on the cake. Then he knocks on Tortoise’s door.'),
    P('tortoise cake balloon', '“Veels geluk, Skilpad!” Skilpad lag. Hulle eet saam koek tot dit op is.', '“Happy birthday, Tortoise!” Tortoise laughs. They eat cake together until it is all gone.'),
  ], [
    QP('Wie verjaar vandag?', 'Whose birthday is it today?', 'tortoise rabbit frog'),
    QP('Wat het Konyn gebak?', 'What did Rabbit bake?', 'cake bread potato'),
    QP('Watter vrugte het hy op die koek gesit?', 'Which fruit did he put on the cake?', 'strawberry banana grapes'),
    QP('Wat het Konyn gekry om die koek te bak?', 'What did Rabbit get to bake the cake?', 'egg carrot cheese'),
  ]),

  tale('hippo-fly', 'heard', ['3-5', '6-8'], 'hippo', 'Die seekoei wat wou vlieg', 'The hippo who wanted to fly', [
    P('hippo parrot', 'Seekoei kyk na die voëls in die lug. “Ek wil ook vlieg!” sê hy.', 'Hippo looks at the birds in the sky. “I want to fly too!” he says.'),
    P('hippo rock', 'Hy klim op ’n groot klip en spring. Plons! Hy val in die water.', 'He climbs onto a big rock and jumps. Splash! He falls into the water.'),
    P('hippo feather', 'Hy steek vere agter sy ore en wikkel sy ore. Niks gebeur nie.', 'He puts feathers behind his ears and wiggles his ears. Nothing happens.'),
    P('frog hippo', '“Jy kan nie vlieg nie,” sê Padda. “Maar niemand swem so mooi soos jy nie.”', '“You cannot fly,” says Frog. “But nobody swims as well as you do.”'),
    P('hippo fish fish', 'Seekoei duik onder die water in. Die vissies swem saam met hom. Swem is ook lekker!', 'Hippo dives under the water. The little fish swim along with him. Swimming is fun too!'),
  ], [
    QP('Wie wou vlieg?', 'Who wanted to fly?', 'hippo elephant rhino'),
    QP('Waarop het hy geklim?', 'What did he climb onto?', 'rock tree ladder'),
    QP('Wat het hy agter sy ore gesteek?', 'What did he put behind his ears?', 'feather flower banana'),
    QP('Wie het saam met Seekoei geswem?', 'Who swam along with Hippo?', 'fish duck crab'),
  ]),

  tale('red-balloon', 'heard', ['3-5', '6-8'], 'balloon', 'Die rooi ballon', 'The red balloon', [
    P('zebra balloon', 'Klein Sebra kry ’n rooi ballon. Sy hou die toutjie styf vas.', 'Little Zebra gets a red balloon. She holds the string tight.'),
    P('butterfly zebra', '’n Skoenlapper vlieg verby. Klein Sebra wil dit vang en los die toutjie!', 'A butterfly flies past. Little Zebra wants to catch it and lets go of the string!'),
    P('balloon tree', 'Die ballon styg op en haak vas in die hoogste tak van ’n boom.', 'The balloon rises up and gets stuck in the highest branch of a tree.'),
    P('giraffe zebra', 'Klein Sebra huil. Toe kom Kameelperd. Met sy lang nek kom hy maklik by die ballon.', 'Little Zebra cries. Then Giraffe comes. With his long neck he easily reaches the balloon.'),
    P('zebra balloon heart', '“Dankie, Kameelperd!” Nou bind Klein Sebra die ballon aan haar been vas.', '“Thank you, Giraffe!” Now Little Zebra ties the balloon to her leg.'),
  ], [
    QP('Wat het Klein Sebra gekry?', 'What did Little Zebra get?', 'balloon ball kite'),
    QP('Wat wou sy vang?', 'What did she want to catch?', 'butterfly bee parrot'),
    QP('Waar het die ballon vasgehaak?', 'Where did the balloon get stuck?', 'tree house mountain'),
    QP('Wie het die ballon afgehaal?', 'Who got the balloon down?', 'giraffe elephant monkey'),
  ]),

  tale('ants-bread', 'heard', ['3-5', '6-8'], 'ant', 'Die miere en die brood', 'The ants and the bread', [
    P('ant bread', 'Mier kry ’n groot stuk brood. Dit is veel te swaar vir een mier.', 'Ant finds a big piece of bread. It is far too heavy for one ant.'),
    P('ant ant', 'Sy roep haar sussie. Hulle stoot en trek. Die brood roer nie.', 'She calls her sister. They push and pull. The bread does not move.'),
    P('ant ant ant', 'Toe roep hulle al hul maats. Tien miere tel saam op: een, twee, drie!', 'Then they call all their friends. Ten ants lift together: one, two, three!'),
    P('ant bread hut', 'Die brood beweeg! Stadig dra hulle dit tot by hul huis.', 'The bread moves! Slowly they carry it all the way to their home.'),
    P('bread moon heart', 'Daardie aand skyn die maan, en al die miere eet saam. Saam is ons sterk!', 'That evening the moon shines, and all the ants eat together. Together we are strong!'),
  ], [
    QP('Wat het Mier gekry?', 'What did Ant find?', 'bread cheese apple'),
    QP('Wie het die brood gedra?', 'Who carried the bread?', 'ant bee spider'),
    { ask: { af: 'Hoeveel miere het die brood saam opgetel?', en: 'How many ants lifted the bread together?' }, options: [{ text: { af: '10', en: '10' } }, { text: { af: '1', en: '1' } }, { text: { af: '2', en: '2' } }] },
    QP('Wat het geskyn toe die miere saam eet?', 'What was shining when the ants ate together?', 'moon sun rainbow'),
  ]),

  tale('lion-tooth', 'heard', ['3-5', '6-8'], 'lion', 'Die leeu met die seer tand', 'The lion with the sore tooth', [
    P('lion tooth', 'Leeu brul hard. Sy tand is seer! Al die diere hardloop weg.', 'Lion roars loudly. His tooth hurts! All the animals run away.'),
    P('mouse lion', 'Net klein Muis bly staan. “Maak jou mond oop, Leeu. Ek sal kyk.”', 'Only little Mouse stays. “Open your mouth, Lion. I will look.”'),
    P('mouse mouth', 'Muis klim in Leeu se groot mond. Tussen twee tande sit ’n doring vas.', 'Mouse climbs into Lion’s big mouth. A thorn is stuck between two teeth.'),
    P('mouse tooth', 'Muis trek en trek. Pop! Die doring is uit. Die tand is nie meer seer nie.', 'Mouse pulls and pulls. Pop! The thorn is out. The tooth does not hurt any more.'),
    P('lion mouse heart', '“Dankie, Muis,” sê Leeu saggies. Van toe af is Leeu en Muis beste maats.', '“Thank you, Mouse,” says Lion softly. From then on Lion and Mouse are best friends.'),
  ], [
    QP('Wie het hard gebrul?', 'Who roared loudly?', 'lion dog bear'),
    QP('Wat was seer?', 'What was sore?', 'tooth foot ear'),
    QP('Wie het Leeu gehelp?', 'Who helped Lion?', 'mouse elephant monkey'),
    QP('Waar het Muis ingeklim?', 'What did Mouse climb into?', 'mouth box shoe'),
  ]),

  tale('penguin-swim', 'heard', ['3-5', '6-8'], 'penguin', 'Pikkewyn se eerste swem', 'Penguin’s first swim', [
    P('penguin water-wave', 'Klein Pikkewyn staan op die strand. Die see is groot en die branders raas.', 'Little Penguin stands on the beach. The sea is big and the waves are loud.'),
    P('penguin penguin', '“Kom swem!” roep haar broer. Maar Klein Pikkewyn is bang.', '“Come and swim!” calls her brother. But Little Penguin is afraid.'),
    P('crab penguin', '’n Krap loop sywaarts verby. “Probeer net een voet,” sê die krap.', 'A crab walks past sideways. “Try just one foot,” says the crab.'),
    P('foot water-wave', 'Sy sit een voet in die water. Dit kielie! Toe die ander voet. Toe spring sy in.', 'She puts one foot in the water. It tickles! Then the other foot. Then she jumps in.'),
    P('penguin fish', 'Onder die water swem sy so vinnig soos ’n vis. “Kyk vir my!” roep sy.', 'Under the water she swims as fast as a fish. “Look at me!” she calls.'),
  ], [
    QP('Wie was bang vir die see?', 'Who was afraid of the sea?', 'penguin duck dolphin'),
    QP('Wie het sywaarts verbygeloop?', 'Who walked past sideways?', 'crab spider snail'),
    QP('Wat het sy eerste in die water gesit?', 'What did she put in the water first?', 'foot hand nose'),
    QP('Soos watter dier het sy geswem?', 'Which animal did she swim like?', 'fish frog duck'),
  ]),
];
