// Stories to read alone, for children who have just learnt to read:
// three short paragraphs and four questions with written answers.
import { P, QT, tale, type Tale } from './types';

export const READ_1: Tale[] = [
  tale('lost-sock', 'read', ['6-8'], 'sock', 'Die verlore sokkie', 'The lost sock', [
    P('', 'Dit is Maandagoggend. Ek moet skool toe gaan, maar ek het net een sokkie. Waar is die ander een?', 'It is Monday morning. I have to go to school, but I have only one sock. Where is the other one?'),
    P('', 'Ek soek onder my bed. Ek soek in die kas. Ek soek selfs in die yskas! Die sokkie is nêrens nie.', 'I look under my bed. I look in the cupboard. I even look in the fridge! The sock is nowhere.'),
    P('', 'Toe hoor ek ’n sagte geluid by die deur. Daar lê ons hond, Vlekkie, in sy mandjie. En wat steek onder sy pote uit? My sokkie! Ek lag. “Jou stout hond,” sê ek en gee hom ’n drukkie.', 'Then I hear a soft sound at the door. There lies our dog, Spot, in his basket. And what is sticking out from under his paws? My sock! I laugh. “You naughty dog,” I say, and give him a hug.'),
  ], [
    QT('Watter dag is dit?', 'What day is it?', ['Maandag', 'Monday'], ['Saterdag', 'Saturday'], ['Vrydag', 'Friday']),
    QT('Waar soek die kind eerste?', 'Where does the child look first?', ['onder die bed', 'under the bed'], ['in die yskas', 'in the fridge'], ['buite in die tuin', 'outside in the garden']),
    QT('Wie het die sokkie gehad?', 'Who had the sock?', ['die hond', 'the dog'], ['die kat', 'the cat'], ['die buurman', 'the neighbour']),
    QT('Hoekom lag die kind aan die einde?', 'Why does the child laugh at the end?', ['Die sokkie was by die hond.', 'The sock was with the dog.'], ['Die yskas was heeltemal leeg.', 'The fridge was completely empty.'], ['Dit was Sondag.', 'It was Sunday.']),
  ]),

  tale('farm-rain', 'read', ['6-8'], 'cloud', 'Reën op die plaas', 'Rain on the farm', [
    P('', 'Op Oupa se plaas het dit lank nie gereën nie. Die gras is geel en die dam is amper leeg. Die koeie staan stil in die warm son.', 'On Grandpa’s farm it has not rained for a long time. The grass is yellow and the dam is almost empty. The cows stand still in the hot sun.'),
    P('', 'Elke oggend kyk Oupa na die lug. “Vandag kom die reën,” sê hy. Maar die wolke trek elke dag verby.', 'Every morning Grandpa looks at the sky. “Today the rain will come,” he says. But every day the clouds drift past.'),
    P('', 'Een middag word die lug donker. Die wind waai en dit ruik na nat grond. Toe val die eerste groot druppels. Oupa hardloop uit die huis en dans in die reën! Die volgende week is die gras weer groen.', 'One afternoon the sky turns dark. The wind blows and it smells of wet earth. Then the first big drops fall. Grandpa runs out of the house and dances in the rain! The next week the grass is green again.'),
  ], [
    QT('Watter kleur was die gras eers?', 'What colour was the grass at first?', ['geel', 'yellow'], ['groen', 'green'], ['blou', 'blue']),
    QT('Wat het Oupa elke oggend gedoen?', 'What did Grandpa do every morning?', ['Hy het na die lug gekyk.', 'He looked at the sky.'], ['Hy het die koeie gemelk.', 'He milked the cows.'], ['Hy het gaan swem.', 'He went swimming.']),
    QT('Wat het Oupa gedoen toe dit begin reën?', 'What did Grandpa do when it started to rain?', ['Hy het in die reën gedans.', 'He danced in the rain.'], ['Hy het gaan slaap.', 'He went to sleep.'], ['Hy het die deur toegemaak.', 'He closed the door.']),
    QT('Hoekom was die gras later weer groen?', 'Why was the grass green again later?', ['Omdat dit gereën het.', 'Because it had rained.'], ['Omdat die koeie dit geëet het.', 'Because the cows ate it.'], ['Omdat Oupa dit geverf het.', 'Because Grandpa painted it.']),
  ]),

  tale('bus-ride', 'read', ['6-8'], 'bus', 'Met die bus na Ouma', 'The bus to Grandma', [
    P('', 'Vandag ry ek en Ma met die bus na Ouma toe. Ek sit by die venster. Buite sien ek berge, skape en ’n lang trein.', 'Today Mom and I are taking the bus to Grandma. I sit by the window. Outside I see mountains, sheep and a long train.'),
    P('', 'Die bus stop in ’n klein dorpie. ’n Man met ’n hoender in ’n boks klim in! Die hoender steek sy kop uit en kyk vir my. Ek lag tot my maag seer is.', 'The bus stops in a small town. A man with a chicken in a box gets on! The chicken sticks its head out and looks at me. I laugh until my tummy hurts.'),
    P('', 'Na twee ure is ons by Ouma. Sy wag by die hek met ’n bord vol warm vetkoek. “Hoe was die rit?” vra sy. “Ek het ’n nuwe maat gemaak,” sê ek. “’n Hoender!”', 'After two hours we are at Grandma’s. She is waiting at the gate with a plate full of warm vetkoek. “How was the ride?” she asks. “I made a new friend,” I say. “A chicken!”'),
  ], [
    QT('Waarmee ry hulle na Ouma toe?', 'How do they travel to Grandma?', ['met die bus', 'by bus'], ['met die trein', 'by train'], ['met ’n fiets', 'by bicycle']),
    QT('Wat was in die man se boks?', 'What was in the man’s box?', ['’n hoender', 'a chicken'], ['’n klein hondjie', 'a little puppy'], ['’n brood', 'a loaf of bread']),
    QT('Hoe lank was die rit?', 'How long was the ride?', ['twee ure', 'two hours'], ['tien minute', 'ten minutes'], ['’n hele dag', 'a whole day']),
    QT('Wie is die “nuwe maat”?', 'Who is the “new friend”?', ['die hoender', 'the chicken'], ['die busbestuurder', 'the bus driver'], ['Ouma', 'Grandma']),
  ]),

  tale('kite', 'read', ['6-8'], 'kite', 'Die vlieër', 'The kite', [
    P('', 'Ek en Pa het ’n vlieër gemaak. Ons het stokkies, papier, gom en ’n lang tou gebruik. Ek het ’n groot geel son op die papier geverf.', 'Dad and I made a kite. We used sticks, paper, glue and a long string. I painted a big yellow sun on the paper.'),
    P('', 'Op Saterdag het ons na die heuwel gegaan. Die wind was sterk. Ek het gehardloop en Pa het die vlieër gelos. Dit het op en op gegaan!', 'On Saturday we went to the hill. The wind was strong. I ran and Dad let go of the kite. It went up and up!'),
    P('', 'Skielik het die tou gebreek. Die vlieër het oor die bome weggesweef. Ek was hartseer. Maar Pa het gesê: “Môre maak ons ’n nuwe een, met ’n sterker tou.” En dit het ons gedoen.', 'Suddenly the string broke. The kite floated away over the trees. I was sad. But Dad said: “Tomorrow we will make a new one, with a stronger string.” And that is what we did.'),
  ], [
    QT('Wat was op die vlieër geverf?', 'What was painted on the kite?', ['’n geel son', 'a yellow sun'], ['’n rooi hart', 'a red heart'], ['’n blou vis', 'a blue fish']),
    QT('Waar het hulle die vlieër laat vlieg?', 'Where did they fly the kite?', ['op die heuwel', 'on the hill'], ['op die strand', 'on the beach'], ['in die huis', 'in the house']),
    QT('Wat het verkeerd gegaan?', 'What went wrong?', ['Die tou het gebreek.', 'The string broke.'], ['Dit het begin reën.', 'It started to rain.'], ['Die wind het gaan lê.', 'The wind dropped.']),
    QT('Wat sal anders wees aan die nuwe vlieër?', 'What will be different about the new kite?', ['Die tou sal sterker wees.', 'The string will be stronger.'], ['Dit sal kleiner wees.', 'It will be smaller.'], ['Dit sal glad nie ’n tou hê nie.', 'It will have no string at all.']),
  ]),

  tale('baboon', 'read', ['6-8'], 'monkey', 'Die bobbejaan in die kombuis', 'The baboon in the kitchen', [
    P('', 'Ons bly naby die berg. Ma sê altyd: “Maak die kombuisvenster toe, anders kom die bobbejane in.” Gister het ek vergeet.', 'We live near the mountain. Mom always says: “Close the kitchen window, or the baboons will come in.” Yesterday I forgot.'),
    P('', 'Toe ons by die huis kom, sit daar ’n groot bobbejaan op die tafel! Hy het ’n piesang in een hand en ’n brood in die ander. Die suikerpot lê omgekeer op die vloer.', 'When we got home, a big baboon was sitting on the table! He had a banana in one hand and a loaf of bread in the other. The sugar bowl lay upside down on the floor.'),
    P('', 'Ma het hande geklap en hard geroep. Die bobbejaan het deur die venster gespring, met die brood onder sy arm. Nou maak ek elke dag die venster toe. Ek kyk twee keer, net om seker te maak.', 'Mom clapped her hands and shouted loudly. The baboon jumped out through the window, with the bread under his arm. Now I close the window every day. I check twice, just to make sure.'),
  ], [
    QT('Hoe het die bobbejaan ingekom?', 'How did the baboon get in?', ['deur die oop venster', 'through the open window'], ['deur die groot voordeur', 'through the big front door'], ['deur die dak', 'through the roof']),
    QT('Wat het die bobbejaan saamgevat?', 'What did the baboon take with him?', ['die brood', 'the bread'], ['die suikerpot', 'the sugar bowl'], ['die tafel', 'the table']),
    QT('Wie het vergeet om die venster toe te maak?', 'Who forgot to close the window?', ['die kind wat die storie vertel', 'the child who tells the story'], ['Ma', 'Mom'], ['die bobbejaan', 'the baboon']),
    QT('Hoekom kyk die kind nou twee keer?', 'Why does the child check twice now?', ['om seker te maak die venster is toe', 'to make sure the window is closed'], ['om te sien of die bobbejaan terugkom', 'to see whether the baboon comes back'], ['omdat Ma weg is', 'because Mom is away']),
  ]),

  tale('sunflower', 'read', ['6-8'], 'sunflower', 'My sonneblom', 'My sunflower', [
    P('', 'In die lente het ek ’n sonneblomsaadjie in ’n pot geplant. Ek het dit elke dag ’n bietjie water gegee en die pot in die son gesit.', 'In spring I planted a sunflower seed in a pot. I gave it a little water every day and put the pot in the sun.'),
    P('', '’n Week lank het niks gebeur nie. Toe steek ’n klein groen puntjie uit die grond. Elke dag was die plantjie ’n bietjie langer. Na ’n maand was dit so hoog soos my knie.', 'For a week nothing happened. Then a small green tip poked out of the soil. Every day the little plant was a bit taller. After a month it was as high as my knee.'),
    P('', 'In die somer was my sonneblom hoër as ek! Bo-op het ’n groot geel blom oopgegaan. Die bye het elke dag kom kuier. Toe die blom droog word, het ek die saadjies gebêre. Volgende lente plant ek ’n hele ry.', 'In summer my sunflower was taller than me! At the top a big yellow flower opened. The bees came to visit every day. When the flower dried out, I kept the seeds. Next spring I will plant a whole row.'),
  ], [
    QT('Wat het die plantjie elke dag gekry?', 'What did the little plant get every day?', ['water', 'water'], ['melk', 'milk'], ['koffie', 'coffee']),
    QT('Hoe lank het dit geneem voordat iets uit die grond gekom het?', 'How long did it take before something came out of the soil?', ['’n week', 'a week'], ['’n dag', 'a day'], ['’n jaar', 'a year']),
    QT('Wie het by die blom kom kuier?', 'Who came to visit the flower?', ['die bye', 'the bees'], ['die koeie', 'the cows'], ['die visse', 'the fish']),
    QT('Wat wil die kind volgende lente doen?', 'What does the child want to do next spring?', ['’n hele ry sonneblomme plant', 'plant a whole row of sunflowers'], ['die pot weggooi', 'throw the pot away'], ['die bye vang', 'catch the bees']),
  ]),
];
