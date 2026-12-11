// Deep course "life", coverage gap units, part 4 (Grades 1–3, ages 6–8): creative arts. The art elements and design
// principles, African patterns, making art, rhythm and notes, tempo and pitch, South African instruments, drama
// and puppets, South African dance.
import { G, Q, U, circ, dp, ell, life, line, path, rect, D } from './fp50kit';
import type { Unit } from './kit';

const NOTES = (() => {
  let s = rect(0, 0, 400, 300, '#fff8e6', 'stroke-width="0"');
  for (let i = 0; i < 5; i++) s += line(20, 110 + i * 20, 380, 110 + i * 20, 'stroke-width="2"');
  // quarter note
  s += ell(70, 190, 15, 11, '#333', 'transform="rotate(-20 70 190)"') + line(84, 186, 84, 120, 'stroke-width="3"');
  // half note
  s += ell(150, 190, 15, 11, '#fff8e6', 'stroke-width="4" transform="rotate(-20 150 190)"') + line(164, 186, 164, 120, 'stroke-width="3"');
  // whole note
  s += ell(240, 170, 19, 12, '#fff8e6', 'stroke-width="4"');
  // quarter rest
  s += path('M312 112 L330 134 L314 152 L332 172 Q312 170 312 190', 'none', 'stroke-width="5" stroke-linecap="round"');
  return s;
})();
const PATTERN = (() => {
  let s = rect(40, 40, 320, 220, '#ffe7a8');
  s += rect(60, 60, 280, 180, '#ffffff', 'stroke-width="3"') + rect(80, 80, 240, 140, '#3a7be0') + rect(100, 100, 200, 100, '#e0453a') + rect(120, 120, 160, 60, '#ffd24d') + rect(140, 135, 120, 30, '#2e9e5b');
  return s;
})();
const BEADS = (() => {
  let s = rect(0, 0, 400, 300, '#fffdf2', 'stroke-width="0"');
  const cols = ['#e0453a', '#ffd24d', '#3a7be0', '#ffffff', '#2e9e5b'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) s += circ(35 + c * 36, 90 + r * 60, 14, cols[(c + r) % 5]);
  return s;
})();

// ================================================================= art elements and principles
const U1: Unit = U(
  'life-g-art-elements',
  'Kuns: lyn, vorm en kleur | Art: line, shape and colour',
  'Wat gebruik ’n kunstenaar? | What does an artist use?',
  'artist-palette',
  [life(3, 1, 'Creative Arts (Visual Art): art elements (line, shape, colour, texture) and design principles (contrast, proportion, emphasis, balance)')],
  [
    G('Die dele van kuns | The parts of art', 'Kuns het lyne, vorms, kleure en tekstuur. ’n Lyn kan reguit, krom of kronkel wees. ’n Vorm is plat. Tekstuur is hoe iets voel. | Art has lines, shapes, colours and texture. A line can be straight, curved or zigzag. A shape is flat. Texture is how something feels.', 'artist-palette'),
    G('Kleure | Colours', 'Rooi, geel en blou is primêre kleure. Geel en blou maak groen. Warm kleure is rooi, oranje en geel. Koel kleure is blou en groen. | Red, yellow and blue are primary colours. Yellow and blue make green. Warm colours are red, orange and yellow. Cool colours are blue and green.', 'paintbrush'),
    G('Kontras en balans | Contrast and balance', 'Kontras is groot en klein, lig en donker langs mekaar. Balans beteken die twee kante lyk ewe swaar. | Contrast is big and small, light and dark side by side. Balance means both sides look equally heavy.', 'balance-scale'),
    G('Klem en verhouding | Emphasis and proportion', 'Klem is wat jy eerste sien. Verhouding is hoe groot dele teenoor mekaar is, soos ’n kop en ’n liggaam. | Emphasis is what you notice first. Proportion is how big parts are compared with each other, like a head and a body.', 'eyes'),
  ],
  [
    Q(1, 'Watter een is ’n primêre kleur? | Which one is a primary colour?', 'rooi | red', ['groen | green', 'oranje | orange', 'pers | purple'], 'Rooi, geel, blou. | Red, yellow, blue.'),
    Q(1, 'Geel en blou maak … | Yellow and blue make …', 'groen | green', ['pers | purple', 'oranje | orange', 'bruin | brown'], 'Geel plus blou. | Yellow plus blue.'),
    Q(1, 'Wat is ’n lyn? | What is a line?', '’n merk wat beweeg | a mark that moves', ['’n plat vorm sonder rand | a flat shape without an edge', '’n kleur van die lug | the colour of the sky', '’n klank van ’n liedjie | the sound of a song'], 'Jy trek ’n lyn met ’n pen. | You draw a line with a pen.', 'pencil'),
    Q(1, 'Watter vorm is plat? | Which one is flat?', 'sirkel | circle', ['piramide | pyramid', 'kubus | cube', 'kegel | cone'], '’N Sirkel is plat. | A circle is flat.'),
    Q(2, 'Rooi, oranje en geel is … kleure. | Red, orange and yellow are … colours.', 'warm | warm', ['koel | cool', 'koud en ys | cold and icy', 'donker alleen | dark only'], 'Hulle lyk soos vuur. | They look like fire.'),
    Q(2, 'Blou en groen is … kleure. | Blue and green are … colours.', 'koel | cool', ['warm | warm', 'baie warm | very warm', 'gloeiend | glowing'], 'Hulle lyk soos water. | They look like water.'),
    Q(2, 'Tekstuur is hoe iets … | Texture is how something …', 'voel | feels', ['klink | sounds', 'proe | tastes', 'ruik | smells'], 'Rof of glad. | Rough or smooth.'),
    Q(2, 'Sandpapier het ’n … tekstuur. | Sandpaper has a … texture.', 'growwe | rough', ['gladde | smooth', 'sagte | soft', 'nat | wet'], 'Dit voel skurf. | It feels scratchy.'),
    Q(2, 'Wat is ’n kronkellyn? | What is a zigzag line?', 'op en af en op | up and down and up', ['reguit na bo | straight up', 'reguit op en dan plat | straight up and then flat', 'rond en rond | round and round'], 'Dit buig heen en weer. | It bends back and forth.'),
    Q(3, 'Groot en klein langs mekaar is … | Big and small next to each other is …', 'kontras | contrast', ['balans | balance', 'klem | emphasis', 'tekstuur | texture'], 'Verskil wys kontras. | A difference shows contrast.'),
    Q(3, 'Albei kante lyk ewe swaar. Dit is … | Both sides look equally heavy. That is …', 'balans | balance', ['kontras | contrast', 'klem | emphasis', 'verhouding | proportion'], 'Gelyk is balans. | Equal is balance.'),
    Q(3, 'Wat sien jy eerste? Dit is die … | What you notice first is the …', 'klem | emphasis', ['balans | balance', 'agtergrond | background', 'bodem | bottom'], 'Die klem trek aandag. | Emphasis draws attention.'),
    Q(3, '’n Kop is baie groter as ’n liggaam. Wat is verkeerd? | A head is much bigger than a body. What is off?', 'die verhouding | the proportion', ['die kleur | the colour', 'die balans nie | not the balance', 'die tekstuur | the texture'], 'Die groottes pas nie. | The sizes do not fit.'),
    Q(3, 'Wat is ’n vorm? | What is a shape?', 'iets plat met ’n rand | something flat with an edge', ['iets wat klink | something that sounds', 'iets wat ’n mens met jou neus kan ruik | something one can smell with the nose', 'iets wat proe | something that tastes'], 'Vorms het rande. | Shapes have edges.'),
    Q(4, 'Ek meng rooi en geel. Ek kry … | I mix red and yellow. I get …', 'oranje | orange', ['pienk en pers | pink and purple', 'pers | purple', 'bruin | brown'], 'Rooi plus geel. | Red plus yellow.'),
    Q(4, 'Ek meng blou en rooi. Ek kry … | I mix blue and red. I get …', 'pers | purple', ['groen | green', 'oranje | orange', 'pienk | pink'], 'Blou plus rooi. | Blue plus red.'),
    Q(4, 'Ons het lig en donker langs mekaar. Wat wys dit? | We have light and dark next to each other. What does it show?', 'kontras | contrast', ['balans alleen | balance only', 'tekstuur | texture', 'ritme | rhythm'], 'Lig teenoor donker. | Light against dark.'),
    Q(5, 'Een kant van ’n skildery het ’n groot boom, die ander ’n klein blommetjie. Is die balans reg? | One side has a big tree and the other a tiny flower. Is it balanced?', 'nee, een kant is swaarder | no, one side is heavier', ['ja, albei is ewe swaar | yes, both are equal', 'ja, die boom en blom is ewe groot | yes, the tree and flower are equal', 'dit maak nie saak nie | it does not matter'], 'Die boom is swaarder. | The tree looks heavier.'),
    Q(1, 'Watter een is ’n koel kleur? | Which one is a cool colour?', 'blou | blue', ['rooi | red', 'oranje | orange', 'geel | yellow'], 'Blou is koel. | Blue is cool.'),
  ],
);

// ================================================================= African patterns
const U2: Unit = U(
  'life-g-african-patterns',
  'Patrone in Afrika | Patterns in Africa',
  'Ndebele, krale en potte | Ndebele, beads and pots',
  'artist-palette',
  [life(3, 2, 'Creative Arts (Visual Art): patterns and printing in Africa (Ndebele painting, beadwork, decorated ceramics, border patterns, repetition)')],
  [
    G('Ndebele-kuns | Ndebele art', 'Ndebele-vroue verf helder, groot vorms op hul huise. Daar is reguit lyne en blokke in baie kleure. | Ndebele women paint bright, bold shapes on their houses. There are straight lines and blocks in many colours.', undefined, 'Die patrone word van ma na dogter oorgedra. | The patterns pass from mother to daughter.', D(PATTERN, [dp('o', 200, 70, 'Buiterand | Outer border', 'Die rand herhaal. | The border repeats.'), dp('m', 200, 150, 'Vorm in ’n vorm | Shape in a shape', 'Blokke in blokke. | Blocks inside blocks.'), dp('c', 100, 150, 'Helder kleure | Bright colours', 'Rooi, blou, geel en groen. | Red, blue, yellow and green.')])),
    G('Krale | Beads', 'Krale word in rye geryg. Die kleure maak ’n patroon. Beadwork vertel stories en wys wie jy is. | Beads are threaded in rows. The colours make a pattern. Beadwork tells stories and shows who you are.', undefined, undefined, D(BEADS, [dp('r', 70, 90, 'Ry krale | Row of beads', 'Een ry, vyf kleure. | One row, five colours.'), dp('p', 215, 150, 'Patroon | Pattern', 'Die kleure herhaal. | The colours repeat.'), dp('d', 340, 210, 'Skuinslyn | Diagonal', 'Kleur skuif ’n plek op. | The colour shifts one place.')])),
    G('Potte en rande | Pots and borders', 'Klei-potte kry lyne en kolle in ’n ry rondom. Dit is ’n randpatroon. Dieselfde vorm kom aanhoudend terug. | Clay pots get lines and dots in a row around them. It is a border pattern. The same shape keeps coming back.', 'amphora'),
    G('Maak jou eie | Make your own', 'Kies twee vorms en drie kleure. Herhaal hulle in ’n ry. Sit ’n klein vorm in ’n groot vorm. | Choose two shapes and three colours. Repeat them in a row. Put a small shape inside a big one.', 'paintbrush'),
  ],
  [
    Q(1, 'Wie verf Ndebele-patrone? | Who paints Ndebele patterns?', 'Ndebele-vroue | Ndebele women', ['skoolkinders net | schoolchildren only', 'brandweermanne | firefighters', 'bakkers | bakers'], 'Die vroue verf die huise. | The women paint the houses.'),
    Q(1, 'Waar sien ons Ndebele-patrone? | Where do we see Ndebele patterns?', 'op huismure | on house walls', ['binne die son en maan | inside the sun and moon', 'in die sop | in the soup', 'onder die water | under water'], 'Hulle verf die mure. | They paint the walls.'),
    Q(1, 'Wat maak ’n kralepatroon? | What makes a bead pattern?', 'kleure wat herhaal | colours that repeat', ['net een kleur alleen | only one colour', 'die gewig | the weight', 'die grootte van die kamer | the size of the room'], 'Herhaling maak ’n patroon. | Repeating makes a pattern.'),
    Q(1, 'Wat is ’n patroon? | What is a pattern?', 'iets wat herhaal | something that repeats', ['iets wat net een keer is | something that happens once', 'iets wat verdwyn | something that vanishes', 'iets wat sing | something that sings'], 'Dieselfde dele kom terug. | The same parts come back.'),
    Q(2, 'Ndebele-kuns het helder … | Ndebele art has bright …', 'kleure | colours', ['geluide en liedere | sounds and songs', 'geure | smells', 'reuke | scents'], 'Rooi, blou, geel, groen. | Red, blue, yellow, green.'),
    Q(2, 'Wat vertel krale soms? | What can beadwork tell?', 'stories | stories', ['die weer | the weather', 'die tyd | the time', 'die prys | the price'], 'Krale vertel stories. | Beads tell stories.'),
    Q(2, 'Ndebele-vorms is meestal … | Ndebele shapes are mostly …', 'reguit en blokkerig | straight and blocky', ['sag en pluiserig | soft and fluffy', 'sag en rond soos wolke | soft and round like clouds', 'nooit reguit nie | never straight'], 'Blokke en reguit lyne. | Blocks and straight lines.'),
    Q(2, 'Waarmee maak ons ’n randpatroon? | What do we use for a border pattern?', 'herhalende vorms | repeating shapes', ['net een groot vorm | one big shape only', 'niks | nothing', 'net klank | only sound'], 'Dieselfde vorm rond om. | The same shape all around.'),
    Q(2, 'Wat is op ’n klei-pot? | What can be on a clay pot?', 'lyne en kolle | lines and dots', ['sneeu en yskristalle | snow and ice crystals', 'musiek en liedere | music and songs', 'reuke en smake | smells and tastes'], 'Hulle versier die pot. | They decorate the pot.', 'amphora'),
    Q(3, 'Ek sit ’n klein blokkie in ’n groot blok. Dit is … | I put a small block in a big block. It is …', 'vorm in ’n vorm | shape inside a shape', ['klank binne ’n groot klank | sound inside a big sound', 'klank in klank | sound in sound', 'ruik in ruik | smell in smell'], 'Dit is ’n bekende patroon. | It is a familiar pattern.'),
    Q(3, 'Wat is ’n rand? | What is a border?', 'patroon rondom die kant | a pattern around the edge', ['’n lyn in die middel | a line in the middle', 'die kleur van die lug | the colour of the sky', 'iets wat in die middel van die bladsy staan | something in the middle of the page'], 'Dit loop om die buitekant. | It runs around the outside.'),
    Q(3, 'Rooi, blou, rooi, blou, rooi … Wat kom volgende? | Red, blue, red, blue, red … What comes next?', 'blou | blue', ['rooi | red', 'groen | green', 'geel | yellow'], 'Hulle wissel. | They alternate.'),
    Q(3, 'Hoekom is patrone mooi? | Why are patterns pretty?', 'hulle herhaal netjies | they repeat neatly', ['hulle is nooit dieselfde nie | they are never the same', 'hulle maak geraas | they make noise', 'hulle ruik lekker | they smell nice'], 'Orde is mooi. | Order is pleasing.'),
    Q(3, 'Wat is ’n kraletjie? | What is a bead?', '’n klein ronde ding met ’n gaatjie | a small round thing with a hole', ['’n groot houtblok | a big block of wood', 'iets groot en vierkantig sonder ’n gat | something big and square with no hole', '’n liedjie | a song'], 'Jy ryg dit op ’n draad. | You thread it on string.'),
    Q(4, 'Ons ryg 5 rooi en 5 blou krale. Hoeveel krale? | We thread 5 red and 5 blue beads. How many beads?', '10 | 10', ['5 | 5', '55 | 55', '9 | 9'], '5 + 5 = 10.', 'blue-circle'),
    Q(4, 'Ons verf 3 blokke rooi, geel, rooi, geel. Watter kleur is die vyfde? | We paint blocks red, yellow, red, yellow … What colour is the fifth?', 'rooi | red', ['geel | yellow', 'blou | blue', 'groen | green'], 'Onewe is rooi. | Odd places are red.'),
    Q(4, 'Elke ry het 6 krale. Hoeveel krale in 3 rye? | Each row has 6 beads. How many beads in 3 rows?', '18 | 18', ['9 | 9', '12 | 12', '24 | 24'], '6 + 6 + 6 = 18.'),
    Q(5, 'Twee kinders gebruik dieselfde vorms. Een maak ’n ry, een ’n kring. Is dit dieselfde patroon? | Two children use the same shapes. One makes a row, one a circle. Same pattern?', 'nee, die plan verskil | no, the plan is different', ['ja, altyd presies dieselfde patroon | yes, always exactly the same pattern', 'ja, ewe groot | yes, same size', 'dit het geen patroon nie | it has no pattern'], 'Rye en kringe lyk anders. | Rows and circles look different.'),
    Q(1, 'Watter een is helder gekleur? | Which one is brightly coloured?', 'Ndebele-muur | a Ndebele wall', ['gewone grys klip | a plain grey stone', 'sneeu in die nag | snow at night', 'leë bladsy | a blank page'], 'Ndebele-mure is helder. | Ndebele walls are bright.'),
  ],
);
void ell;

// ================================================================= making art
const U3: Unit = U(
  'life-g-art-making',
  'Kuns maak | Making art',
  'Klei, papier-maché en afdruk | Clay, papier-mâché and printing',
  'paintbrush',
  [life(3, 2, 'Creative Arts (Visual Art): clay modelling, papier-mâché, printing, collage and recycled materials')],
  [
    G('Klei | Clay', 'Rol klei in ’n worsie. Knyp ’n pot met jou vingers. Rol ’n lang worsie en bou ’n rolpot. Maak die oppervlak met ’n stokkie. | Roll clay into a sausage. Pinch a pot with your fingers. Roll long coils and build a coil pot. Mark the surface with a stick.', 'pot-of-food'),
    G('Papier-maché | Papier-mâché', 'Skeur papierstroke. Smeer dit met pap-gom. Plak laag op laag op ’n vorm. Laat dit droog word. | Tear paper strips. Brush them with paste. Stick layer on layer over a shape. Let it dry.', 'newspaper'),
    G('Druk en plak | Print and stick', 'Druk met ’n aartappel of blaar. Verf dit en druk op papier. By ’n kolasie sny, skeur en plak ons papier. | Print with a potato or a leaf. Paint it and press it on paper. In a collage we cut, tear and paste paper.', 'potato'),
    G('Veilig en slim | Safe and clever', 'Deel gereedskap. Gebruik ’n skêr met sorg. Gebruik ou doppe en bokse. Wat is voor, wys heeltemal. Wat is agter, is half weg. | Share tools. Use scissors with care. Use old caps and boxes. What is in front shows fully. What is behind is half hidden.', 'scissors'),
  ],
  [
    Q(1, 'Waarmee maak ons ’n pot? | What do we make a pot from?', 'klei | clay', ['water net | water only', 'wind | wind', 'lig | light'], 'Klei kan ons vorm. | We can shape clay.'),
    Q(1, 'Waarmee druk ons ’n patroon? | What can we print a pattern with?', 'aartappel | a potato', ['’n bak vol warm water | a bowl full of hot water', 'wolk | a cloud', 'musiek | music'], 'Snyvlak en verf. | Cut face and paint.', 'potato'),
    Q(1, 'Wat gebruik ons vir papier-maché? | What do we use for papier-mâché?', 'papierstroke en gom | paper strips and paste', ['borde en lepels en koppies | plates and spoons and cups', 'blare en water | leaves and water', 'borde en lepels | plates and spoons'], 'Papier en pap. | Paper and paste.'),
    Q(1, 'Wat doen ons met ’n skêr? | How do we use scissors?', 'versigtig | carefully', ['so vinnig as moontlik | as fast as possible', 'met ons oë toe | with our eyes shut', 'tydens loop | while walking'], 'Skêre kan seermaak. | Scissors can hurt.', 'scissors'),
    Q(2, 'Ons rol klei in lang worsies. Dit is ’n … | We roll clay into long sausages. It is a …', 'rolpot | coil pot', ['knyppot | pinch pot', 'blompot | flower pot', 'sandpot | sand pot'], 'Worsies word gerol. | Coils are rolled.'),
    Q(2, 'Ons knyp klei met ons vingers. Dit is ’n … | We pinch clay with our fingers. It is a …', 'knyppot | pinch pot', ['rolpot | coil pot', 'papierpot | paper pot', 'glaspot | glass pot'], 'Knyp met die vingers. | Pinch with the fingers.'),
    Q(2, 'Wat is ’n kolasie? | What is a collage?', 'geplakte stukke papier | stuck pieces of paper', ['’n soort lied met baie koorsangers | a kind of song with many singers', '’n soort liedjie | a kind of song', '’n soort dans | a kind of dance'], 'Ons plak stukke. | We stick pieces.'),
    Q(2, 'Wat doen ons met die papierstroke? | What do we do with the paper strips?', 'plak laag op laag | stick layer on layer', ['gooi hulle weg | throw them away', 'gooi hulle weg in die rivier | throw them away in the river', 'sing hulle | sing them'], 'Laag op laag maak dit sterk. | Layers make it strong.'),
    Q(2, 'Wat gebruik ons weer? | What can we use again for art?', 'ou doppe en bokse | old caps and boxes', ['vars brood | fresh bread', 'vuil water | dirty water', 'vars brood en warm sop | fresh bread and hot soup'], 'Hergebruik spaar rommel. | Reusing saves rubbish.'),
    Q(3, 'Wat moet ons met gereedskap doen? | What should we do with tools?', 'deel en pasop | share and be careful', ['wegsteek | hide them', 'vir onsself hou | keep them for ourselves', 'rond gooi | throw them around'], 'Ons deel. | We share.'),
    Q(3, 'Die voorste vorm wys … | The shape in front shows …', 'heeltemal | fully', ['half | half', 'niks | nothing', 'net ’n kolletjie | only a dot'], 'Voor wys alles. | The front shows all.'),
    Q(3, 'Die agterste vorm is … | The shape behind is …', 'gedeeltelik weg | partly hidden', ['groter as die voorste | bigger than the front one', 'in die middel | in the middle', 'heeltemal sigbaar | fully visible'], 'Die voorste bedek dit. | The front one covers it.'),
    Q(3, 'Wat gebeur as papier-maché nat is? | What happens if papier-mâché is wet?', 'dit moet droog word | it must dry', ['dit sing | it sings', 'dit word klip dadelik | it turns to stone at once', 'dit is klaar | it is done'], 'Droog is sterk. | Dry is strong.'),
    Q(3, 'Waar kry ons verf vir drukwerk? | What do we put on the potato to print?', 'verf | paint', ['warm water | warm water', 'sand | sand', 'melk | milk'], 'Verf laat die afdruk wys. | Paint makes the print show.', 'artist-palette'),
    Q(4, 'Ek maak 3 knyppotte en 2 rolpotte. Hoeveel potte? | I make 3 pinch pots and 2 coil pots. How many pots?', '5 | 5', ['1 | 1', '6 | 6', '32 | 32'], '3 + 2 = 5.'),
    Q(4, 'Een aartappel gee een afdruk elke keer. Hoeveel afdrukke met 4 druk? | One potato gives one print each press. How many prints in 4 presses?', '4 | 4', ['1 | 1', '2 | 2', '8 | 8'], 'Een per druk.'),
    Q(4, 'Hoekom laat ons klei droog word? | Why do we let clay dry?', 'dit word hard | it gets hard', ['dit word sag | it gets soft', 'dit word nat | it gets wet', 'dit word baie nat en slymerig | it gets very wet and slimy'], 'Droë klei hou vorm. | Dry clay keeps its shape.'),
    Q(5, 'Ons het ’n groot boks, 2 blikke en ’n koker. Wat is dit vir kuns? | We have a big box, 2 tins and a tube. What are these for art?', 'hergebruikte materiaal | reused material', ['vullis wat verbrand moet word | rubbish to burn', 'iets om weg te gooi | something to throw away', 'iets om te eet | something to eat'], 'Dit kan ’n kasteel word. | It can become a castle.', 'recycling-symbol'),
    Q(1, 'Wat is klei? | What is clay?', 'sagte grond om te vorm | soft earth for shaping', ['hard soos staal | hard as steel', 'warm sop met groente en vleis | warm soup with vegetables and meat', 'lig soos ’n veer | light as a feather'], 'Klei is sag as dit nat is. | Clay is soft when wet.'),
  ],
);

// ================================================================= rhythm and notes
const U4: Unit = U(
  'life-g-rhythm-notes',
  'Beat, ritme en note | Beat, rhythm and notes',
  'Hoe lank duur ’n noot? | How long does a note last?',
  'musical-score',
  [life(3, 1, 'Creative Arts (Performing Arts): notated rhythms (whole, half and quarter notes, rests), beat in 2, 3 and 4'), life(1, 1, 'Creative Arts (Performing Arts): steady beat, rhythm patterns')],
  [
    G('Beat | The beat', 'Die beat is die gelyke polsslag van ’n lied. Klap met die beat. Tel 1, 2, 3, 4. | The beat is the steady pulse of a song. Clap with the beat. Count 1, 2, 3, 4.', 'drum'),
    G('Ritme | Rhythm', 'Ritme is die patroon van lang en kort klanke. Klap die woorde: pa-ta-ta pa. | Rhythm is the pattern of long and short sounds. Clap the words: pa-ta-ta pa.', 'clapping-hands'),
    G('Note en rus | Notes and rests', 'Kwartnoot: 1 slag. Halfnoot: 2 slae. Heelnoot: 4 slae. ’n Rus is ’n stilte. | A quarter note lasts 1 beat. A half note lasts 2 beats. A whole note lasts 4 beats. A rest is a silence.', undefined, undefined, D(NOTES, [dp('q', 70, 190, 'Kwartnoot | Quarter note', '1 slag. | 1 beat.'), dp('h', 150, 190, 'Halfnoot | Half note', '2 slae. | 2 beats.'), dp('w', 240, 170, 'Heelnoot | Whole note', '4 slae. | 4 beats.'), dp('r', 320, 150, 'Kwartrus | Quarter rest', '1 slag stilte. | 1 beat of silence.')])),
    G('Maat | Metre', 'Ons tel in 2, 3 of 4. Die eerste slag is sterk: EEN, twee, drie, vier. | We count in 2, 3 or 4. The first beat is strong: ONE, two, three, four.', 'musical-notes'),
  ],
  [
    Q(1, 'Wat is die beat? | What is the beat?', 'die gelyke polsslag | the steady pulse', ['die woorde van ’n lied | the words of a song', 'die kleur van die lied | the colour of the song', 'die prys van ’n lied | the price of a song'], 'Beat is soos ’n hartklop. | The beat is like a heartbeat.'),
    Q(1, 'Hoeveel slae het ’n kwartnoot? | How many beats has a quarter note?', '1 | 1', ['2 | 2', '3 | 3', '4 | 4'], 'Kwart is een slag. | A quarter note is one beat.'),
    Q(1, 'Hoeveel slae het ’n halfnoot? | How many beats has a half note?', '2 | 2', ['1 | 1', '3 | 3', '4 | 4'], 'Half is twee slae. | A half note is two beats.'),
    Q(1, 'Hoeveel slae het ’n heelnoot? | How many beats has a whole note?', '4 | 4', ['1 | 1', '2 | 2', '3 | 3'], 'Heel is vier slae. | A whole note is four beats.'),
    Q(2, 'Wat is ’n rus? | What is a rest?', 'stilte in die musiek | silence in the music', ['’n harde klank | a loud sound', '’n vinnige noot | a fast note', 'die klank van ’n harde trom | the sound of a loud drum'], 'Ons maak geen klank nie. | We make no sound.'),
    Q(2, 'Wat is ritme? | What is rhythm?', 'patroon van lang en kort klanke | a pattern of long and short sounds', ['net die woorde | only the words', 'net die kleure | only the colours', 'net die kleure van die instrumente | only the colours of the instruments'], 'Lank en kort wissel. | Long and short alternate.'),
    Q(2, 'Ons klap pa-ta-ta pa. Dit is … | We clap pa-ta-ta pa. That is a …', 'ritme | rhythm', ['kleur | colour', 'prent | picture', 'verhaal | story'], 'Lank en kort klanke. | Long and short sounds.'),
    Q(2, 'Watter noot is die langste? | Which note lasts longest?', 'heelnoot | whole note', ['kwartnoot | quarter note', 'halfnoot | half note', 'rus | rest'], 'Vier slae. | Four beats.'),
    Q(2, 'Watter noot is die kortste? | Which note lasts shortest of these?', 'kwartnoot | quarter note', ['halfnoot | half note', 'heelnoot | whole note', 'beide ewe lank | both equally long'], 'Een slag. | One beat.'),
    Q(3, 'Twee kwartnote is soveel as een … | Two quarter notes equal one …', 'halfnoot | half note', ['heelnoot | whole note', 'rus | rest', 'kwartnoot | quarter note'], '1 + 1 = 2.'),
    Q(3, 'Twee halfnote is soveel as een … | Two half notes equal one …', 'heelnoot | whole note', ['kwartnoot | quarter note', 'rus | rest', 'halfnoot | half note'], '2 + 2 = 4.'),
    Q(3, 'Ons tel EEN, twee, drie, vier. Watter slag is sterk? | We count ONE, two, three, four. Which beat is strong?', 'die eerste | the first', ['die tweede | the second', 'die derde | the third', 'die vierde | the fourth'], 'EEN is sterk. | ONE is strong.'),
    Q(3, 'Hoeveel slae is ’n halfnoot en ’n kwartnoot saam? | How many beats are a half note and a quarter note together?', '3 | 3', ['2 | 2', '4 | 4', '1 | 1'], '2 + 1 = 3.'),
    Q(3, 'Wat doen ons met ’n kwartrus? | What do we do at a quarter rest?', 'ons bly een slag stil | we stay quiet for one beat', ['ons dans vinniger en klap harder | we dance faster and clap louder', 'ons dans vinniger | we dance faster', 'ons gaan huis toe | we go home'], 'Stilte van een slag. | One beat of silence.'),
    Q(4, 'Een heelnoot is soveel as … kwartnote. | One whole note equals … quarter notes.', '4 | 4', ['2 | 2', '3 | 3', '8 | 8'], '4 × 1 = 4.'),
    Q(4, 'Klap: kwart, kwart, half. Hoeveel slae? | Clap: quarter, quarter, half. How many beats?', '4 | 4', ['3 | 3', '5 | 5', '2 | 2'], '1 + 1 + 2 = 4.'),
    Q(4, 'In ’n lied van 4 slae kom twee halfnote. Is die maat vol? | In a bar of 4 beats there are two half notes. Is the bar full?', 'ja, 4 slae | yes, 4 beats', ['nee, net 1 slag is oor | no, only 1 beat is left', 'nee, 6 slae | no, 6 beats', 'nee, 8 slae | no, 8 beats'], '2 + 2 = 4.'),
    Q(5, 'Kwart, rus, halfnoot, kwart. Hoeveel slae altesaam? | Quarter, rest, half note, quarter. How many beats altogether?', '5 | 5', ['4 | 4', '6 | 6', '7 | 7'], '1 + 1 + 2 + 1 = 5.'),
    Q(1, 'Wat doen ons met die beat? | What do we do with the beat?', 'klap en stamp | clap and stamp', ['sluit ons oë | close our eyes', 'bly stil vir altyd | stay silent for ever', 'hardloop weg | run away'], 'Ons voel die beat. | We feel the beat.'),
  ],
);

// ================================================================= tempo, dynamics, pitch
const U5: Unit = U(
  'life-g-tempo-pitch',
  'Vinnig, hard en hoog | Fast, loud and high',
  'Tempo, dinamika en toonhoogte | Tempo, dynamics and pitch',
  'musical-notes',
  [life(2, 2, 'Creative Arts (Performing Arts): tempo, dynamics, pitch and tone colour in music'), life(1, 2, 'Creative Arts (Performing Arts): contrasts (soft/hard, fast/slow)')],
  [
    G('Tempo | Tempo', 'Tempo is hoe vinnig musiek gaan. ’n Hardloper se musiek is vinnig. ’n Wieglied is stadig. | Tempo is how fast music goes. A runner’s music is fast. A lullaby is slow.', 'musical-note'),
    G('Dinamika | Dynamics', 'Dinamika is hoe hard of sag. ’n Muis is sag. ’n Olifant is hard. | Dynamics is how loud or soft. A mouse is soft. An elephant is loud.', 'speaker-high-volume'),
    G('Toonhoogte | Pitch', 'Hoog en laag klanke. ’n Voël is hoog. ’n Leeu se brul is laag. Toonhoogte is hoe hoog of laag. | High and low sounds. A bird is high. A lion’s roar is low. Pitch is how high or low.', 'bird'),
    G('Kleur en gemoed | Colour and mood', 'Elke instrument het sy eie klankkleur. Musiek kan bly, hartseer, kalm of opgewonde voel. Ons sing in ’n kanon: een begin, die ander volg. | Each instrument has its own tone colour. Music can sound happy, sad, calm or excited. We sing in a canon: one starts, the others follow.', 'violin'),
  ],
  [
    Q(1, 'Wat is tempo? | What is tempo?', 'hoe vinnig musiek gaan | how fast music goes', ['hoe hard musiek is | how loud music is', 'hoe hoog ’n klank is | how high a sound is', 'watter instrument speel | which instrument plays'], 'Tempo is spoed. | Tempo is speed.'),
    Q(1, '’n Wieglied is … | A lullaby is …', 'stadig en sag | slow and soft', ['vinnig en hard | fast and loud', 'baie hard | very loud', 'baie vinnig | very fast'], 'Dit laat babas slaap. | It lulls babies to sleep.'),
    Q(1, 'Wat is dinamika? | What are dynamics?', 'hard en sag | loud and soft', ['vinnig en stadig | fast and slow', 'hoog en laag | high and low', 'rooi en blou | red and blue'], 'Dinamika is volume. | Dynamics is volume.'),
    Q(1, 'Watter klank is hoog? | Which sound is high?', '’n voël se fluit | a bird’s whistle', ['’n leeu se brul | a lion’s roar', '’n groot olifant se stamp | a big elephant’s stomp', '’n swaar trom | a heavy drum'], 'Voëls is hoog. | Birds are high.'),
    Q(2, 'Watter klank is laag? | Which sound is low?', '’n leeu se brul | a lion’s roar', ['die fluit van ’n klein voëltjie | the whistle of a tiny bird', '’n muis | a mouse', '’n fluitjie | a whistle'], 'Leeus is laag. | Lions are low.'),
    Q(2, '’n Muis se musiek is … | A mouse’s music is …', 'sag | soft', ['hard | loud', 'baie hard | very loud', 'donderend | thundering'], 'Klein diere is sag. | Small animals are soft.'),
    Q(2, '’n Olifant se musiek is … | An elephant’s music is …', 'hard en swaar | loud and heavy', ['sag en lig | soft and light', 'baie sag en baie lig | very soft and very light', 'fluisterend | whispering'], 'Groot diere is hard. | Big animals are loud.'),
    Q(2, 'Wat is toonhoogte? | What is pitch?', 'hoe hoog of laag | how high or low', ['hoe vinnig | how fast', 'hoe vinnig die lied gaan | how fast the song goes', 'hoe lank | how long'], 'Toonhoogte is hoog en laag. | Pitch is high and low.'),
    Q(2, 'Vinnige musiek pas by ’n … | Fast music fits a …', 'hardloper | runner', ['slapende baba | sleeping baby', 'slak | snail', 'stil bos | quiet forest'], 'Vinnig, soos hardloop. | Fast, like running.'),
    Q(3, 'Wat is klankkleur? | What is tone colour?', 'hoe ’n instrument klink | how an instrument sounds', ['die kleur van die instrument | the colour of the instrument', 'hoe hard iemand sing | how loud someone sings', 'hoe vinnig ’n liedjie is | how fast a song is'], 'Elke instrument klink anders. | Each instrument sounds different.'),
    Q(3, 'Watter gevoel het hartseer musiek? | How does sad music feel?', 'stadig en sag | slow and soft', ['vinnig en hard | fast and loud', 'baie vrolik | very cheerful', 'wild en vrolik | wild and happy'], 'Hartseer is stil. | Sad is quiet.'),
    Q(3, 'Vrolike musiek is meestal … | Happy music is usually …', 'vinnig en helder | fast and bright', ['stadig en donker | slow and dark', 'baie stil | very quiet', 'baie laag en swaar | very low and heavy'], 'Vrolik is lig. | Happy is light.'),
    Q(3, 'In ’n kanon … | In a canon …', 'begin een, ander volg | one starts, others follow', ['almal sing saam presies | all sing exactly together', 'niemand sing nie | nobody sings', 'net een sing altyd | only one always sings'], 'Eerste begin, ander kom in. | One begins, others come in.'),
    Q(3, 'Roep en antwoord beteken … | Call and response means …', 'een roep, ander antwoord | one calls, others answer', ['almal skree gelyk | all shout together', 'almal sing dieselfde lied saam | everyone sings the same song together', 'net hand klap | only hand clapping'], 'Dit is soos praat in liedjies. | It is like talking in song.'),
    Q(4, 'Die musiek raak hard, hard, hard. Wat verander? | The music gets louder and louder. What changes?', 'dinamika | dynamics', ['tempo | tempo', 'toonhoogte | pitch', 'klankkleur | tone colour'], 'Hard en sag is dinamika. | Loud and soft is dynamics.'),
    Q(4, 'Die musiek gaan hoër en hoër. Wat verander? | The music goes higher and higher. What changes?', 'toonhoogte | pitch', ['tempo | tempo', 'dinamika | dynamics', 'klankkleur | tone colour'], 'Hoog en laag is toonhoogte. | High and low is pitch.'),
    Q(4, 'Die musiek gaan vinniger en vinniger. Wat verander? | The music goes faster and faster. What changes?', 'tempo | tempo', ['dinamika | dynamics', 'toonhoogte | pitch', 'klankkleur | tone colour'], 'Vinnig en stadig is tempo. | Fast and slow is tempo.'),
    Q(5, 'Oupa is hard, laag en stadig. Wat is die voël? | Grandpa is loud, low and slow. What is the bird like?', 'sag, hoog en vinnig | soft, high and fast', ['hard, laag en stadig | loud, low and slow', 'hard, hoog en stadig | loud, high and slow', 'baie hard en stadig | very loud and slow'], 'Die voël is die teenoorgestelde. | The bird is the opposite.'),
    Q(1, 'Wat gee ’n trom vir ’n lied? | What does a drum give a song?', '’n beat | a beat', ['’n kleur | a colour', '’n reuk | a smell', '’n smaak | a taste'], 'Ons slaan die trom. | We hit the drum.', 'drum'),
  ],
);

// ================================================================= South African instruments
const U6: Unit = U(
  'life-g-sa-instruments',
  'Suid-Afrikaanse instrumente | South African instruments',
  'Marimba, trom en pennyfluitjie | Marimba, drum and penny whistle',
  'drum',
  [life(3, 3, 'Creative Arts (Performing Arts): identify well-known South African instruments and their sounds')],
  [
    G('Slaan en skud | Hit and shake', 'Die trom en die skudder is perkussie. Jy slaan of skud dit. Die isigubhu is ’n groot trom. | The drum and the shaker are percussion. You hit or shake them. The isigubhu is a big drum.', 'drum'),
    G('Marimba en mbira | Marimba and mbira', 'Die marimba het houtstawe wat jy met stokkies slaan. Die mbira het metaalspriete wat jy met jou duime tokkel. | The marimba has wooden bars that you hit with sticks. The mbira has metal tongues that you pluck with your thumbs.', 'musical-keyboard'),
    G('Blaas | Blow', 'Die pennyfluitjie speel kwela-musiek. Die vuvuzela is ’n lang toeter. ’n Konsertina het ’n blaasbalk en knoppies. | The penny whistle plays kwela music. The vuvuzela is a long horn. A concertina has bellows and buttons.', 'trumpet'),
    G('Snare | Strings', 'Die ramkie het snare wat jy tokkel. Die kitaar het ook snare. Elke instrument het sy eie klank. | The ramkie has strings that you pluck. The guitar has strings too. Each instrument has its own sound.', 'guitar'),
  ],
  [
    Q(1, 'Wat slaan ons? | What do we hit?', '’n trom | a drum', ['’n fluit | a flute', '’n kitaar | a guitar', '’n konsertina | a concertina'], 'Trom is perkussie. | A drum is percussion.', 'drum'),
    Q(1, 'Wat blaas ons? | What do we blow?', '’n fluitjie | a whistle', ['’n groot trom met stokkies | a big drum with sticks', '’n marimba | a marimba', '’n ramkie | a ramkie'], 'Ons blaas in ’n fluitjie. | We blow into a whistle.'),
    Q(1, 'Waarmee speel jy ’n marimba? | What do you play a marimba with?', 'stokkies | sticks', ['jou voete | your feet', 'jou mond | your mouth', 'jou neus | your nose'], 'Jy slaan die houtstawe. | You hit the wooden bars.', 'musical-keyboard'),
    Q(1, 'Wat is ’n vuvuzela? | What is a vuvuzela?', '’n lang toeter | a long horn', ['’n soort trom | a kind of drum', '’n soort kitaar | a kind of guitar', '’n soort fluit met gate | a kind of holed flute'], 'Jy blaas daarin. | You blow into it.', 'trumpet'),
    Q(2, 'Die marimba het … | The marimba has …', 'houtstawe | wooden bars', ['metaalstawe net | only metal bars', 'snare | strings', 'blaasbalk | bellows'], 'Hout klink warm. | Wood sounds warm.'),
    Q(2, 'Die mbira word met die … gespeel. | The mbira is played with the …', 'duime | thumbs', ['voete | feet', 'knieë | knees', 'voete en knieë | feet and knees'], 'Duime tokkel die spriete. | Thumbs pluck the tongues.'),
    Q(2, 'Wat speel kwela-musiek? | What plays kwela music?', 'pennyfluitjie | penny whistle', ['sleutelklavier | keyboard', '’n groot koper-trompet | a big brass trumpet', 'sakkepyp | bagpipes'], 'Kwela het ’n fluitjie. | Kwela has a whistle.', 'flute'),
    Q(2, 'Watter een het snare? | Which one has strings?', 'ramkie | ramkie', ['trom | drum', 'vuvuzela | vuvuzela', 'marimba | marimba'], 'Ramkie het snare. | The ramkie has strings.', 'guitar'),
    Q(2, 'Wat het ’n konsertina? | What does a concertina have?', 'blaasbalk en knoppies | bellows and buttons', ['houtstawe | wooden bars', 'spriete | tongues', 'houtstawe en twee stokkies | wooden bars and two sticks'], 'Jy trek dit oop en toe. | You pull it open and shut.', 'accordion'),
    Q(3, 'Wat is die groep van trom en skudder? | What group are the drum and the shaker?', 'perkussie | percussion', ['snaar | strings', 'blaasinstrumente | wind instruments', 'sleutel | keys'], 'Jy slaan of skud. | You hit or shake.'),
    Q(3, 'Watter is ’n blaasinstrument? | Which one is a wind instrument?', 'fluit | flute', ['trom | drum', 'marimba | marimba', 'ramkie | ramkie'], 'Jy blaas lug. | You blow air.', 'flute'),
    Q(3, 'Watter is ’n snaarinstrument? | Which one is a string instrument?', 'kitaar | guitar', ['trom | drum', 'fluit | flute', 'marimba | marimba'], 'Snare word getokkel. | Strings are plucked.', 'guitar'),
    Q(3, 'Elke instrument het sy eie … | Each instrument has its own …', 'klank | sound', ['kleur van haar | hair colour', 'reuk | smell', 'smaak | taste'], 'Klank is klankkleur. | Sound is tone colour.'),
    Q(3, 'Wat maak die isigubhu? | What is an isigubhu?', '’n groot trom | a big drum', ['’n klein fluitjie | a small whistle', '’n snaar | a string', '’n toeter | a horn'], 'Dit is ’n Zoeloe-trom. | It is a Zulu drum.'),
    Q(4, 'Ons het 2 tromme, 1 marimba en 3 fluitjies. Hoeveel instrumente? | We have 2 drums, 1 marimba and 3 whistles. How many instruments?', '6 | 6', ['5 | 5', '7 | 7', '3 | 3'], '2 + 1 + 3 = 6.'),
    Q(4, 'Watter paar is albei perkussie? | Which pair is both percussion?', 'trom en marimba | drum and marimba', ['trom en fluit | drum and flute', 'marimba en kitaar | marimba and guitar', 'fluit en kitaar | flute and guitar'], 'Albei word geslaan. | Both are hit.'),
    Q(4, 'Hoekom klink ’n trom anders as ’n fluit? | Why does a drum sound different from a flute?', 'elke instrument het ’n eie klankkleur | each has its own tone colour', ['die trom is rooi en die fluit is groen | the drum is red and the flute is green', 'die fluit is groot | the flute is big', 'hulle klink dieselfde | they sound the same'], 'Elk het sy eie klank. | Each has its own sound.'),
    Q(5, 'Jy hoor houtstawe wat geslaan word, saam met trom. Watter instrumente? | You hear wooden bars struck and a drum. Which instruments?', 'marimba en trom | marimba and drum', ['fluit en kitaar | flute and guitar', 'viool en trompet | violin and trumpet', 'ramkie en konsertina | ramkie and concertina'], 'Beide word geslaan. | Both are struck.'),
    Q(1, 'Waarmee tokkel jy ’n kitaar? | What do you use to pluck a guitar?', 'vingers | fingers', ['voete | feet', 'tande | teeth', 'jou voete en tone | your feet and toes'], 'Jy tokkel met die vingers. | You pluck with the fingers.'),
  ],
);

// ================================================================= drama and puppets
const U7: Unit = U(
  'life-g-drama-puppets',
  'Drama en poppe | Drama and puppets',
  'Speel ’n storie met jou liggaam | Act a story with your body',
  'performing-arts',
  [life(2, 1, 'Creative Arts (Performing Arts): story-telling, role play, puppets, characters'), life(3, 1, 'Creative Arts (Performing Arts): role play with beginning, middle and end; characters by voice and body'), life(1, 1, 'Creative Arts (Performing Arts): mime')],
  [
    G('’n Storie het drie dele | A story has three parts', '’n Storie het ’n begin, ’n middel en ’n einde. Eers kom die karakter. Dan gebeur iets. Dan kry ons ’n einde. | A story has a beginning, a middle and an end. First the character comes. Then something happens. Then there is an ending.', 'books'),
    G('Mime | Mime', 'Mime is om sonder woorde te speel. Jy eet ’n roomys of bak ’n koek met jou hande en gesig. | Mime is acting without words. You eat an ice cream or bake a cake with your hands and face.', 'performing-arts'),
    G('Karakters | Characters', 'Ons verander ons stem en ons liggaam vir ’n karakter. ’n Ouma praat sag en loop stadig. ’n Reus praat hard en loop swaar. | We change our voice and body for a character. A gran speaks softly and walks slowly. A giant speaks loudly and walks heavily.', 'older-person'),
    G('Poppe | Puppets', 'Daar is sokpoppe, vingerpoppe en skadupoppe. Beweeg die pop en praat vir dit. Gebruik ’n klein poppekas. | There are sock puppets, finger puppets and shadow puppets. Move the puppet and speak for it. Use a small puppet theatre.', 'teddy-bear'),
  ],
  [
    Q(1, 'Hoeveel dele het ’n storie? | How many parts has a story?', '3 | 3', ['1 | 1', '2 | 2', '5 | 5'], 'Begin, middel, einde. | Beginning, middle, end.'),
    Q(1, 'Wat kom eerste in ’n storie? | What comes first in a story?', 'die begin | the beginning', ['die einde van die dag | the end of the day', 'die middel | the middle', 'die applous | the applause'], 'Begin eerste. | The beginning comes first.'),
    Q(1, 'Wat is mime? | What is mime?', 'speel sonder woorde | acting without words', ['net sing en dans in koor | only singing and dancing in a choir', 'net praat | only talking', 'net skree | only shouting'], 'Jy gebruik jou liggaam. | You use your body.'),
    Q(1, 'Watter een is ’n pop? | Which one is a puppet?', 'sokpop | sock puppet', ['sokkie | an ordinary sock', 'pen | a pen', 'blok | a block'], 'Jy beweeg dit met jou hand. | You move it with your hand.'),
    Q(2, 'Wat gebeur aan die einde? | What happens at the end?', 'die storie eindig | the story finishes', ['die storie begin | the story starts', 'iets nuuts begin | something new starts', 'iets heeltemal nuuts begin | something totally new starts'], 'Einde is die laaste deel. | The end is the last part.'),
    Q(2, 'Hoe speel ons ’n roomys-eet sonder woorde? | How do we act eating an ice cream with no words?', 'met mime | with mime', ['met ’n liedjie | with a song', 'met ’n boek | with a book', 'met ’n skêr | with scissors'], 'Gebare wys dit. | Gestures show it.'),
    Q(2, 'Hoe loop ’n reus? | How does a giant walk?', 'swaar en groot | heavy and big', ['soos ’n muis in die gras | like a mouse in the grass', 'soos ’n muis | like a mouse', 'soos ’n voël | like a bird'], 'Reuse is groot. | Giants are big.'),
    Q(2, 'Hoe praat ’n ouma sag? | How does a gran speak?', 'sag en stadig | softly and slowly', ['hard en vinnig | loudly and fast', 'soos ’n reus | like a giant', 'soos ’n donderstorm | like a thunderstorm'], 'Ouma is sag. | Gran is soft.'),
    Q(2, 'Wat is ’n poppekas? | What is a puppet theatre?', 'klein verhoog vir poppe | a small stage for puppets', ['’n kas vir skoene | a cupboard for shoes', 'groot kas vir al ons klere en skoene | a big cupboard for all our clothes and shoes', '’n soort bed | a kind of bed'], 'Poppe speel daar. | Puppets perform there.'),
    Q(3, 'Wat verander ons vir ’n karakter? | What do we change for a character?', 'ons stem en liggaam | our voice and body', ['ons naam net | only our name', 'ons skoene net | only our shoes', 'ons huis en ons adres altyd | our house and address always'], 'Karakters klink en loop anders. | Characters sound and move differently.'),
    Q(3, 'Wat is ’n skadupop? | What is a shadow puppet?', '’n pop se skaduwee | a puppet’s shadow', ['’n pop wat in die skaduwee slaap | a puppet that sleeps in the shade', '’n pop wat sing | a puppet that sings', '’n pop wat vlieg | a puppet that flies'], 'Lig en ’n skerm wys dit. | Light and a screen show it.'),
    Q(3, 'In die middel van ’n storie … | In the middle of a story …', 'gebeur iets | something happens', ['bly alles dieselfde | everything stays the same', 'sê ons totsiens | we say goodbye', 'is die storie klaar | the story is over'], 'Daar is ’n probleem. | There is a problem.'),
    Q(3, 'Wat doen ’n goeie akteur? | What does a good actor do?', 'luister en speel saam | listens and plays along', ['praat altyd alleen | always talks alone', 'lag vir ander | laughs at others', 'wil net self praat en ander stilmaak | only wants to talk and silence others'], 'Spel is saamwerk. | Acting is teamwork.'),
    Q(3, 'Wat is ’n geluidseffek? | What is a sound effect?', '’n klank wat die storie wys | a sound that shows the story', ['’n liedjie sonder woorde | a song with no words', '’n soort kleur | a kind of colour', '’n liedjie met woorde wat ons almal ken | a song with words that we all know'], 'Dit klink soos ’n hond blaf. | It sounds like a dog barking.'),
    Q(4, 'Jy mime ’n koek bak. Wat doen jy? | You mime baking a cake. What do you do?', 'meng en roer met jou hande | mix and stir with your hands', ['skree hard | shout loudly', 'sing ’n lied | sing a song', 'sing ’n lang lied met baie woorde en dans | sing a long song with many words and dance'], 'Wys die dade. | Show the actions.'),
    Q(4, 'Wie praat in ’n poppe-storie? | Who speaks in a puppet story?', 'ons praat vir die pop | we speak for the puppet', ['die pop praat self | the puppet speaks alone', 'die pop praat self sonder ons hulp | the puppet talks all by itself', 'die kas | the cupboard'], 'Ons gee stem aan die pop. | We give the puppet a voice.'),
    Q(4, 'In ’n storie is daar 1 begin, 1 middel en 1 einde. Hoeveel dele? | A story has 1 beginning, 1 middle and 1 end. How many parts?', '3 | 3', ['2 | 2', '4 | 4', '1 | 1'], '1 + 1 + 1 = 3.'),
    Q(5, 'Ons speel ’n storie: ’n kind verdwaal, kry hulp, kom veilig tuis. Wat is die einde? | We act a story: a child gets lost, finds help, gets home safely. What is the ending?', 'sy kom veilig tuis | she gets home safely', ['sy verdwaal en kry nooit hulp nie | she gets lost and never finds help', 'sy kry hulp | she finds help', 'sy gaan slaap | she goes to sleep'], 'Laaste deel is die einde. | The last part is the end.'),
    Q(1, 'Wat is ’n karakter? | What is a character?', 'iemand in die storie | someone in the story', ['die naam van die storieboek self | the name of the storybook itself', '’n soort sop | a kind of soup', '’n liedjie | a song'], 'Karakters is in stories. | Characters are in stories.'),
  ],
);

// ================================================================= dance
const U8: Unit = U(
  'life-g-dance-south-africa',
  'Dans in Suid-Afrika | Dance in South Africa',
  'Gumboot, pantsula en indlamu | Gumboot, pantsula and indlamu',
  'man-dancing',
  [life(2, 3, 'Creative Arts (Performing Arts): South African dances (rubber-boot dance)'), life(3, 3, 'Creative Arts (Performing Arts): learn and combine movements of South African dances (Pantsula, Indian dance)')],
  [
    G('Gumboot-dans | Gumboot dance', 'By die gumboot-dans slaan dansers op hul rubberstewels en stamp. Mynwerkers het dit lank gelede begin. Die stewels maak ritme. | In the gumboot dance, dancers slap their rubber boots and stamp. Mineworkers began it long ago. The boots make a rhythm.', 'high-heeled-shoe'),
    G('Pantsula | Pantsula', 'Pantsula is ’n straatdans uit die townships. Die dansers het vinnige voetwerk en tel hul bewegings in ’n groep. | Pantsula is a street dance from the townships. The dancers have quick footwork and move together in a group.', 'man-dancing'),
    G('Indlamu en ander dans | Indlamu and others', 'Indlamu is ’n Zoeloe-dans met hoë skoppe en harde stampe. Daar is ook Indiese dans met handgebare en gesigsuitdrukkings. | Indlamu is a Zulu dance with high kicks and strong stamps. There is also Indian dance with hand gestures and facial expressions.', 'woman-dancing'),
    G('Dans saam veilig | Dance together safely', 'Maak plek. Kyk na die leier. Maak ritme met jou voete en hande. Warm eers op en rek. | Make space. Watch the leader. Make rhythm with your feet and hands. Warm up and stretch first.', 'footprints'),
  ],
  [
    Q(1, 'Waarmee maak die gumboot-dansers ritme? | What do gumboot dancers make rhythm with?', 'stewels en stamp | boots and stamping', ['net hul harde stemme en klanke | only their loud voices and sounds', 'net hul oë | only their eyes', 'net ’n fluit | only a flute'], 'Hulle slaan hul stewels. | They slap their boots.', 'high-heeled-shoe'),
    Q(1, 'Wat is pantsula? | What is pantsula?', 'straatdans | street dance', ['’n soort sop | a kind of soup', '’n fluit | a flute', '’n lied alleen | only a song'], 'Dit kom van die townships. | It comes from the townships.'),
    Q(1, 'Watter dans het hoë skoppe en stampe? | Which dance has high kicks and stamps?', 'indlamu | indlamu', ['gumboot-dans | gumboot dance', 'pantsula | pantsula', 'stil sit | sitting still'], 'Indlamu is Zoeloe. | Indlamu is Zulu.'),
    Q(1, 'Wat doen ons eerste voor ons dans? | What do we do before we dance?', 'warm op en rek | warm up and stretch', ['eet ’n groot ete en gaan lê | eat a big meal and lie down', 'gaan slaap | go to sleep', 'sit stil | sit still'], 'Dit hou ons veilig. | It keeps us safe.'),
    Q(2, 'Wie het die gumboot-dans begin? | Who began the gumboot dance?', 'mynwerkers | mineworkers', ['bakkers | bakers', 'brandweermanne | firefighters', 'onderwysers | teachers'], 'Hulle het stewels gedra. | They wore boots.'),
    Q(2, 'Pantsula het vinnige … | Pantsula has quick …', 'voetwerk | footwork', ['stemme | voices', 'klere en hoede | clothes and hats', 'ore | ears'], 'Die voete beweeg vinnig. | The feet move quickly.'),
    Q(2, 'Waarmee dans Indiese dansers? | What do Indian dancers use to tell a story?', 'hande en gesig | hands and face', ['net hul voete | only their feet', 'net hul voete en hul rug | only their feet and back', 'net hul tande | only their teeth'], 'Handgebare en gesigte. | Hand gestures and faces.'),
    Q(2, 'Waar kom pantsula vandaan? | Where does pantsula come from?', 'die townships | the townships', ['die see | the sea', 'die woestyn | the desert', 'die berge alleen | only the mountains'], 'Dit is ’n straatdans. | It is a street dance.'),
    Q(2, 'Wat dra gumboot-dansers? | What do gumboot dancers wear?', 'rubberstewels | rubber boots', ['balletskoene met linte | ballet shoes with ribbons', 'balletskoene | ballet shoes', 'swemvinne | swimming fins'], 'Gumboot is rubberstewel. | A gumboot is a rubber boot.', 'high-heeled-shoe'),
    Q(3, 'Wat doen ons in ’n groep? | What do we do in a group dance?', 'ons beweeg saam | we move together', ['elkeen doen iets anders | everyone does something different', 'ons staan stil | we stand still', 'ons praat net | we only talk'], 'Groepe dans saam. | Groups dance together.'),
    Q(3, 'Wat is ritme in ’n dans? | What is rhythm in a dance?', 'patroon van stampe en klappe | a pattern of stamps and claps', ['kleur van klere | the colour of clothes', 'grootte van die vloer | the size of the floor', 'kleur en vorm van die dansers se klere | colour and shape of the dancers’ clothes'], 'Ritme is ’n patroon. | Rhythm is a pattern.'),
    Q(3, 'Wat is ’n goeie manier om pas te leer? | What is a good way to learn steps?', 'kyk na die leier | watch the leader', ['maak jou oë toe | close your eyes', 'loop weg | walk away', 'maak jou oë toe en wag net | close your eyes and just wait'], 'Ons volg die leier. | We follow the leader.'),
    Q(3, 'Wat beteken dit om te stamp? | What does it mean to stamp?', 'hard op die grond trap | to step hard on the ground', ['sag en stil op jou tone loop | to walk softly and quietly on tiptoe', 'stil staan | to stand still', 'op en af spring | to jump up and down'], 'Stamp maak klank. | Stamping makes a sound.'),
    Q(3, 'Watter dans slaan op die stewels? | Which dance slaps the boots?', 'gumboot-dans | gumboot dance', ['Indiese dans met gebare | Indian dance with gestures', 'Indiese dans | Indian dance', 'baletdans | ballet'], 'Ons slaan die stewels. | We slap the boots.'),
    Q(4, 'Hoeveel dansers is daar as 3 gumboot- en 2 pantsula-dansers saam is? | How many dancers are there if 3 gumboot and 2 pantsula dancers dance together?', '5 | 5', ['1 | 1', '6 | 6', '32 | 32'], '3 + 2 = 5.'),
    Q(4, 'Ons stamp 4 keer en klap 4 keer. Hoeveel slae? | We stamp 4 times and clap 4 times. How many beats?', '8 | 8', ['4 | 4', '6 | 6', '16 | 16'], '4 + 4 = 8.'),
    Q(4, 'Waarom moet ons plek maak om te dans? | Why do we make space to dance?', 'sodat niemand seerkry nie | so nobody gets hurt', ['sodat die vloer groot lyk | so the floor looks big', 'sodat dit stil is | so it is quiet', 'sodat ons kan slaap | so we can sleep'], 'Ons bots anders. | We would bump otherwise.'),
    Q(5, 'Ons wil ’n ritme met 2 stampe en 2 klappe herhaal. Hoeveel slae in 3 herhalings? | We repeat a rhythm of 2 stamps and 2 claps. How many beats in 3 repeats?', '12 | 12', ['16 | 16', '6 | 6', '9 | 9'], '4 + 4 + 4 = 12.'),
    Q(1, 'Wat doen ons met ons voete in ’n dans? | What do we do with our feet in a dance?', 'stamp en trap | stamp and step', ['hou hulle stil | keep them still', 'steek hulle weg | hide them', 'skop mense | kick people'], 'Voete maak ritme. | Feet make rhythm.'),
  ],
);
void line;

export const UNITS_LIFE53: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8];
