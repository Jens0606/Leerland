// Deep course "body" (Human body and life sciences), units 6–13: ear and senses, heart, blood, lungs, digestion,
// nutrition, teeth, brain and nervous system.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  ...(pic ? { pic } : {}),
});

const tube = (d: string, w: number, fill: string) => `<path d="${d}" fill="none" stroke="#333" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ───────────────────────── Unit 6: hearing, smell, taste, touch ─────────────────────────

const EAR = `
<path d="M66 36 L400 30 L400 286 L122 286 L66 214Z" fill="#f2e6cf" stroke="#333" stroke-width="2"/>
<path d="M70 104 C28 58 6 112 22 152 C34 192 62 204 74 182 C60 160 56 132 70 104Z" fill="#f4c7a6" stroke="#333" stroke-width="2.5"/>
<path d="M62 118 C44 100 32 124 40 146 C46 162 56 164 60 154" fill="none" stroke="#d99f7c" stroke-width="2"/>
<rect x="68" y="128" width="84" height="24" fill="#fbe0cf" stroke="#333" stroke-width="2"/>
<ellipse cx="186" cy="146" rx="38" ry="46" fill="#fdf6ee" stroke="#333" stroke-width="2"/>
<ellipse cx="152" cy="140" rx="4.5" ry="24" fill="#e9a3a3" stroke="#333" stroke-width="1.5"/>
${tube('M158 138 L172 122', 6, '#fff7e0')}<circle cx="175" cy="119" r="6" fill="#fff7e0" stroke="#333" stroke-width="2"/>
${tube('M178 124 L192 140', 5, '#fff7e0')}
${tube('M192 140 L206 146', 4, '#fff7e0')}<ellipse cx="208" cy="146" rx="4" ry="8" fill="#fff7e0" stroke="#333" stroke-width="2"/>
${tube('M186 124 C186 106 226 108 234 120', 5, '#cfe8f7')}
<g fill="none" stroke="#333" stroke-width="7"><ellipse cx="236" cy="92" rx="28" ry="11"/><ellipse cx="258" cy="86" rx="11" ry="28"/><ellipse cx="248" cy="92" rx="22" ry="13" transform="rotate(-45 248 92)"/></g>
<g fill="none" stroke="#cfe8f7" stroke-width="3.5"><ellipse cx="236" cy="92" rx="28" ry="11"/><ellipse cx="258" cy="86" rx="11" ry="28"/><ellipse cx="248" cy="92" rx="22" ry="13" transform="rotate(-45 248 92)"/></g>
<circle cx="246" cy="172" r="32" fill="#cfe8f7" stroke="#333" stroke-width="2.5"/>
<path d="M270 172 A24 24 0 1 0 246 196 A16 16 0 1 0 246 156 A9 9 0 1 0 255 172" fill="none" stroke="#5b9bd5" stroke-width="3"/>
${tube('M274 168 C310 166 340 152 396 140', 8, '#f6dd95')}
${tube('M186 190 C192 224 176 254 148 280', 8, '#bfe2f5')}`;

const U6: Unit = {
  id: 'body-ear',
  title: B('Gehoor, reuk, smaak en tas', 'Hearing, smell, taste and touch'),
  blurb: B('Hoe verander trillende lug in musiek – en hoekom smaak kos vaal as jou neus toe is?', 'How does shaking air become music – and why does food taste dull when your nose is blocked?'),
  pic: 'ear',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Energy and sound (the human ear, how we hear, hearing damage)' }, { grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things (life processes: senses)' }],
  pages: [
    {
      title: B('Klank is ŉ bewing', 'Sound is a vibration'),
      text: B(
        'Klank ontstaan wanneer iets bewe, soos ŉ trommelvel of jou stembande. Die bewing stoot die lugdeeltjies saam en laat ŉ golf deur die lug (of water of vastestof) beweeg. Sonder iets om te bewe, soos in die ruimte, is daar geen klank nie.\n\nKlank beweeg ongeveer 340 m per sekonde in lug, baie stadiger as lig. Daarom sien jy weerlig eers en hoor jy die donder later.',
        'Sound starts when something vibrates, like a drum skin or your vocal cords. The vibration pushes the air particles together and sends a wave through the air (or water or a solid). Without matter to vibrate, as in space, there is no sound.\n\nSound travels about 340 m per second in air, much slower than light. That is why you see lightning first and hear the thunder later.',
      ),
      pic: 'speaker-high-volume',
      fun: B('Walvisse se klanke kan honderde kilometers deur die see beweeg.', 'Whale sounds can travel hundreds of kilometres through the sea.'),
    },
    {
      title: B('Die dele van die oor', 'The parts of the ear'),
      text: B(
        'Die oor het drie dele. Die buite-oor bestaan uit die oorskulp en die gehoorgang. Die middeloor begin by die trommelvlies en het drie klein beentjies: die hamer, ambeeld en stiebeuel. Die binne-oor bevat die slakkehuis (koglea) vir gehoor en die halfsirkelvormige kanale vir balans.\n\nTik die kolle om elke deel te sien.',
        'The ear has three parts. The outer ear is made of the pinna and the ear canal. The middle ear begins at the eardrum and has three tiny bones: the hammer, anvil and stirrup. The inner ear holds the cochlea for hearing and the semicircular canals for balance.\n\nTap the dots to see each part.',
      ),
      diagram: {
        svg: EAR,
        parts: [
          { id: 'pinna', x: 34, y: 120, name: B('Oorskulp', 'Pinna'), info: B('Die buitenste deel wat klank soos ŉ tregter insamel.', 'The outer part that collects sound like a funnel.') },
          { id: 'canal', x: 108, y: 140, name: B('Gehoorgang', 'Ear canal'), info: B('Buis wat klank na die trommelvlies lei. Dit het was om stof uit te hou.', 'A tube that leads sound to the eardrum. It has wax to keep dust out.') },
          { id: 'drum', x: 152, y: 118, name: B('Trommelvlies', 'Eardrum'), info: B('Dun vlies wat bewe wanneer klank dit tref.', 'A thin skin that vibrates when sound hits it.') },
          { id: 'ossicles', x: 176, y: 126, name: B('Gehoorbeentjies', 'Ossicles'), info: B('Hamer, ambeeld en stiebeuel: die kleinste bene in die liggaam. Hulle versterk die bewing.', 'Hammer, anvil and stirrup: the smallest bones in the body. They strengthen the vibration.') },
          { id: 'canals', x: 236, y: 81, name: B('Halfsirkelvormige kanale', 'Semicircular canals'), info: B('Drie vloeistofgevulde lusse wat help met balans wanneer jy jou kop beweeg.', 'Three fluid-filled loops that help with balance when you move your head.') },
          { id: 'cochlea', x: 246, y: 172, name: B('Slakkehuis (koglea)', 'Cochlea'), info: B('Slakvormige buis vol vloeistof met haarselle wat bewings in senuboodskappe verander.', 'A snail-shaped tube full of fluid with hair cells that turn vibrations into nerve messages.') },
          { id: 'nerve', x: 340, y: 154, name: B('Gehoorsenuwee', 'Auditory nerve'), info: B('Dra die boodskappe na die brein, wat dit as klank verstaan.', 'Carries the messages to the brain, which understands them as sound.') },
          { id: 'eustachian', x: 180, y: 236, name: B('Eustachiusbuis', 'Eustachian tube'), info: B('Verbind die middeloor met die keel en laat die lugdruk gelyk word (jou ore "klik").', 'Joins the middle ear to the throat and evens out the air pressure (your ears "pop").') },
        ],
      },
    },
    {
      title: B('Die pad van klank', 'The path of sound'),
      text: B(
        'Klank gaan deur die oorskulp en gehoorgang en laat die trommelvlies bewe. Die drie gehoorbeentjies dra die bewing aan. Omdat die trommelvlies groot is en die venster na die slakkehuis klein, word die bewing gekonsentreer en sterker. In die slakkehuis beweeg die vloeistof en buig haarselle; hulle stuur senusein na die brein.\n\nHaarselle groei nie terug nie. Baie harde geraas, soos ŉ vuvuzela naby jou oor of harde musiek, kan hulle vir altyd beskadig. Beskerm jou ore!',
        'Sound enters the pinna and ear canal and makes the eardrum vibrate. The three ossicles pass the vibration on. Because the eardrum is large and the window to the cochlea small, the vibration is concentrated and made stronger. In the cochlea the fluid moves and bends hair cells; they send nerve signals to the brain.\n\nHair cells do not grow back. Very loud noise, such as a vuvuzela close to your ear or loud music, can damage them for ever. Protect your ears!',
      ),
      pic: 'ear-with-hearing-aid',
    },
    {
      title: B('Reuk en smaak', 'Smell and taste'),
      text: B(
        'Reuk: klein deeltjies van kos of blomme dryf in die lug en raak aan reukselle hoog in jou neus. Hulle stuur boodskappe na die brein. As jy lank in dieselfde reuk bly, soos in ŉ bakkery, raak jou brein daaraan gewoond en jy ruik dit minder.\n\nSmaak: smaakpapille op die tong ken vyf basiese smake: soet, suur, sout, bitter en umami (hartig). Wat ons "geur" noem, is smaak en reuk saam. Met ŉ toe neus is kos vaal. En die tongkaart waarin elke smaak net een plek het? Dit is ŉ mite: alle smake word oor die hele tong proe.',
        'Smell: tiny particles from food or flowers float in the air and touch smell cells high up in your nose. They send messages to the brain. If you stay in the same smell for long, as in a bakery, your brain gets used to it and you smell it less.\n\nTaste: taste buds on the tongue know five basic tastes: sweet, sour, salty, bitter and umami (savoury). What we call "flavour" is taste and smell together. With a blocked nose food is dull. And the tongue map where each taste has only one place? A myth: all tastes are detected over the whole tongue.',
      ),
      pic: 'tongue',
    },
    {
      title: B('Tas', 'Touch'),
      text: B(
        'Jou vel het reseptore, klein senuwee-eindpunte vir druk, pyn, warm, koud en bewing. Hulle stuur boodskappe na die brein. Die vingerpunte en lippe het baie reseptore baie naby aan mekaar, daarom kan jy met jou vingers die klein kolletjies van braille lees. Op jou rug is die reseptore ver uitmekaar.\n\nPyn is nie net onaangenaam nie: dit waarsku jou dat iets jou kan beseer, soos ŉ warm pot, en laat jou vinnig wegtrek.',
        'Your skin has receptors, tiny nerve endings for pressure, pain, hot, cold and vibration. They send messages to the brain. The fingertips and lips have many receptors very close together, which is why you can read the small dots of braille with your fingers. On your back the receptors are far apart.\n\nPain is not just unpleasant: it warns you that something can hurt you, like a hot pot, and makes you pull away quickly.',
      ),
      pic: 'raised-hand',
    },
  ],
  asks: [
    k(1, ['Watter deel van die oor vang klank soos ŉ tregter?', 'Which part of the ear collects sound like a funnel?'], ['Die oorskulp', 'The pinna'], [['Die trommelvlies', 'The eardrum'], ['Die slakkehuis', 'The cochlea'], ['Die gehoorsenuwee', 'The auditory nerve']], ['Die oorskulp is die buitenste deel.', 'The pinna is the outermost part.'], 'ear'),
    k(1, ['Wat bewe wanneer klank daarteen slaan?', 'What vibrates when sound hits it?'], ['Die trommelvlies', 'The eardrum'], [['Die slakkehuis', 'The cochlea'], ['Die gehoorsenuwee', 'The auditory nerve'], ['Die oorskulp', 'The pinna']], ['Die trommelvlies is ŉ dun vlies tussen buite- en middeloor.', 'The eardrum is a thin skin between the outer and middle ear.']),
    k(1, ['Waarmee proe ons?', 'What do we taste with?'], ['Smaakpapille', 'Taste buds'], [['Die lippe alleen', 'The lips alone'], ['Die tande', 'The teeth'], ['Die keel se wande', 'The walls of the throat']], ['Smaakpapille is klein sensors op die tong.', 'Taste buds are tiny sensors on the tongue.'], 'tongue'),
    k(1, ['Watter een is een van die vyf basiese smake?', 'Which one is one of the five basic tastes?'], ['Sout', 'Salty'], [['Kraak', 'Crunchy'], ['Romerig', 'Creamy'], ['Warm', 'Hot']], ['Die vyf is soet, suur, sout, bitter en umami.', 'The five are sweet, sour, salty, bitter and umami.']),
    k(2, ['Waardeur word klank veroorsaak?', 'What causes sound?'], ['Bewings', 'Vibrations'], [['Hitte van die son', 'Heat from the sun'], ['Helder kleure', 'Bright colours'], ['Magnetisme', 'Magnetism']], ['Iets moet bewe om klank te maak.', 'Something must vibrate to make sound.']),
    k(2, ['Wat doen die drie klein beentjies in die middeloor?', 'What do the three tiny bones in the middle ear do?'], ['Hulle versterk die bewing', 'They strengthen the vibration'], [['Hulle maak was wat die gehoorgang beskerm', 'They make wax that protects the canal'], ['Hulle hou jou in balans', 'They keep you balanced'], ['Hulle verander bewings in kleur', 'They turn vibrations into colour']], ['Hulle verbind die trommelvlies met die slakkehuis.', 'They link the eardrum with the cochlea.']),
    k(2, ['Wat doen die haarselle in die slakkehuis?', 'What do the hair cells in the cochlea do?'], ['Hulle verander bewings in senusein', 'They turn vibrations into nerve signals'], [['Hulle maak oorwas vir die gehoorgang', 'They make earwax for the canal'], ['Hulle hou die trommelvlies styf en plat', 'They hold the eardrum tight and flat'], ['Hulle suig lug deur die Eustachiusbuis', 'They suck air through the Eustachian tube']], ['Die brein ontvang die seine as klank.', 'The brain receives the signals as sound.']),
    k(2, ['Wat ruik jou neus eintlik?', 'What does your nose actually detect when you smell?'], ['Klein deeltjies in die lug', 'Tiny particles in the air'], [['Klankgolwe wat van die kos kom', 'Sound waves coming from the food'], ['Ligstrale wat van die kos kom', 'Light rays coming from the food'], ['Hitte wat die kos afgee', 'Heat given off by the food']], ['Reukselle reageer op deeltjies wat jy inasem.', 'Smell cells react to particles you breathe in.'], 'nose'),
    k(2, ['Watter deel van jou liggaam het die meeste tasreseptore naby mekaar?', 'Which part of your body has the most touch receptors close together?'], ['Die vingerpunte', 'The fingertips'], [['Die middel van die rug', 'The middle of the back'], ['Die punt van die elmboog', 'The point of the elbow'], ['Die dy', 'The thigh']], ['Daarom kan jy braille met jou vingers lees.', 'That is why you can read braille with your fingers.']),
    k(2, ['Jou ore "klik" in ŉ vliegtuig. Watter buis laat die lugdruk gelyk word?', 'Your ears "pop" in an aeroplane. Which tube evens out the air pressure?'], ['Die Eustachiusbuis', 'The Eustachian tube'], [['Die gehoorsenuwee', 'The auditory nerve'], ['Die gehoorgang', 'The ear canal'], ['Die halfsirkelvormige kanaal', 'A semicircular canal']], ['Dit verbind die middeloor met die keel.', 'It joins the middle ear to the throat.'], 'airplane'),
    k(3, ['Watter volgorde volg klank deur die oor?', 'Which order does sound follow through the ear?'], ['Oorskulp, gehoorgang, trommelvlies, gehoorbeentjies, slakkehuis', 'Pinna, ear canal, eardrum, ossicles, cochlea'], [['Trommelvlies, oorskulp, gehoorgang, slakkehuis, gehoorbeentjies', 'Eardrum, pinna, ear canal, cochlea, ossicles'], ['Gehoorgang, oorskulp, slakkehuis, trommelvlies, gehoorbeentjies', 'Ear canal, pinna, cochlea, eardrum, ossicles'], ['Slakkehuis, gehoorbeentjies, trommelvlies, gehoorgang, oorskulp', 'Cochlea, ossicles, eardrum, ear canal, pinna']], ['Dit gaan van buite na binne.', 'It goes from the outside inwards.']),
    k(3, ['Hoekom is kos vaal as jou neus toe is?', 'Why is food dull when your nose is blocked?'], ['Geur het reuk sowel as smaak nodig', 'Flavour needs smell as well as taste'], [['Die tong hou op werk as jy ŉ verkoue het', 'The tongue stops working when you have a cold'], ['Die smaakpapille word groter en raak oorlaai', 'The taste buds get bigger and become overloaded'], ['Kos verloor sy kleur wanneer die neus toe is', 'Food loses its colour when the nose is blocked']], ['Die tong proe net die vyf basiese smake.', 'The tongue tastes only the five basic tastes.']),
    k(3, ['Watter deel help jou om in balans te bly?', 'Which part helps you keep your balance?'], ['Die halfsirkelvormige kanale', 'The semicircular canals'], [['Die trommelvlies en gehoorbeentjies', 'The eardrum and ossicles'], ['Die oorskulp en gehoorgang', 'The pinna and ear canal'], ['Die gehoorgang en trommelvlies', 'The ear canal and eardrum']], ['Vloeistof in die lusse beweeg wanneer jy jou kop draai.', 'Fluid in the loops moves when you turn your head.']),
    k(3, ['Hoekom is harde geraas gevaarlik vir die ore?', 'Why is very loud noise dangerous for the ears?'], ['Dit kan haarselle vir altyd beskadig', 'It can damage the hair cells for good'], [['Dit maak die trommelvlies groter en sagter', 'It makes the eardrum bigger and softer'], ['Dit vul die gehoorgang met water', 'It fills the ear canal with water'], ['Dit verander jou ore se balans na een kant', 'It shifts your ears\' balance to one side']], ['Haarselle word nie vervang nie.', 'Hair cells are not replaced.']),
    k(3, ['Jy hou jou hand agter jou oor en hoor beter. Hoekom?', 'You cup your hand behind your ear and hear better. Why?'], ['Jou hand werk soos ŉ groter oorskulp', 'Your hand acts like a bigger pinna'], [['Die hand maak die klank harder in die lug', 'The hand makes the sound louder in the air'], ['Die hand versterk die gehoorbeentjies', 'The hand strengthens the ossicles'], ['Die hand verander die trommelvlies', 'The hand changes the eardrum']], ['ŉ Groter opvangoppervlak vang meer klank.', 'A larger collecting surface catches more sound.']),
    k(3, ['Hoekom is pyn nuttig?', 'Why is pain useful?'], ['Dit waarsku jou en laat jou wegtrek van gevaar', 'It warns you and makes you pull away from danger'], [['Dit maak die vel dikker sodat dit beter beskerm', 'It makes the skin thicker so that it protects better'], ['Dit help jou om kos beter te proe en te ruik', 'It helps you to taste and smell food better'], ['Dit hou die senuwees warm wanneer dit koud is', 'It keeps the nerves warm when it is cold']], ['Sonder pyn sou ons brandwonde nie opmerk nie.', 'Without pain we would not notice burns.']),
    k(4, ['Hoekom sien jy weerlig voor jy die donder hoor?', 'Why do you see lightning before you hear the thunder?'], ['Lig beweeg baie vinniger as klank', 'Light travels much faster than sound'], [['Weerlig gebeur eers, dan donder, ver van mekaar', 'Lightning happens first, then thunder, far apart'], ['Jou oë werk vinniger as jou ore', 'Your eyes work faster than your ears'], ['Klank moet deur die son gaan', 'Sound must pass through the sun']], ['Lig is amper onmiddellik; klank doen ongeveer 340 m per sekonde.', 'Light is almost instant; sound does about 340 m per second.'], 'cloud-with-lightning'),
    k(4, ['Waarom kan jy nie klank in die ruimte hoor nie?', 'Why can you not hear sound in space?'], ['Daar is geen lug of ander stof wat kan bewe nie', 'There is no air or other matter to vibrate'], [['Die ruimte is te koud vir klank om te beweeg', 'Space is too cold for sound to travel'], ['Ore werk nie in die donker van die ruimte nie', 'Ears do not work in the darkness of space'], ['Klank beweeg te vinnig in die ruimte om gehoor te word', 'Sound travels too fast in space to be heard']], ['Klank is ŉ bewing van stof.', 'Sound is a vibration of matter.']),
    k(4, ['Na ŉ uur in ŉ bakkery ruik jy die brood skaars. Hoekom?', 'After an hour in a bakery you hardly smell the bread. Why?'], ['Die brein raak gewoond aan die reuk', 'The brain gets used to the smell'], [['Die reukselle word deur die reuk opgebruik', 'The smell cells are used up by the smell'], ['Die brood verloor sy reuk terwyl dit bak', 'The bread loses its smell as it bakes'], ['Die tong neem oor van die neus', 'The tongue takes over from the nose']], ['Dit heet aanpassing.', 'This is called adaptation.']),
    k(4, ['ŉ Man se trommelvlies is deur ŉ infeksie beskadig. Hy hoor swakker. Hoekom?', 'A man\'s eardrum is damaged by an infection. He hears less well. Why?'], ['Bewings bereik die gehoorbeentjies nie goed nie', 'Vibrations do not reach the ossicles well'], [['Die oorskulp het te klein geword om klank in te vang', 'The pinna has become too small to collect sound'], ['Al die haarselle in die slakkehuis is skielik weg', 'All the hair cells in the cochlea have suddenly gone'], ['Sy balans is verlore omdat die kanale vol water is', 'His balance is lost because the canals are full of water']], ['Die trommelvlies begin die ketting van bewings.', 'The eardrum starts the chain of vibrations.']),
    k(4, ['Hoekom kan jy met jou vingerpunte braille lees, maar nie met jou rug nie?', 'Why can you read braille with your fingertips but not with your back?'], ['Vingerpunte het meer, nouer gepakte reseptore', 'Fingertips have more, closer-packed receptors'], [['Die rug het geen vel nie en dus geen reseptore nie', 'The back has no skin and therefore no receptors'], ['Vingers is warmer, en warm vel kan beter voel', 'Fingers are warmer, and warm skin can feel better'], ['Die rug het te veel haarselle wat die tas versteur', 'The back has too many hair cells that disturb touch']], ['Meer reseptore gee fyner besonderhede.', 'More receptors give finer detail.']),
    k(5, ['Jy sien weerlig en hoor die donder 9 sekondes later. Ongeveer hoe ver is die weerlig (klank doen 340 m/s)?', 'You see lightning and hear the thunder 9 seconds later. About how far away is the lightning (sound does 340 m/s)?'], ['Omtrent 3 km', 'About 3 km'], [['Omtrent 300 m', 'About 300 m'], ['Omtrent 30 km', 'About 30 km'], ['Omtrent 1 km', 'About 1 km']], ['9 × 340 = 3 060 m, dus omtrent 3 km.', '9 × 340 = 3 060 m, so about 3 km.']),
    k(5, ['Die trommelvlies is groot en die venster na die slakkehuis klein. Wat is die gevolg?', 'The eardrum is large and the window to the cochlea is small. What is the result?'], ['Die bewing word gekonsentreer en sterker', 'The vibration is concentrated and becomes stronger'], [['Die klank word sagter terwyl dit deur die beentjies gaan', 'The sound becomes softer as it passes through the bones'], ['Die haarselle het minder werk omdat die bewing swakker is', 'The hair cells have less work because the vibration is weaker'], ['Die klank gaan terug uit die oor deur die gehoorgang', 'The sound goes back out of the ear through the ear canal']], ['Dieselfde krag op ŉ kleiner oppervlak gee meer druk.', 'The same force on a smaller area gives more pressure.']),
    k(5, ['Jy hou jou neus toe en eet ŉ koffie-gesmaakte lekker. Wat verwag jy?', 'You hold your nose and eat a coffee-flavoured sweet. What do you expect?'], ['Jy proe net soet totdat jy jou neus oopmaak', 'You taste only sweet until you release your nose'], [['Jy proe die koffie sterker as gewoonlik, omdat die tong dan meer werk', 'You taste the coffee more strongly than usual, because the tongue then works harder'], ['Jy proe niks nie, ook nie die soet smaak nie, solank die neus toe is', 'You taste nothing at all, not even the sweet taste, while the nose is closed'], ['Die sweet verander dadelik in ŉ bitter smaak in jou mond', 'The sweet turns at once into a bitter taste in your mouth']], ['Die tong proe soet; die reuk gee die koffie-geur.', 'The tongue tastes sweet; smell gives the coffee flavour.'], 'candy'),
  ],
};

// ───────────────────────── Unit 7: the heart and blood circulation ─────────────────────────

const HEART = `
${tube('M142 40 V116', 20, '#9ec3ef')}
${tube('M152 232 V288', 16, '#9ec3ef')}
${tube('M238 130 V70 C238 34 290 34 296 70 V104', 22, '#f09a9a')}
${tube('M186 150 V96 L160 62 M186 96 L214 72', 16, '#9ec3ef')}
${tube('M276 118 H340 M276 140 H340', 14, '#f09a9a')}
<path d="M134 112 C128 150 128 205 150 236 C168 258 205 262 228 262 C262 250 286 205 280 160 C278 140 274 116 262 108 L212 104 L198 110 L166 106 Z" fill="#fbeaea" stroke="#333" stroke-width="3"/>
<path d="M134 112 C132 100 150 100 170 104 L200 110 L200 168 L138 168 C132 150 132 130 134 112Z" fill="#9ec3ef" stroke="#333" stroke-width="2.5"/>
<path d="M200 110 L212 104 L262 108 C272 120 278 140 280 156 L206 156 Z" fill="#f09a9a" stroke="#333" stroke-width="2.5"/>
<path d="M138 168 L200 168 L206 160 L214 258 C180 258 152 246 144 226 C132 206 136 188 138 168Z" fill="#7fa9dd" stroke="#333" stroke-width="2.5"/>
<path d="M206 160 L280 160 C286 205 262 250 228 262 L214 258Z" fill="#e57f7f" stroke="#333" stroke-width="2.5"/>
<path d="M200 110 L206 160 L214 258" fill="none" stroke="#333" stroke-width="5"/>
<g fill="#fff" stroke="#333" stroke-width="2"><path d="M168 160 q8 12 16 0z"/><path d="M228 150 q8 12 16 0z"/><path d="M200 112 q-4 10 6 12 q6 -2 4 -12"/></g>
<path d="M187 148 V108" stroke="#333" stroke-width="0"/>`;

const CIRC = `
<ellipse cx="146" cy="44" rx="40" ry="26" fill="#ffd6d6" stroke="#333" stroke-width="2.5"/><ellipse cx="254" cy="44" rx="40" ry="26" fill="#ffd6d6" stroke="#333" stroke-width="2.5"/>
<g stroke="#e8a0a0" stroke-width="1.5" fill="none"><path d="M120 34 q10 -6 20 0 q10 6 20 0 M118 48 q10 -6 20 0 q10 6 20 0 M236 34 q10 -6 20 0 q10 6 20 0 M234 48 q10 -6 20 0 q10 6 20 0"/></g>
<rect x="110" y="238" width="180" height="52" rx="22" fill="#ffe7c4" stroke="#333" stroke-width="2.5"/>
<g stroke="#c0392b" stroke-width="1.6" fill="none"><path d="M126 252 L146 276 L170 250 L192 278 L214 250 L236 278 L260 252 L276 270"/></g>
<g stroke="#2f6bb5" stroke-width="1.6" fill="none"><path d="M126 276 L146 252 L170 278 L192 250 L214 278 L236 250 L260 276 L276 254"/></g>
${tube('M178 70 V118', 12, '#9ec3ef')}${tube('M222 118 V70', 12, '#f09a9a')}
${tube('M236 150 H334 V262 H292', 12, '#f09a9a')}
${tube('M110 262 H58 V150 H164', 12, '#9ec3ef')}
<path d="M200 112 C170 108 160 130 160 150 C160 190 186 206 200 214 C214 206 240 190 240 150 C240 130 230 108 200 112Z" fill="#fbeaea" stroke="#333" stroke-width="3"/>
<path d="M200 112 C170 108 160 130 160 150 C160 190 186 206 200 214 Z" fill="#9ec3ef" stroke="#333" stroke-width="2.5"/>
<path d="M200 112 C230 108 240 130 240 150 C240 190 214 206 200 214 Z" fill="#f09a9a" stroke="#333" stroke-width="2.5"/>
<g fill="#333"><path d="M184 98 l-6 -12 h12z"/><path d="M222 90 l6 12 h-12z"/><path d="M334 200 l-6 -10 h12z"/><path d="M58 206 l-6 10 h12z"/></g>`;

const U7: Unit = {
  id: 'body-heart',
  title: B('Die hart en bloedsomloop', 'The heart and blood circulation'),
  blurb: B('ŉ Spier so groot soos jou vuis wat nooit rus nie: ongeveer 100 000 klop per dag!', 'A muscle the size of your fist that never rests: about 100 000 beats every day!'),
  pic: 'anatomical-heart',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Animal skeletons (ribs protect the heart and lungs)' }],
  pages: [
    {
      title: B('Die pomp wat nooit rus nie', 'The pump that never rests'),
      text: B(
        'Elke sel in jou liggaam het suurstof en kos nodig en moet afval kwytraak. Die bloed vervoer dit, en die hart pomp die bloed rond. Die hart is ŉ spier (hartspier) so groot soos jou vuis en lê in die middel van jou borskas, effens na links.\n\nIn rus klop ŉ kind se hart ongeveer 70 tot 100 keer per minuut. Elke keer pomp dit sowat 70 ml bloed. Dit is ongeveer 5 liter per minuut: so ŉ hele liggaam se bloed gaan omtrent een keer per minuut om.',
        'Every cell in your body needs oxygen and food and must get rid of waste. The blood carries these, and the heart pumps the blood around. The heart is a muscle (cardiac muscle) about the size of your fist, lying in the middle of your chest, slightly to the left.\n\nAt rest a child\'s heart beats about 70 to 100 times a minute. Each beat pumps about 70 ml of blood. That is about 5 litres a minute: a whole body\'s blood goes round about once a minute.',
      ),
      pic: 'anatomical-heart',
      fun: B('Die eerste hartoorplanting ter wêreld is op 3 Desember 1967 deur dr. Christiaan Barnard by Groote Schuur-hospitaal in Kaapstad gedoen.', 'The first heart transplant in the world was done on 3 December 1967 by Dr Christiaan Barnard at Groote Schuur Hospital in Cape Town.'),
    },
    {
      title: B('Vier kamers', 'Four chambers'),
      text: B(
        'Die hart het vier kamers. Bo is twee boesems (atria) wat bloed ontvang; onder is twee ventrikels wat bloed uitpomp. ŉ Spierwand, die skeidingswand (septum), hou die regterkant en linkerkant geskei sodat suurstofryk en suurstofarm bloed nooit meng nie.\n\nKyk na die prentjie soos na iemand wat voor jou staan: die persoon se linkerkant is aan jou regterkant. Blou wys suurstofarm bloed en rooi suurstofryke bloed.',
        'The heart has four chambers. At the top are two atria that receive blood; below are two ventricles that pump blood out. A wall of muscle, the septum, keeps the right and left sides apart so that oxygen-rich and oxygen-poor blood never mix.\n\nLook at the picture as if at a person standing in front of you: the person\'s left side is on your right. Blue shows oxygen-poor blood and red shows oxygen-rich blood.',
      ),
      diagram: {
        svg: HEART,
        parts: [
          { id: 'ra', x: 165, y: 134, name: B('Regterboesem', 'Right atrium'), info: B('Ontvang suurstofarm bloed van die liggaam deur die holaar.', 'Receives oxygen-poor blood from the body through the vena cava.') },
          { id: 'la', x: 245, y: 130, name: B('Linkerboesem', 'Left atrium'), info: B('Ontvang suurstofryke bloed van die longe.', 'Receives oxygen-rich blood from the lungs.') },
          { id: 'rv', x: 172, y: 214, name: B('Regterventrikel', 'Right ventricle'), info: B('Pomp suurstofarm bloed na die longe. Sy wand is middelmatig dik.', 'Pumps oxygen-poor blood to the lungs. Its wall is of medium thickness.') },
          { id: 'lv', x: 246, y: 214, name: B('Linkerventrikel', 'Left ventricle'), info: B('Pomp suurstofryke bloed deur die hele liggaam. Dit het die dikste spierwand.', 'Pumps oxygen-rich blood round the whole body. It has the thickest muscle wall.') },
          { id: 'septum', x: 206, y: 200, name: B('Skeidingswand (septum)', 'Septum'), info: B('Spierwand tussen links en regs. Dit keer dat die bloed meng.', 'The muscle wall between left and right. It stops the bloods from mixing.') },
          { id: 'valve', x: 176, y: 166, name: B('Klep', 'Valve'), info: B('Kleppe laat bloed net een kant toe vloei. Hulle toemaak is die "lub-dub"-klank.', 'Valves let blood flow only one way. Their closing makes the "lub-dub" sound.') },
          { id: 'aorta', x: 267, y: 40, name: B('Aorta', 'Aorta'), info: B('Die grootste slagaar. Dit dra suurstofryke bloed van die linkerventrikel na die liggaam.', 'The biggest artery. It carries oxygen-rich blood from the left ventricle to the body.') },
          { id: 'vc', x: 142, y: 70, name: B('Holaar (vena cava)', 'Vena cava'), info: B('Groot aar wat suurstofarm bloed van die liggaam na die regterboesem bring.', 'Large vein that brings oxygen-poor blood from the body to the right atrium.') },
        ],
      },
    },
    {
      title: B('Twee kringe', 'Two loops'),
      text: B(
        'Bloed gaan in ŉ agt-vormige roete: eers die longkring, dan die liggaamskring. Die regterkant pomp bloed na die longe, waar dit suurstof opneem. Die bloed keer terug na die linkerboesem, die linkerventrikel pomp dit deur die aorta na die res van die liggaam, en die are bring dit terug na die regterboesem.\n\nHoekom twee pompe? Die dun longhaarvate kan net sagte druk hanteer, maar die liggaam het ŉ sterk druk nodig. Kleppe tussen die kamers keer dat bloed terugvloei.',
        'Blood travels in a figure-of-eight route: first the lung loop, then the body loop. The right side pumps blood to the lungs, where it picks up oxygen. The blood returns to the left atrium, the left ventricle pumps it through the aorta to the rest of the body, and the veins bring it back to the right atrium.\n\nWhy two pumps? The thin lung capillaries can only handle gentle pressure, but the body needs a strong pressure. Valves between the chambers stop blood from flowing back.',
      ),
      diagram: {
        svg: CIRC,
        parts: [
          { id: 'heart', x: 200, y: 160, name: B('Hart', 'Heart'), info: B('Die dubbele pomp: regs stuur bloed na die longe, links na die liggaam.', 'The double pump: the right side sends blood to the lungs, the left side to the body.') },
          { id: 'lungs', x: 146, y: 44, name: B('Longe', 'Lungs'), info: B('Hier neem die bloed suurstof op en gee koolstofdioksied af.', 'Here the blood picks up oxygen and gives off carbon dioxide.') },
          { id: 'pa', x: 178, y: 96, name: B('Longslagaar', 'Pulmonary artery'), info: B('Bring suurstofarm bloed van die regterventrikel na die longe. Dit is die enigste slagaar met suurstofarm bloed.', 'Brings oxygen-poor blood from the right ventricle to the lungs. It is the only artery with oxygen-poor blood.') },
          { id: 'pv', x: 222, y: 96, name: B('Longaar', 'Pulmonary vein'), info: B('Bring suurstofryke bloed van die longe terug na die linkerboesem.', 'Brings oxygen-rich blood from the lungs back to the left atrium.') },
          { id: 'aorta', x: 334, y: 200, name: B('Aorta', 'Aorta'), info: B('Dra suurstofryke bloed onder hoë druk na die liggaam.', 'Carries oxygen-rich blood under high pressure to the body.') },
          { id: 'vc', x: 58, y: 200, name: B('Holaar', 'Vena cava'), info: B('Bring suurstofarm bloed terug van die liggaam.', 'Brings oxygen-poor blood back from the body.') },
          { id: 'body', x: 200, y: 264, name: B('Liggaamsorgane', 'Body organs'), info: B('Haarvate lewer suurstof af en neem afval op.', 'Capillaries deliver oxygen and take up waste.') },
        ],
      },
    },
    {
      title: B('Slagare, are en haarvate', 'Arteries, veins and capillaries'),
      text: B(
        'Slagare (arteries) dra bloed weg van die hart. Hulle het dik, rekbare wande om die hoë druk te hanteer. Are (veins) bring bloed terug na die hart. Hulle het dunner wande en kleppe wat terugvloei keer, veral in die bene.\n\nHaarvate (capillaries) is die kleinste vate, met wande net een sel dik. Dié dun wande laat suurstof en voedingstowwe vinnig uit die bloed in die selle gaan en afval die ander kant toe. Aarbloed lyk blou deur die vel, maar dit is eintlik donkerrooi.',
        'Arteries carry blood away from the heart. They have thick, stretchy walls to cope with the high pressure. Veins bring blood back to the heart. They have thinner walls and valves that stop backflow, especially in the legs.\n\nCapillaries are the smallest vessels, with walls only one cell thick. These thin walls let oxygen and nutrients pass quickly from the blood into the cells and waste the other way. Blood in veins looks blue through the skin, but it is really dark red.',
      ),
      pic: 'drop-of-blood',
      fun: B('Als jou bloedvate agter mekaar gelê word, sou hulle sowat 100 000 km lank wees – meer as twee keer om die Aarde.', 'Laid end to end, your blood vessels would be roughly 100 000 km long – more than twice round the Earth.'),
    },
    {
      title: B('Polsslag en ŉ gesonde hart', 'Pulse and a healthy heart'),
      text: B(
        'Elke keer as die linkerventrikel saamtrek, stoot dit ŉ golf deur die slagare. Dit voel jy as jou polsslag, by die pols of nek. Tel die klopte in 15 sekondes en vermenigvuldig met 4 om die klopte per minuut te kry.\n\nOefening laat die hart vinniger klop omdat die spiere meer suurstof nodig het. ŉ Fiks mens se hart is sterker en stoot met elke klop meer bloed, so die rustende polsslag is laer. Bly gesond met beweging, gebalanseerde kos, min sout en vet, en moenie rook nie.',
        'Each time the left ventricle contracts it sends a wave through the arteries. You feel this as your pulse, at the wrist or neck. Count the beats in 15 seconds and multiply by 4 to get the beats per minute.\n\nExercise makes the heart beat faster because the muscles need more oxygen. A fit person\'s heart is stronger and pushes out more blood with each beat, so the resting pulse is lower. Stay healthy with exercise, balanced food, little salt and fat, and do not smoke.',
      ),
      pic: 'person-running',
    },
  ],
  asks: [
    k(1, ['Wat doen die hart?', 'What does the heart do?'], ['Dit pomp bloed deur die liggaam', 'It pumps blood through the body'], [['Dit maak bloedselle vir die liggaam', 'It makes blood cells for the body'], ['Dit suiwer die lug wat jy inasem', 'It cleans the air you breathe in'], ['Dit verteer die kos wat jy eet', 'It digests the food you eat']], ['Die hart is ŉ spier wat as pomp werk.', 'The heart is a muscle that works as a pump.']),
    k(1, ['Hoeveel kamers het die hart?', 'How many chambers does the heart have?'], ['Vier', 'Four'], [['Twee', 'Two'], ['Drie', 'Three'], ['Ses', 'Six']], ['Twee boesems en twee ventrikels.', 'Two atria and two ventricles.']),
    k(1, ['Watter bloedvate dra bloed weg van die hart?', 'Which blood vessels carry blood away from the heart?'], ['Slagare', 'Arteries'], [['Are', 'Veins'], ['Haarvate', 'Capillaries'], ['Kleppe', 'Valves']], ['Slagare = weg; are = terug.', 'Arteries = away; veins = back.']),
    k(1, ['Watter bloedvate is die kleinste?', 'Which blood vessels are the smallest?'], ['Haarvate', 'Capillaries'], [['Die slagare', 'The arteries'], ['Die are', 'The veins'], ['Die aorta', 'The aorta']], ['Haarvate is soms net een sel dik.', 'Capillaries are only one cell thick.']),
    k(2, ['Wat doen die kleppe in die hart en are?', 'What do the valves in the heart and veins do?'], ['Hulle hou bloed in een rigting', 'They keep blood flowing one way'], [['Hulle maak nuwe bloedselle', 'They make new blood cells'], ['Hulle bêre suurstof vir later gebruik', 'They store oxygen for later use'], ['Hulle pomp bloed deur die are', 'They pump blood along the vessels']], ['Dit keer dat bloed terugvloei.', 'This stops blood from flowing back.']),
    k(2, ['Watter kant van die hart pomp bloed na die longe?', 'Which side of the heart pumps blood to the lungs?'], ['Die regterkant', 'The right side'], [['Die linkerkant', 'The left side'], ['Albei kante, gelyk', 'Both sides equally'], ['Net die boesems', 'Only the atria']], ['Die linkerkant pomp na die res van die liggaam.', 'The left side pumps to the rest of the body.']),
    k(2, ['Watter kamer het die dikste spierwand?', 'Which chamber has the thickest muscle wall?'], ['Die linkerventrikel', 'The left ventricle'], [['Die regterboesem', 'The right atrium'], ['Die linkerboesem', 'The left atrium'], ['Die regterventrikel', 'The right ventricle']], ['Dit moet bloed deur die hele liggaam druk.', 'It must push blood round the whole body.']),
    k(2, ['Watter vat dra suurstofryke bloed van die hart na die liggaam?', 'Which vessel carries oxygen-rich blood from the heart to the body?'], ['Die aorta', 'The aorta'], [['Die holaar', 'The vena cava'], ['Die longslagaar', 'The pulmonary artery'], ['Haarvate in die longe', 'Capillaries in the lungs']], ['Die aorta is die grootste slagaar.', 'The aorta is the largest artery.']),
    k(2, ['Wat gebeur in die haarvate?', 'What happens in the capillaries?'], ['Suurstof en afval word uitgeruil', 'Oxygen and waste are exchanged'], [['Bloed word na die longe gepomp', 'Blood is pumped to the lungs'], ['Die polsslag word gevoel en getel', 'The pulse is felt and counted'], ['Bloed meng met lug van buite', 'Blood mixes with air from outside']], ['Die dun wande laat stowwe deur.', 'The thin walls let substances through.']),
    k(2, ['Wat veroorsaak die "lub-dub"-klank van die hart?', 'What causes the "lub-dub" sound of the heart?'], ['Kleppe wat toeklap', 'Valves closing'], [['Bene wat teen mekaar skuur', 'Bones rubbing together'], ['Longe wat vol raak', 'Lungs filling up'], ['Bloed wat teen die ribbes slaan', 'Blood hitting the ribs']], ['Die klank is die kleppe wat toemaak.', 'The sound is the valves shutting.']),
    k(3, ['Hoekom het are kleppe?', 'Why do veins have valves?'], ['Om te keer dat bloed terugvloei', 'To stop blood flowing back'], [['Om die bloed vinniger te laat vloei', 'To make the blood flow faster'], ['Om meer suurstof by die bloed te voeg', 'To add more oxygen to the blood'], ['Om die polsslag makliker te laat voel', 'To make the pulse easier to feel']], ['Bloed moet in are teen swaartekrag opwaarts.', 'Blood in veins must travel upwards against gravity.']),
    k(3, ['Hoekom het slagare dikker wande as are?', 'Why do arteries have thicker walls than veins?'], ['Hulle dra bloed onder hoë druk', 'They carry high-pressure blood'], [['Hulle dra bloed terug na die hart', 'They carry blood back to the heart'], ['Hulle het kleppe nodig teen terugvloei', 'They need valves to stop backflow'], ['Hulle word net gebruik as ons hardloop', 'They are used only when we run']], ['Die hart stoot bloed met krag in die slagare.', 'The heart pushes blood into arteries with force.']),
    k(3, ['Bloed kom van die liggaam terug in die regterboesem. Wat is die volgende stap?', 'Blood returns from the body into the right atrium. What is the next step?'], ['Regterventrikel, dan na die longe', 'Right ventricle, then to the lungs'], [['Linkerventrikel, dan na die liggaam', 'Left ventricle, then to the body'], ['Linkerboesem, dan na die liggaam', 'Left atrium, then to the body'], ['Reguit na die aorta en die liggaam', 'Straight into the aorta, then the body']], ['Bloed gaan eers na die longe voordat dit die linkerkant bereik.', 'Blood goes to the lungs first before it reaches the left side.']),
    k(3, ['Hoekom is die wande van haarvate net een sel dik?', 'Why are capillary walls only one cell thick?'], ['Sodat suurstof en kos maklik deurgaan', 'So that oxygen and food pass easily'], [['Sodat die bloed baie vinniger vloei', 'So that the blood flows much faster'], ['Sodat hulle klein kleppe binne kan hê', 'So that they can have small valves inside'], ['Sodat die hart minder gewig moet dra', 'So that the heart has less to carry']], ['Dun wande beteken kort afstand.', 'Thin walls mean a short distance.']),
    k(3, ['Hoekom bevat die longare suurstofryke bloed?', 'Why do the pulmonary veins contain oxygen-rich blood?'], ['Hulle bring bloed terug van die longe', 'They bring blood back from the lungs'], [['Hulle bring bloed van die res van die liggaam', 'They bring blood from the rest of the body'], ['Hulle is slagare wat bloed wegdra', 'They are arteries that carry blood away'], ['Hulle kry suurstof uit die hartspier', 'They get oxygen from the heart muscle']], ['Naam wys nie die kleur nie, maar die rigting: na die hart.', 'The name shows the direction, to the heart, not the colour.']),
    k(3, ['In 15 sekondes tel jy 20 klopte. Wat is die polsslag per minuut?', 'In 15 seconds you count 20 beats. What is the pulse per minute?'], ['80', '80'], [['35', '35'], ['60', '60'], ['120', '120']], ['20 × 4 = 80.', '20 × 4 = 80.']),
    k(4, ['Na hardloop styg jou polsslag van 70 tot 140. Wat beteken dit?', 'After running, your pulse rises from 70 to 140. What does this mean?'], ['Die hart pomp vinniger om die spiere te voed', 'The heart pumps faster to feed the muscles'], [['Die hart raak siek van die inspanning van hardloop', 'The heart is getting ill from the effort of running'], ['Die longe se suurstof het heeltemal opgeraak', 'The lungs have run out of all their oxygen'], ['Die kleppe is oop vasgesteek en bloed lek terug', 'The valves are stuck open and the blood leaks']], ['Meer werk = meer energie = meer suurstof.', 'More work = more energy = more oxygen.']),
    k(4, ['ŉ Atleet het ŉ rustende polsslag van 50, haar vriend 75. Wat is die waarskynlikste rede?', 'An athlete has a resting pulse of 50, her friend 75. What is the most likely reason?'], ['Haar hart pomp meer bloed per klop', 'Her heart pumps more blood per beat'], [['Haar hart is kleiner en moet harder werk', 'Her heart is smaller and works harder'], ['Sy het minder bloed in haar liggaam', 'She has less blood in her body'], ['Haar kleppe is wyer as dié van haar vriendin', 'Her valves are wider than her friend\'s']], ['Meer bloed per klop beteken minder klop is nodig.', 'More blood per beat means fewer beats are needed.']),
    k(4, ['Die klep tussen die linkerventrikel en aorta lek. Wat gebeur?', 'The valve between the left ventricle and the aorta leaks. What happens?'], ['Bloed lek terug in die hart', 'Blood leaks back into the heart'], [['Bloed meng met lug uit die longe', 'Blood mixes with air from the lungs'], ['Die bloed word blou in die aorta', 'The blood turns blue in the aorta'], ['Die polsslag hou na ŉ paar klop op', 'The pulse stops after a few beats']], ['Die klep keer normaalweg terugvloei.', 'The valve normally stops backflow.']),
    k(4, ['Vat A het dik wande en voel kloppend. B het dun wande en kleppe. C het wande een sel dik. Wat is A, B, C?', 'Vessel A has thick walls and throbs. B has thin walls and valves. C has walls one cell thick. What are A, B, C?'], ['Slagaar, aar, haarvat', 'Artery, vein, capillary'], [['Aar, slagaar, haarvat', 'Vein, artery, capillary'], ['Haarvat, aar, slagaar', 'Capillary, vein, artery'], ['Slagaar, haarvat, aar', 'Artery, capillary, vein']], ['Elke vat se bou pas sy werk.', 'Each vessel\'s build suits its job.']),
    k(4, ['Die hart klop 70 keer per minuut en pomp 70 ml per klop. Ongeveer hoeveel liter per minuut?', 'The heart beats 70 times a minute and pumps 70 ml per beat. About how many litres a minute?'], ['Omtrent 5 liter', 'About 5 litres'], [['Omtrent 0,5 liter', 'About 0.5 litres'], ['Omtrent 50 liter', 'About 50 litres'], ['Omtrent 500 liter', 'About 500 litres']], ['70 × 70 = 4 900 ml ≈ 5 liter.', '70 × 70 = 4 900 ml ≈ 5 litres.']),
    k(5, ['ŉ Baba word gebore met ŉ gaatjie in die skeidingswand tussen die ventrikels. Watter probleem veroorsaak dit?', 'A baby is born with a hole in the septum between the ventricles. What problem does this cause?'], ['Suurstofryk en -arm bloed meng', 'Oxygen-rich and -poor blood mix'], [['Die longe kry glad geen bloed nie', 'The lungs receive no blood at all'], ['Die hart hou onmiddellik op klop', 'The heart stops beating at once'], ['Die bloed word te dik om te vloei', 'The blood becomes too thick to flow']], ['Die skeidingswand hou die twee bloedsoorte geskei.', 'The septum keeps the two bloods apart.']),
    k(5, ['Hoekom het mense twee afsonderlike pompe (links en regs) in een hart?', 'Why do humans have two separate pumps (left and right) in one heart?'], ['Longe en liggaam het verskillende druk nodig', 'Lungs and body need different pressures'], [['Een pomp sou te klein wees vir die liggaam', 'One pump would be too small for the body'], ['Die regterkant maak bloed, die linkerkant bêre dit', 'The right side makes blood, the left stores it'], ['Dit is net ŉ toeval van hoe dit gegroei het', 'It is only a coincidence of how it grew']], ['Die dun longhaarvate sou breek onder hoë druk.', 'The thin lung capillaries would burst under high pressure.']),
    k(5, ['Teen 70 klopte per minuut: ongeveer hoeveel klopte per dag?', 'At 70 beats a minute: about how many beats in a day?'], ['Omtrent 100 000', 'About 100 000'], [['Omtrent 4 000', 'About 4 000'], ['Omtrent 10 000', 'About 10 000'], ['Omtrent 1 000 000', 'About 1 000 000']], ['70 × 60 × 24 = 100 800.', '70 × 60 × 24 = 100 800.']),
  ],
};

// ───────────────────────── Unit 8: blood ─────────────────────────

const rbc = (x: number, y: number, r = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${30 * r}" ry="${27 * r}" fill="#e24b4b" stroke="#333" stroke-width="2.2"/><ellipse cx="${x}" cy="${y}" rx="${13 * r}" ry="${11 * r}" fill="#ef8a8a"/>`;
const BLOOD = `
<rect x="0" y="0" width="400" height="300" fill="#fff3c4"/>
${[[55, 62], [130, 98], [58, 175], [150, 238], [218, 52], [335, 66], [342, 238], [262, 262]].map(([x, y]) => rbc(x, y)).join('')}
<circle cx="268" cy="165" r="50" fill="#e4e4f6" stroke="#333" stroke-width="2.5"/>
<path d="M240 150 C232 134 262 128 268 142 C276 134 296 142 290 158 C302 168 290 190 274 184 C266 196 242 190 246 174 C232 170 232 158 240 150Z" fill="#8e6fd1" stroke="#333" stroke-width="2"/>
<g fill="#c9c9ec"><circle cx="232" cy="195" r="3"/><circle cx="300" cy="135" r="3"/><circle cx="305" cy="200" r="3"/><circle cx="228" cy="128" r="3"/></g>
<g fill="#f3a8d0" stroke="#333" stroke-width="1.8"><ellipse cx="190" cy="186" rx="10" ry="6" transform="rotate(30 190 186)"/><ellipse cx="350" cy="150" rx="10" ry="6" transform="rotate(-25 350 150)"/><ellipse cx="100" cy="122" rx="9" ry="6" transform="rotate(60 100 122)"/><ellipse cx="195" cy="120" rx="9" ry="6" transform="rotate(-20 195 120)"/><ellipse cx="205" cy="268" rx="9" ry="6"/></g>`;

const U8: Unit = {
  id: 'body-blood',
  title: B('Bloed', 'Blood'),
  blurb: B('Vervoer, verdediging en herstel in een vloeistof – en waarom jou bloedgroep saak maak.', 'Transport, defence and repair in one liquid – and why your blood group matters.'),
  pic: 'drop-of-blood',
  ages: ['9-11'],
  pages: [
    {
      title: B('Wat is bloed?', 'What is blood?'),
      text: B(
        'Bloed is ŉ weefsel wat uit vloeistof en selle bestaan. ŉ Volwassene het ongeveer 5 liter. Ongeveer 55% is plasma, ŉ strooigeel vloeistof, en 45% is selle: rooibloedselle, witbloedselle en bloedplaatjies.\n\nBloed doen drie take: dit vervoer (suurstof, kos, afval, hormone en hitte), verdedig (teen kieme) en herstel (dit stol by ŉ wond). Selle word in die beenmurg gemaak.',
        'Blood is a tissue made of liquid and cells. An adult has about 5 litres. About 55% is plasma, a straw-coloured liquid, and 45% is cells: red blood cells, white blood cells and platelets.\n\nBlood does three jobs: it transports (oxygen, food, waste, hormones and heat), defends (against germs) and repairs (it clots at a wound). The cells are made in the bone marrow.',
      ),
      pic: 'drop-of-blood',
    },
    {
      title: B('Die selle in bloed', 'The cells in blood'),
      text: B(
        'Rooibloedselle is skyfies met ŉ dun middel. Hulle bevat haemoglobien, ŉ rooi stof met yster wat suurstof vasgryp in die longe en by die selle afgee. Hulle het geen selkern nie, so daar is meer plek vir haemoglobien. In een druppeltjie van 1 mm³ is daar ongeveer 5 miljoen! Yster uit kos (vleis, boontjies, spinasie) is nodig om haemoglobien te maak.\n\nWitbloedselle is groter en minder. Bloedplaatjies is klein stukkies selle wat help stol.',
        'Red blood cells are discs with a thin middle. They contain haemoglobin, a red substance with iron that grabs oxygen in the lungs and releases it at the cells. They have no nucleus, so there is more room for haemoglobin. In one tiny drop of 1 mm³ there are about 5 million! Iron from food (meat, beans, spinach) is needed to make haemoglobin.\n\nWhite blood cells are bigger and fewer. Platelets are small pieces of cells that help blood clot.',
      ),
      diagram: {
        svg: BLOOD,
        parts: [
          { id: 'rbc', x: 55, y: 62, name: B('Rooibloedsel', 'Red blood cell'), info: B('Skyfie vol haemoglobien wat suurstof dra. Dit lewe omtrent 120 dae.', 'A disc full of haemoglobin that carries oxygen. It lives about 120 days.') },
          { id: 'wbc', x: 222, y: 130, name: B('Witbloedsel', 'White blood cell'), info: B('Groter sel wat kieme verslind of antiliggaampies maak.', 'A larger cell that swallows germs or makes antibodies.') },
          { id: 'nucleus', x: 268, y: 168, name: B('Selkern', 'Nucleus'), info: B('Witbloedselle het wel ŉ selkern; rooibloedselle nie.', 'White blood cells do have a nucleus; red blood cells do not.') },
          { id: 'platelet', x: 190, y: 186, name: B('Bloedplaatjie', 'Platelet'), info: B('Klein selstukkie wat aan ŉ wond vassit en bloed laat stol.', 'A small cell fragment that sticks at a wound and makes blood clot.') },
          { id: 'plasma', x: 318, y: 112, name: B('Plasma', 'Plasma'), info: B('Strooigeel vloeistof, ongeveer 90% water, wat kos, afval en hormone dra.', 'Straw-coloured liquid, about 90% water, that carries food, waste and hormones.') },
        ],
      },
    },
    {
      title: B('Verdediging teen kieme', 'Defence against germs'),
      text: B(
        'Vir elke ongeveer 700 rooibloedselle is daar net een witbloedsel. Hulle is jou liggaam se leër. Sommige verslind kieme (bakterieë en virusse). Ander maak antiliggaampies, proteïene wat aan een spesifieke kiem vasklou en dit merk of onskadelik maak.\n\nOnthou die kiem: jou liggaam kan dit vinnig weer herken. Dit is hoe inentings werk: hulle oefen jou witbloedselle met ŉ onskadelike kiem of deel daarvan.',
        'For every 700 or so red blood cells there is only one white blood cell. They are your body\'s army. Some swallow germs (bacteria and viruses). Others make antibodies, proteins that stick to one specific germ and mark it or make it harmless.\n\nYour body remembers the germ and can recognise it quickly next time. That is how vaccinations work: they train your white blood cells with a harmless germ or a piece of one.',
      ),
      pic: 'syringe',
    },
    {
      title: B('Stolling en plasma', 'Clotting and plasma'),
      text: B(
        'Wanneer jy jou sny, plak bloedplaatjies aan die wond en stuur seine uit. Dan vorm drade van ŉ proteïen ŉ net waarin selle vasgevang word. Dit is ŉ klont, wat droog word en ŉ korsie (kors) maak. Mense met hemofilie het nie al die stollingsproteïene nie en bloei lank.\n\nPlasma is ongeveer 90% water. Dit dra opgeloste kos (soos glukose), koolstofdioksied, afval soos ureum, hormone en hitte. Suurstof word meestal deur die rooibloedselle gedra.',
        'When you cut yourself, platelets stick to the wound and send out signals. Then threads of a protein form a net that traps cells. This is a clot, which dries into a scab. People with haemophilia lack some of the clotting proteins and bleed for a long time.\n\nPlasma is about 90% water. It carries dissolved food (such as glucose), carbon dioxide, wastes such as urea, hormones and heat. Oxygen is mostly carried by the red blood cells.',
      ),
      pic: 'adhesive-bandage',
    },
    {
      title: B('Bloedgroepe', 'Blood groups'),
      text: B(
        'Op die rooibloedselle sit antigene, merkers. Die ABO-stelsel het vier groepe: A (merker A), B (merker B), AB (albei) en O (geen). Jou plasma het antiliggaampies teen die merkers wat jy nie het nie: groep A het anti-B, groep B het anti-A, O het albei, AB geen.\n\nAs jy verkeerde bloed ontvang, val jou antiliggaampies die vreemde selle aan en dit klont. Daarom word bloed by oortapping vooraf getoets. Die Rhesus (Rh)-merker is positief of negatief. O-negatief kan aan almal gegee word; AB-positief kan van almal ontvang. Een skenking help tot drie mense.',
        'On the red blood cells sit antigens, markers. The ABO system has four groups: A (marker A), B (marker B), AB (both) and O (none). Your plasma has antibodies against the markers you do not have: group A has anti-B, group B has anti-A, O has both, AB none.\n\nIf you receive the wrong blood, your antibodies attack the foreign cells and they clump. That is why blood is tested before a transfusion. The Rhesus (Rh) marker is positive or negative. O-negative can be given to anyone; AB-positive can receive from anyone. One donation can help up to three people.',
      ),
      pic: 'o-button-blood-type',
      fun: B('In Suid-Afrika skenk gewone mense bloed by die Suid-Afrikaanse Bloeddienste; jy moet ten minste 16 jaar oud wees en meer as 50 kg weeg.', 'In South Africa ordinary people donate blood to the South African National Blood Service; you must be at least 16 years old and weigh more than 50 kg.'),
    },
  ],
  asks: [
    k(1, ['Watter selle dra suurstof?', 'Which cells carry oxygen?'], ['Rooibloedselle', 'Red blood cells'], [['Witbloedselle', 'White blood cells'], ['Bloedplaatjies', 'Platelets'], ['Spierselle', 'Muscle cells']], ['Hulle bevat haemoglobien.', 'They contain haemoglobin.']),
    k(1, ['Watter selle veg teen kieme?', 'Which cells fight germs?'], ['Witbloedselle', 'White blood cells'], [['Die rooibloedselle', 'The red blood cells'], ['Die bloedplaatjies', 'The platelets'], ['Die senuwee-selle', 'The nerve cells']], ['Hulle is die liggaam se verdediging.', 'They are the body\'s defence.']),
    k(1, ['Wat help bloed stol?', 'What helps blood clot?'], ['Bloedplaatjies', 'Platelets'], [['Plasma alleen', 'Plasma alone'], ['Rooibloedselle', 'Red blood cells'], ['Haemoglobien', 'Haemoglobin']], ['Hulle plak aan die wond.', 'They stick to the wound.'], 'adhesive-bandage'),
    k(1, ['Hoe heet die vloeibare deel van bloed?', 'What is the liquid part of blood called?'], ['Plasma', 'Plasma'], [['Haemoglobien', 'Haemoglobin'], ['Beenmurg', 'Bone marrow'], ['Bloedplaatjies', 'Platelets']], ['Plasma is strooigeel.', 'Plasma is straw-coloured.']),
    k(2, ['Watter stof in rooibloedselle gryp suurstof vas?', 'Which substance in red blood cells grabs oxygen?'], ['Haemoglobien', 'Haemoglobin'], [['Melanien in die vel', 'Melanin in the skin'], ['Keratien in die naels', 'Keratin in the nails'], ['Plasma, die vloeistof', 'Plasma, the liquid']], ['Haemoglobien bevat yster en is rooi.', 'Haemoglobin contains iron and is red.']),
    k(2, ['Waar word bloedselle gemaak?', 'Where are blood cells made?'], ['In die beenmurg', 'In the bone marrow'], [['In die hartwand', 'In the heart wall'], ['In die longweefsel', 'In the lung tissue'], ['In die nierweefsel', 'In the kidney tissue']], ['Rooi murg in bene maak bloedselle.', 'Red marrow in bones makes blood cells.']),
    k(2, ['ŉ Rooibloedsel het geen selkern. Wat is die voordeel?', 'A red blood cell has no nucleus. What is the advantage?'], ['Meer plek vir haemoglobien', 'More room for haemoglobin'], [['Dit kan self antiliggaampies maak', 'It can make antibodies itself'], ['Dit kan homself vinniger verdeel', 'It can divide itself faster'], ['Dit kan kieme verslind', 'It can swallow germs']], ['Hoe meer haemoglobien, hoe meer suurstof.', 'The more haemoglobin, the more oxygen.']),
    k(2, ['Plasma bestaan meestal uit ...', 'Plasma is mostly made of ...'], ['water', 'water'], [['sout', 'salt'], ['suiker', 'sugar'], ['suurstof', 'oxygen']], ['Ongeveer 90% is water.', 'About 90% is water.']),
    k(2, ['Watter bloedgroep het geen A- of B-merkers nie?', 'Which blood group has neither A nor B markers?'], ['O', 'O'], [['A', 'A'], ['B', 'B'], ['AB', 'AB']], ['O het geen ABO-merkers nie.', 'O has no ABO markers.'], 'o-button-blood-type'),
    k(2, ['Hoekom moet bloedgroepe by ŉ oortapping gepas word?', 'Why must blood groups be matched in a transfusion?'], ['Verkeerde bloed word deur antiliggaampies aangeval en klont', 'Wrong blood is attacked by antibodies and clumps'], [['Bloed van ander groepe is te koud vir die liggaam', 'Blood of other groups is too cold for the body'], ['Verskillende groepe het verskillende kleure wat nie meng nie', 'Different groups have different colours that do not mix'], ['Die hart kan net een bloedgroep op ŉ slag pomp', 'The heart can only pump one blood group at a time']], ['Die antiliggaampies herken vreemde merkers.', 'The antibodies recognise foreign markers.']),
    k(3, ['Wat is die korrekte volgorde wanneer jy jou sny?', 'What is the correct order when you cut yourself?'], ['Plaatjies plak vas, drade vorm ŉ net, dan ŉ korsie', 'Platelets stick, threads form a net, then a scab'], [['Korsie vorm, dan plak plaatjies vas, dan vorm drade', 'Scab forms, then platelets stick, then threads form'], ['Drade vorm, korsie vorm, dan plak plaatjies', 'Threads form, scab forms, then platelets stick'], ['Witselle vorm ŉ korsie, plaatjies verdwyn, bloed stol', 'White cells form a scab, platelets vanish, blood sets']], ['Eers plak die plaatjies, dan die net, dan die korsie.', 'First platelets, then the net, then the scab.']),
    k(3, ['Ongeveer hoeveel rooibloedselle is daar vir elke witbloedsel?', 'About how many red blood cells are there for each white blood cell?'], ['Ongeveer 700', 'About 700'], [['Ongeveer 7 000', 'About 7 000'], ['Ongeveer 7', 'About 7'], ['Ongeveer 70', 'About 70']], ['Rooibloedselle moet baie wees; witselle is net by infeksie nodig.', 'Red blood cells must be many; white cells are needed only for infection.']),
    k(3, ['ŉ Persoon het baie min bloedplaatjies. Watter probleem verwag jy?', 'A person has very few platelets. What problem do you expect?'], ['Wonde bly lank bloei en blou kolle ontstaan maklik', 'Wounds bleed for a long time and bruises form easily'], [['Hy kry nie genoeg suurstof in sy bloed nie', 'He does not get enough oxygen in his blood'], ['Kieme maak hom nie meer siek nie en hy word ongewoon gesond', 'Germs no longer make him ill and he becomes unusually healthy'], ['Sy bloed word te dun van water om te vloei', 'His blood becomes too watery to flow']], ['Bloedplaatjies begin die stolling.', 'Platelets start the clotting.']),
    k(3, ['Waarom is ŉ persoon met yster-tekort moeg en bleek?', 'Why is a person lacking iron tired and pale?'], ['Hy maak te min haemoglobien vir suurstof', 'He makes too little haemoglobin for oxygen'], [['Yster maak sy bloed te dik om vinnig te vloei', 'Iron makes his blood too thick to flow quickly'], ['Sy hart het ŉ vyfde kamer wat bloed vasvang', 'His heart has a fifth chamber that traps blood'], ['Sy plasma verdwyn en laat net selle oor', 'His plasma disappears and leaves only cells']], ['Haemoglobien het yster nodig.', 'Haemoglobin needs iron.'], 'cut-of-meat'),
    k(3, ['Wat is antiliggaampies?', 'What are antibodies?'], ['Proteïene wat by een soort kiem pas', 'Proteins that fit one kind of germ'], [['Bloedselle met ŉ groot, ronde selkern', 'Blood cells with a large round nucleus'], ['Stolsels wat in ŉ wond vorm', 'Clots that form in a wound'], ['Rooi stof wat suurstof dra', 'A red substance that carries oxygen']], ['Witbloedselle maak hulle.', 'White blood cells make them.']),
    k(3, ['Wat word meestal deur plasma, nie deur rooibloedselle nie, vervoer?', 'What is mostly carried by plasma and not by red blood cells?'], ['Opgeloste glukose uit die kos', 'Dissolved glucose from food'], [['Suurstof uit die longe', 'Oxygen from the lungs'], ['Haemoglobien uit die murg', 'Haemoglobin from the marrow'], ['Yster wat in die rooi selle bly', 'Iron stored in the red cells']], ['Suurstof gaan met haemoglobien.', 'Oxygen travels with haemoglobin.']),
    k(4, ['Thabo is bloedgroep A. Van watter groepe se rooibloedselle kan hy veilig ontvang?', 'Thabo is blood group A. Which groups\' red cells can he receive safely?'], ['A en O', 'A and O'], [['B en O', 'B and O'], ['A en AB', 'A and AB'], ['B en AB', 'B and AB']], ['Hy het anti-B; A- en O-selle het geen B-merker nie.', 'He has anti-B; A and O cells carry no B marker.']),
    k(4, ['Hoekom word O-negatief die "universele skenker" genoem?', 'Why is O-negative called the "universal donor"?'], ['Sy selle het geen A-, B- of Rh-merkers nie', 'Its cells have no A, B or Rh markers'], [['Dit is die algemeenste bloedgroep ter wêreld', 'It is the most common group in the world'], ['Dit het glad geen antiliggaampies in sy plasma nie', 'It has no antibodies in its plasma at all'], ['Dit is die oudste bloedgroep van almal', 'It is the oldest blood group of all']], ['Daar is niks vir ŉ ontvanger se antiliggaampies om aan te val nie.', 'There is nothing for the receiver\'s antibodies to attack.']),
    k(4, ['Watter groep kan rooibloedselle van alle ABO-groepe ontvang?', 'Which group can receive red cells from all ABO groups?'], ['Groep AB', 'Group AB'], [['Groep O', 'Group O'], ['Groep A alleen', 'Group A only'], ['Groep B alleen', 'Group B only']], ['AB het geen anti-A of anti-B nie.', 'AB has neither anti-A nor anti-B.']),
    k(4, ['Bergklimmers het ná weke hoog bo die see meer rooibloedselle. Waarom help dit?', 'Climbers have more red blood cells after weeks high up. Why does that help?'], ['Meer selle dra meer van die skaars suurstof', 'More cells carry more of the scarce oxygen'], [['Meer selle maak die bloed warmer teen die koue lug', 'More cells make the blood warmer against the cold air'], ['Hulle kan so baie minder asemhaal en bespaar krag', 'They can then breathe much less and save effort'], ['Rooibloedselle verdedig die liggaam teen die koue', 'Red blood cells defend the body against the cold']], ['Die liggaam pas by laer suurstof aan.', 'The body adjusts to lower oxygen.']),
    k(4, ['ŉ Volwassene het 5 liter bloed, ongeveer 45% selle. Hoeveel liter is plasma?', 'An adult has 5 litres of blood, about 45% cells. How many litres is plasma?'], ['2,75 liter', '2.75 litres'], [['2,25 liter', '2.25 litres'], ['4,5 liter', '4.5 litres'], ['0,55 liter', '0.55 litres']], ['45% van 5 = 2,25; 5 − 2,25 = 2,75.', '45% of 5 = 2.25; 5 − 2.25 = 2.75.']),
    k(5, ['Mia is bloedgroep O. Hoekom kan sy net O-bloed ontvang?', 'Mia is blood group O. Why can she receive only O blood?'], ['Haar anti-A en anti-B sou A- of B-selle aanval', 'Her anti-A and anti-B would attack A or B cells'], [['Haar bloed het geen plasma en dus geen antiliggaampies nie', 'Her blood has no plasma and therefore no antibodies'], ['O-bloed is die enigste soort wat in die wêreld bestaan', 'O blood is the only kind that exists in the world'], ['Haar hart kan net O-bloed pomp en ander bloed weier', 'Her heart can only pump O blood and refuses other blood']], ['O-bloed het geen merkers om aan te val nie.', 'O blood has no markers to attack.']),
    k(5, ['ŉ Laboratorium meng ŉ druppel bloed met anti-A en met anti-B. Dit klont net met anti-A. Watter groep is dit?', 'A lab mixes a drop of blood with anti-A and with anti-B. It clumps only with anti-A. Which group is it?'], ['A', 'A'], [['B', 'B'], ['AB', 'AB'], ['O', 'O']], ['Klont met anti-A beteken A-merkers is teenwoordig; geen klont met anti-B: geen B nie.', 'Clumping with anti-A means A markers are present; no clump with anti-B: no B.']),
    k(5, ['Een mm³ bloed het ongeveer 5 miljoen rooibloedselle. Ongeveer hoeveel in 1 ml (1 000 mm³)?', 'One mm³ of blood has about 5 million red blood cells. About how many in 1 ml (1 000 mm³)?'], ['5 miljard', '5 billion'], [['5 miljoen', '5 million'], ['500 miljoen', '500 million'], ['50 000', '50 000']], ['5 miljoen × 1 000 = 5 miljard.', '5 million × 1 000 = 5 billion.']),
  ],
};

// ───────────────────────── Unit 9: lungs and breathing ─────────────────────────

const rib = (d: string) => tube(d, 6, '#f6efdc');
const ribPairs = ['M140 28 C50 40 40 170 72 250', 'M140 56 C80 68 66 160 86 232'].map((d) => rib(d) + rib(d.replace(/(-?\d+) (-?\d+)/g, (_m, x, y) => `${400 - Number(x)} ${y}`))).join('');
const LUNGS = `
${ribPairs}
<path d="M186 92 C150 80 100 100 94 160 C88 210 102 240 142 242 L190 238 C194 200 194 130 186 92Z" fill="#f7b6b6" stroke="#333" stroke-width="3"/>
<path d="M214 92 C250 80 300 100 306 160 C312 210 298 240 258 242 L214 238 C210 205 204 160 210 130 C214 116 212 104 214 92Z" fill="#f7b6b6" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M168 136 L140 158 L118 170 M140 158 L134 196 M168 136 L170 190 M140 158 L150 128"/><path d="M232 136 L260 158 L282 170 M260 158 L266 196 M232 136 L230 190 M260 158 L250 128"/></g>
<g fill="#ffd9d9" stroke="#333" stroke-width="1.6"><circle cx="116" cy="172" r="7"/><circle cx="134" cy="200" r="7"/><circle cx="170" cy="194" r="7"/><circle cx="150" cy="122" r="6"/><circle cx="284" cy="172" r="7"/><circle cx="266" cy="200" r="7"/><circle cx="230" cy="194" r="7"/><circle cx="250" cy="122" r="6"/></g>
${tube('M200 10 V104', 18, '#cfe8f7')}
<g stroke="#333" stroke-width="1.6"><path d="M192 20 h16 M192 32 h16 M192 44 h16 M192 56 h16 M192 68 h16 M192 80 h16 M192 92 h16"/></g>
${tube('M200 104 L168 136', 11, '#cfe8f7')}${tube('M200 104 L232 136', 11, '#cfe8f7')}
<path d="M64 272 C110 232 290 232 336 272 Z" fill="#e9a76f" stroke="#333" stroke-width="3"/>`;

const ALV = `
${tube('M14 150 H206', 20, '#cfe8f7')}
<g fill="none" stroke-width="4.5" stroke-dasharray="9 5"><g stroke="#d9453d"><circle cx="190" cy="92" r="52"/><circle cx="268" cy="82" r="48"/><circle cx="200" cy="208" r="52"/><circle cx="282" cy="196" r="48"/></g><g stroke="#4f86d9" stroke-dashoffset="7"><circle cx="190" cy="92" r="52"/><circle cx="268" cy="82" r="48"/><circle cx="200" cy="208" r="52"/><circle cx="282" cy="196" r="48"/></g></g>
<g fill="#fde4e4" stroke="#333" stroke-width="2.5"><circle cx="190" cy="92" r="42"/><circle cx="268" cy="82" r="38"/><circle cx="200" cy="208" r="42"/><circle cx="282" cy="196" r="38"/><circle cx="232" cy="146" r="28"/></g>
${tube('M388 40 C360 40 330 80 340 130', 9, '#7da6e8')}${tube('M340 130 C336 190 360 250 388 262', 9, '#ee8a8a')}
<g fill="#2f9e5a"><circle cx="172" cy="84" r="3"/><circle cx="196" cy="102" r="3"/><circle cx="184" cy="76" r="3"/><circle cx="212" cy="214" r="3"/><circle cx="190" cy="200" r="3"/></g>`;

const U9: Unit = {
  id: 'body-lungs',
  title: B('Longe en asemhaling', 'Lungs and breathing'),
  blurb: B('Jy haal elke dag omtrent 20 000 keer asem. Wat gebeur met die lug binne-in jou?', 'You breathe about 20 000 times a day. What happens to the air inside you?'),
  pic: 'lungs',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things (life processes: breathing)' }, { grade: 6, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Photosynthesis (animals take in oxygen and give off carbon dioxide)' }],
  pages: [
    {
      title: B('Hoekom ons asemhaal', 'Why we breathe'),
      text: B(
        'Jou selle gebruik suurstof om energie uit kos vry te stel. Dit heet selrespirasie. Daardie proses maak ook koolstofdioksied, ŉ afvalgas wat jy moet uitadem.\n\nGewone lug het ongeveer 21% suurstof en net 0,04% koolstofdioksied. Die lug wat jy uitasem, het steeds ongeveer 16% suurstof, maar omtrent 4% koolstofdioksied. Jou liggaam het dus net ŉ deel van die suurstof gebruik.',
        'Your cells use oxygen to release energy from food. This is called cellular respiration. The process also makes carbon dioxide, a waste gas that you must breathe out.\n\nOrdinary air has about 21% oxygen and only 0.04% carbon dioxide. The air you breathe out still has about 16% oxygen, but about 4% carbon dioxide. So your body used only part of the oxygen.',
      ),
      pic: 'wind-face',
      fun: B('Jy haal omtrent 20 000 keer per dag asem en asem so meer as 10 000 liter lug in!', 'You breathe about 20 000 times a day and so take in more than 10 000 litres of air!'),
    },
    {
      title: B('Die asemhalingstelsel', 'The breathing system'),
      text: B(
        'Lug gaan deur die neus (hare en slym vang stof) en die keel in die lugpyp (trachea). Rings van kraakbeen hou dit oop. Die lugpyp verdeel in twee brongusse, een na elke long. Dié vertak in al kleiner brongiole, wat by klein lugsakkies eindig.\n\nDie longe is sag en spons-agtig en het self geen spiere nie. Onder hulle lê die middelrif (diafragma), ŉ koepelvormige spier. Die ribbes beskerm die longe.',
        'Air enters through the nose (hairs and mucus catch dust) and the throat into the windpipe (trachea). Rings of cartilage keep it open. The windpipe divides into two bronchi, one to each lung. These branch into smaller and smaller bronchioles, which end in tiny air sacs.\n\nThe lungs are soft and spongy and have no muscles themselves. Below them lies the diaphragm, a dome-shaped muscle. The ribs protect the lungs.',
      ),
      diagram: {
        svg: LUNGS,
        parts: [
          { id: 'trachea', x: 200, y: 50, name: B('Lugpyp (trachea)', 'Windpipe (trachea)'), info: B('Buis met kraakbeenringe wat lug na die longe lei.', 'A tube with cartilage rings that leads air to the lungs.') },
          { id: 'bronchus', x: 216, y: 120, name: B('Brongus', 'Bronchus'), info: B('Een van die twee takke van die lugpyp, een per long.', 'One of the two branches of the windpipe, one for each lung.') },
          { id: 'bronchiole', x: 140, y: 158, name: B('Brongiool', 'Bronchiole'), info: B('Baie fyn lugbuisies wat tot by die lugsakkies strek.', 'Very fine air tubes that reach all the way to the air sacs.') },
          { id: 'lung', x: 110, y: 214, name: B('Long', 'Lung'), info: B('Sagte, spons-agtige orgaan waar gasse uitgeruil word.', 'A soft, spongy organ where gases are exchanged.') },
          { id: 'diaphragm', x: 200, y: 256, name: B('Middelrif (diafragma)', 'Diaphragm'), info: B('Koepelvormige spier onder die longe. Dit trek saam om jou te laat inasem.', 'A dome-shaped muscle below the lungs. It contracts to make you breathe in.') },
          { id: 'rib', x: 54, y: 120, name: B('Ribbes', 'Ribs'), info: B('Beskerm die longe en beweeg op en uit wanneer jy inasem.', 'Protect the lungs and move up and out when you breathe in.') },
        ],
      },
    },
    {
      title: B('Hoe jy inasem en uitasem', 'How you breathe in and out'),
      text: B(
        'Inasem: die middelrif trek saam en word platter (beweeg af), en spiere tussen die ribbes trek die ribbes op en uit. Die borskas word groter, die druk binne-in raak laer as buite, en lug vloei in.\n\nUitasem: die middelrif ontspan en beweeg op, die ribbes sak, die borskas word kleiner en lug word uitgedruk. In rus haal ŉ volwassene ongeveer 500 ml per asemteug in en ongeveer 12 tot 20 keer per minuut asem. Kinders asem effens vinniger.',
        'Breathing in: the diaphragm contracts and flattens (moves down), and the muscles between the ribs pull the ribs up and out. The chest gets bigger, the pressure inside becomes lower than outside, and air flows in.\n\nBreathing out: the diaphragm relaxes and moves up, the ribs drop, the chest gets smaller and air is pushed out. At rest an adult takes in about 500 ml per breath and breathes about 12 to 20 times a minute. Children breathe slightly faster.',
      ),
      pic: 'person-running',
      fun: B('ŉ Hik is ŉ skielike saamtrekking van die middelrif wat jou stembande toemaak – dis die "hik"-klank!', 'A hiccup is a sudden contraction of the diaphragm that snaps the vocal cords shut – that is the "hic" sound!'),
    },
    {
      title: B('Gasuitruiling in die longblaasies', 'Gas exchange in the alveoli'),
      text: B(
        'Elke long het honderde miljoene klein lugsakkies, longblaasies (alveoli). Elkeen se wand is net een sel dik, vogtig en met ŉ net haarvate bedek. Suurstof beweeg uit die lug (waar daar baie is) deur die dun wand na die bloed (waar daar min is). Koolstofdioksied gaan die ander kant toe. Dit heet diffusie: stowwe beweeg van waar daar baie is na waar daar min is.\n\nDie baie klein sakkies gee ŉ reuse-oppervlak, byna soos die helfte van ŉ tennisbaan, sodat baie gas vinnig kan oorgaan.',
        'Each lung has hundreds of millions of tiny air sacs, the alveoli. Each wall is only one cell thick, moist and covered by a net of capillaries. Oxygen moves from the air (where there is a lot) through the thin wall to the blood (where there is little). Carbon dioxide goes the other way. This is called diffusion: substances move from where there is a lot to where there is little.\n\nThe many tiny sacs give a huge surface, almost half a tennis court, so a lot of gas can cross quickly.',
      ),
      diagram: {
        svg: ALV,
        parts: [
          { id: 'alveolus', x: 190, y: 92, name: B('Longblaasie (alveolus)', 'Alveolus'), info: B('Klein lugsakkie. Ons het honderde miljoene daarvan.', 'A tiny air sac. We have hundreds of millions of them.') },
          { id: 'wall', x: 190, y: 50, name: B('Dun wand', 'Thin wall'), info: B('Een sel dik en vogtig, sodat gasse maklik deurgaan.', 'One cell thick and moist, so gases pass through easily.') },
          { id: 'capillary', x: 138, y: 92, name: B('Haarvate', 'Capillaries'), info: B('Hier kry die bloed suurstof en gee koolstofdioksied af.', 'Here the blood receives oxygen and gives off carbon dioxide.') },
          { id: 'bronchiole', x: 70, y: 150, name: B('Brongiool', 'Bronchiole'), info: B('Bring vars lug na die longblaasies.', 'Brings fresh air to the alveoli.') },
          { id: 'vessel', x: 346, y: 100, name: B('Bloedvat', 'Blood vessel'), info: B('Die blou vat bring suurstofarm bloed aan; die rooi neem suurstofryke bloed weg.', 'The blue vessel brings oxygen-poor blood; the red one takes oxygen-rich blood away.') },
        ],
      },
    },
    {
      title: B('Beskerm jou longe', 'Protect your lungs'),
      text: B(
        'Die lugweë is met slym en klein haartjies (silia) gevoer. Slym vang stof en kieme; die silia vee dit na bo, waar jy dit sluk of uithoes. Rook (tabak) beskadig die silia en laat gifstowwe (teer) in die longe agter. Rokers hoes baie, omdat die vuil slym nie meer weggevee word nie, en loop gevaar vir longkanker.\n\nBy asma word die lugweë nou en jy kry moeilik asem; ŉ asemhalingspuitjie maak hulle oop. Tuberkulose (TB) is ŉ longinfeksie deur bakterieë; dit kan met medisyne genees word. Oefening maak die asemhalingspiere sterker.',
        'The airways are lined with mucus and tiny hairs (cilia). Mucus traps dust and germs; the cilia sweep it upwards, where you swallow or cough it out. Smoke (tobacco) damages the cilia and leaves poisons (tar) in the lungs. Smokers cough a lot because the dirty mucus is no longer swept away, and they risk lung cancer.\n\nIn asthma the airways narrow and breathing is hard; an inhaler opens them. Tuberculosis (TB) is a lung infection caused by bacteria; it can be cured with medicine. Exercise makes the breathing muscles stronger.',
      ),
      pic: 'lungs',
    },
  ],
  asks: [
    k(1, ['Watter gas het jou liggaam nodig om energie te maak?', 'Which gas does your body need to make energy?'], ['Suurstof', 'Oxygen'], [['Koolstofdioksied', 'Carbon dioxide'], ['Waterstof', 'Hydrogen'], ['Helium', 'Helium']], ['Selle gebruik suurstof saam met kos.', 'Cells use oxygen together with food.']),
    k(1, ['Watter gas is in uitgeasemde lug meer as in ingeasemde lug?', 'Which gas is more plentiful in breathed-out air than in breathed-in air?'], ['Koolstofdioksied', 'Carbon dioxide'], [['Suurstof, wat die liggaam nodig het', 'Oxygen, which the body needs'], ['Waterstof, die ligste gas', 'Hydrogen, the lightest gas'], ['Helium, ŉ gas in ballonne', 'Helium, a gas in balloons']], ['Dit is die afvalgas van die selle.', 'It is the waste gas of the cells.']),
    k(1, ['Hoe heet die buis van die keel na die longe?', 'What is the tube from the throat to the lungs called?'], ['Die lugpyp (trachea)', 'The windpipe (trachea)'], [['Die slukderm (oesofagus)', 'The gullet (oesophagus)'], ['ŉ Brongiool (klein lugweg)', 'A bronchiole (tiny airway)'], ['Die aorta (hoofslagaar)', 'The aorta (main artery)']], ['Die slukderm is vir kos.', 'The gullet is for food.']),
    k(1, ['Watter spier onder die longe help met asemhaling?', 'Which muscle below the lungs helps with breathing?'], ['Die middelrif', 'The diaphragm'], [['Die bisseps', 'The biceps'], ['Die hartspier', 'The heart muscle'], ['Die Achillessening', 'The Achilles tendon']], ['Dit is ŉ koepelvormige spier.', 'It is a dome-shaped muscle.']),
    k(2, ['Waar word suurstof en koolstofdioksied in die longe uitgeruil?', 'Where are oxygen and carbon dioxide exchanged in the lungs?'], ['In die longblaasies', 'In the alveoli'], [['In die lugpyp self', 'In the windpipe itself'], ['In die groot brongusse', 'In the big bronchi'], ['In die middelrifspier', 'In the diaphragm muscle']], ['Die wande daar is net een sel dik.', 'The walls there are only one cell thick.']),
    k(2, ['Wat doen die middelrif wanneer jy inasem?', 'What does the diaphragm do when you breathe in?'], ['Dit trek saam en word platter', 'It contracts and flattens'], [['Dit ontspan en gaan op', 'It relaxes and moves up'], ['Dit maak die longe toe om lug te hou', 'It closes the lungs to keep air in'], ['Dit hou op beweeg terwyl jy inasem', 'It stops moving while you breathe in']], ['Dit beweeg af en maak die borskas groter.', 'It moves down and makes the chest bigger.']),
    k(2, ['Wat doen die ribbes wanneer jy inasem?', 'What do the ribs do when you breathe in?'], ['Hulle beweeg op en uit', 'They move up and out'], [['Hulle beweeg af en in', 'They move down and in'], ['Hulle beweeg glad nie', 'They do not move at all'], ['Hulle draai om die longe', 'They rotate around the lungs']], ['Tussenribspiere trek hulle op.', 'Muscles between the ribs pull them up.']),
    k(2, ['Waarom is die longblaasies deur haarvate omring?', 'Why are the alveoli surrounded by capillaries?'], ['Sodat gasse met die bloed kan uitruil', 'So that gases can pass to the blood'], [['Sodat die lugpyp warm en vogtig bly', 'So that the windpipe stays warm and moist'], ['Sodat die ribbes sterker en ligter is', 'So that the ribs are stronger and lighter'], ['Sodat bloed in die lug kan kom', 'So that blood can get into the air']], ['Die bloed neem suurstof op en gee CO₂ af.', 'The blood takes up oxygen and gives off CO₂.']),
    k(2, ['Wat doen die haartjies en slym in die neus?', 'What do the hairs and mucus in the nose do?'], ['Hulle vang stof en kieme', 'They trap dust and germs'], [['Hulle maak suurstof', 'They make oxygen'], ['Hulle verwarm die bloed', 'They warm the blood'], ['Hulle hou die lugpyp styf', 'They keep the windpipe stiff']], ['Dit skoon die lug voor dit die longe bereik.', 'It cleans the air before it reaches the lungs.']),
    k(2, ['Hoekom het die lugpyp kraakbeenringe?', 'Why does the windpipe have cartilage rings?'], ['Om dit oop te hou sodat lug altyd kan vloei', 'To keep it open so that air can always flow'], [['Om die lug wat inkom te verwarm voor dit die longe bereik', 'To warm the air coming in before it reaches the lungs'], ['Om stof en kieme in die lug vas te vang', 'To catch dust and germs in the air'], ['Om die lug vinniger deur die buis te laat vloei', 'To make the air flow faster through the tube']], ['Rings keer dat die buis platgedruk word.', 'The rings stop the tube from being squashed flat.']),
    k(3, ['Waarom vloei lug in as die borskas groter word?', 'Why does air flow in when the chest gets bigger?'], ['Die druk binne is laer as buite', 'Pressure inside is lower than outside'], [['Die longe pomp self al die lug in', 'The lungs pump air in all by themselves'], ['Die hart suig lug in met elke klop', 'The heart sucks air in with each beat'], ['Die lug word binne warm en styg in', 'The air warms up inside and rises in']], ['Lug vloei van hoë na lae druk.', 'Air flows from high to low pressure.']),
    k(3, ['Waarom het longe baie klein blaasies met dun wande?', 'Why do lungs have many tiny sacs with thin walls?'], ['Groot oppervlak en kort afstand laat gasse vinnig uitruil', 'A large surface and short distance let gases exchange quickly'], [['Dit maak die longe swaarder sodat hulle laag in die borskas bly', 'It makes the lungs heavier so that they stay low in the chest'], ['Dit hou lug ŉ hele uur vas voor jy weer inasem', 'It holds air for a whole hour before you breathe in again'], ['Dit maak koolstofdioksied warm sodat dit makliker uitgaan', 'It warms the carbon dioxide so that it leaves more easily']], ['Dun = kort pad; baie = groot oppervlak.', 'Thin = short path; many = large surface.']),
    k(3, ['Wat gebeur met suurstof en koolstofdioksied by ŉ longblaasie?', 'What happens to oxygen and carbon dioxide at an alveolus?'], ['Suurstof na die bloed, koolstofdioksied na die lug', 'Oxygen goes to the blood, carbon dioxide to the air'], [['Albei gasse gaan saam die bloed in', 'Both gases go into the blood at once'], ['Suurstof gaan die lug in; koolstofdioksied die bloed in', 'Oxygen goes into the air; carbon dioxide into the blood'], ['Albei gasse bly in die longblaasie', 'Both gases stay inside the alveolus']], ['Elke gas beweeg na waar daar minder daarvan is.', 'Each gas moves to where there is less of it.']),
    k(3, ['Hoekom asem jy vinniger ná hardloop?', 'Why do you breathe faster after running?'], ['Die spiere het meer suurstof nodig', 'The muscles need more oxygen'], [['Die longe krimp terwyl jy hardloop', 'The lungs shrink while you run'], ['Die lugpyp word nouer terwyl jy hardloop', 'The windpipe narrows while you run'], ['Die ribbes word ligter terwyl jy hardloop', 'The ribs get lighter as you run']], ['Vinniger asemhaling bring meer suurstof in.', 'Faster breathing brings more oxygen in.']),
    k(3, ['Wat laat lug werklik in en uit die longe beweeg?', 'What really makes air move into and out of the lungs?'], ['Borskasspiere verander sy grootte', 'Chest muscles change its size'], [['Die longe trek self saam soos ŉ spons', 'The lungs squeeze themselves like a sponge'], ['Die lugpyp pomp lug soos ŉ blaasbalk', 'The windpipe pumps air like a bellows'], ['Die hart druk lug uit die borskas', 'The heart pushes air out of the chest']], ['Longe het self geen spiere nie.', 'Lungs have no muscles of their own.']),
    k(3, ['Wat gebeur tydens ŉ asma-aanval?', 'What happens during an asthma attack?'], ['Lugweë raak nouer, so minder lug vloei', 'Airways narrow so less air flows'], [['Die longblaasies swel totdat hulle bars', 'The alveoli swell until they burst'], ['Die middelrif hou ŉ rukkie op klop', 'The diaphragm stops beating for a while'], ['Die lugpyp word weggevreet deur suurstof', 'The windpipe is eaten away by oxygen']], ['ŉ Puffer maak die lugweë oop.', 'An inhaler opens the airways.']),
    k(4, ['Ingeasemde lug het 0,04% CO₂, uitgeasemde omtrent 4%. Hoeveel keer meer?', 'Breathed-in air has 0.04% CO₂, breathed-out about 4%. How many times more?'], ['100 keer', '100 times'], [['10 keer', '10 times'], ['4 keer', '4 times'], ['1 000 keer', '1 000 times']], ['4 ÷ 0,04 = 100.', '4 ÷ 0.04 = 100.']),
    k(4, ['Hoekom kan mond-tot-mond-asemhaling iemand help?', 'Why can mouth-to-mouth rescue breathing help someone?'], ['Uitgeasemde lug bevat nog suurstof', 'Breathed-out air still has oxygen in it'], [['Uitgeasemde lug is byna suiwer suurstof', 'Breathed-out air is nearly pure oxygen'], ['Uitgeasemde lug het geen koolstofdioksied nie', 'Breathed-out air has no carbon dioxide'], ['Dit hou die hart se kleppe oop vir bloed', 'It keeps the heart valves open for blood']], ['Net ongeveer 5 van die 21 persent suurstof is gebruik.', 'Only about 5 of the 21 percent oxygen was used.']),
    k(4, ['ŉ Roker hoes elke oggend baie. Wat is die waarskynlike rede?', 'A smoker coughs a lot every morning. What is the likely reason?'], ['Sy silia is beskadig en slym hoop op', 'His cilia are damaged and mucus builds up'], [['Sy longe het te veel suurstof en moet dit uithoes', 'His lungs have too much oxygen and must cough it out'], ['Sy middelrif is te sterk en skud die lug uit', 'His diaphragm is too strong and shakes the air out'], ['Sy ribbes het te kort geword vir sy longe', 'His ribs have become too short for his lungs']], ['Hoes verwyder wat die silia nie meer kan nie.', 'Coughing removes what the cilia no longer can.']),
    k(4, ['ŉ Kind asem herhaaldelik in en uit in ŉ toe plastieksak. Waarom is dit gevaarlik?', 'A child breathes in and out repeatedly inside a closed plastic bag. Why is it dangerous?'], ['Suurstof daal en koolstofdioksied styg', 'Oxygen falls and carbon dioxide rises'], [['Die sak suig styf en die longe sluit', 'The bag sucks tight and the lungs shut'], ['Die plastiek bederf die suurstof binne-in', 'The plastic spoils the oxygen inside'], ['Die middelrif raak vas in die borskas', 'The diaphragm gets stuck in the chest']], ['Dieselfde lug word weer en weer gebruik.', 'The same air is used again and again.']),
    k(4, ['Iemand asem 15 keer per minuut met ongeveer 500 ml per teug. Hoeveel lug per minuut?', 'Someone breathes 15 times a minute with about 500 ml per breath. How much air per minute?'], ['7,5 liter', '7.5 litres'], [['0,75 liter', '0.75 litres'], ['75 liter', '75 litres'], ['1,5 liter', '1.5 litres']], ['15 × 500 = 7 500 ml = 7,5 liter.', '15 × 500 = 7 500 ml = 7.5 litres.']),
    k(5, ['Hoekom het ons honderde miljoene klein longblaasies en nie een groot lugsak nie?', 'Why do we have hundreds of millions of tiny alveoli and not one big air bag?'], ['Baie klein sakkies gee ŉ veel groter oppervlak', 'Many tiny sacs give a much bigger surface'], [['Een groot sak sou veels te veel suurstof bevat', 'One big bag would hold far too much oxygen'], ['Klein sakkies maak baie minder koolstofdioksied', 'Tiny sacs make a lot less carbon dioxide'], ['Een groot sak sou eenvoudig nie in die borskas pas nie', 'One big bag would simply not fit in the chest']], ['Dieselfde verhouding as by selle: klein = baie oppervlak vir die volume.', 'The same idea as for cells: small = a lot of surface for the volume.']),
    k(5, ['ŉ Siekte maak ŉ persoon se middelrif swak. Watter probleem verwag jy?', 'A disease weakens a person\'s diaphragm. What problem do you expect?'], ['Die borskas rek te min uit', 'The chest expands too little'], [['Die longblaasies se wande word baie dikker', 'The alveoli walls get much thicker'], ['Die lugpyp sluit heeltemal vir ewig', 'The windpipe closes completely for ever'], ['Die bloed hou op deur die longe vloei', 'The blood stops flowing through the lungs']], ['Die middelrif help om die borskas groter te maak.', 'The diaphragm helps to enlarge the chest.']),
    k(5, ['Bloed in ŉ haarvat kom by ŉ longblaasie aan. Hoe verskil dit van bloed wat vertrek?', 'Blood in a capillary arrives at an alveolus. How does it differ from the blood that leaves?'], ['Dit het minder suurstof en meer koolstofdioksied', 'It has less oxygen and more carbon dioxide'], [['Dit het meer suurstof en meer koolstofdioksied', 'It has more oxygen and more carbon dioxide'], ['Dit het meer suurstof en minder koolstofdioksied', 'It has more oxygen and less carbon dioxide'], ['Dit is presies dieselfde', 'It is exactly the same']], ['Die uitruiling maak die bloed suurstofryk.', 'The exchange makes the blood oxygen-rich.']),
  ],
};

// ───────────────────────── Unit 10: digestion ─────────────────────────

const GUT = `
<circle cx="200" cy="30" r="26" fill="#fde3cf" stroke="#333" stroke-width="2.5"/>
<path d="M188 40 Q200 50 212 40" fill="none" stroke="#c0504d" stroke-width="3"/><circle cx="190" cy="24" r="2.5" fill="#333"/><circle cx="210" cy="24" r="2.5" fill="#333"/>
${tube('M200 58 V112 C200 120 206 122 214 124', 12, '#f3b0b0')}
${tube('M146 256 V188 H260 V256 C260 270 232 274 214 276 V292', 16, '#d3a97c')}
<path d="M95 118 C100 100 170 98 215 112 C215 140 200 160 150 160 C115 158 92 140 95 118Z" fill="#b86a4a" stroke="#333" stroke-width="2.5"/>
<path d="M172 152 C160 160 166 176 180 172 C188 166 186 156 172 152Z" fill="#7ec87e" stroke="#333" stroke-width="2"/>
<path d="M196 164 C220 154 270 158 270 166 C270 176 220 176 196 172Z" fill="#f4dc7a" stroke="#333" stroke-width="2"/>
<path d="M205 114 C245 106 288 120 282 150 C276 176 242 176 224 160 C214 150 210 136 205 114Z" fill="#f08e8e" stroke="#333" stroke-width="2.5"/>
${tube('M240 172 V192 L246 200', 10, '#f4b183')}
${tube('M166 202 H240 C250 202 250 214 240 214 H166 C156 214 156 226 166 226 H240 C250 226 250 238 240 238 H166 C156 238 156 250 166 250 H230', 10, '#f4b183')}`;

const U10: Unit = {
  id: 'body-digestion',
  title: B('Spysvertering', 'Digestion'),
  blurb: B('ŉ Reis van ongeveer 9 meter: wat gebeur met jou toebroodjie?', 'A journey of about 9 metres: what happens to your sandwich?'),
  pic: 'bread',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Hoekom ons kos moet verteer', 'Why we must digest food'),
      text: B(
        'Kos bestaan uit groot, ingewikkelde stowwe, soos stysel, proteïene en vette. Hulle is te groot om uit jou ingewande in jou bloed te gaan. Spysvertering breek hulle in klein, oplosbare stukkies af.\n\nDaar is twee soorte: meganiese vertering (kou en die maag se kneding maak kos klein) en chemiese vertering (ensieme breek die stowwe stukkend). Die kanaal van die mond tot by die anus is ongeveer 9 m lank.',
        'Food is made of large, complicated substances such as starch, proteins and fats. They are too big to pass from your gut into your blood. Digestion breaks them down into small, soluble pieces.\n\nThere are two kinds: mechanical digestion (chewing and the stomach\'s churning make food small) and chemical digestion (enzymes break the substances apart). The tube from the mouth to the anus is about 9 m long.',
      ),
      pic: 'bread',
    },
    {
      title: B('Die spysverteringstelsel', 'The digestive system'),
      text: B(
        'Kos reis deur die mond, slukderm (oesofagus), maag, dunderm en dikderm. Langs die pad help die lewer, galblaas en pankreas (alvleier) met sappe. Hierdie organe is saam die spysverteringstelsel.\n\nTik die genommerde kolle om die dele te sien. Let op hoe die dunderm opgerol is in die ruimte binne die dikderm.',
        'Food travels through the mouth, gullet (oesophagus), stomach, small intestine and large intestine. Along the way the liver, gall bladder and pancreas help with juices. These organs together are the digestive system.\n\nTap the numbered dots to see the parts. Notice how the small intestine is coiled up in the space inside the large intestine.',
      ),
      diagram: {
        svg: GUT,
        parts: [
          { id: 'mouth', x: 200, y: 40, name: B('Mond', 'Mouth'), info: B('Tande kou, die tong meng, en speeksel met ensieme begin stysel verteer.', 'Teeth chew, the tongue mixes, and saliva with enzymes starts digesting starch.') },
          { id: 'oesophagus', x: 200, y: 88, name: B('Slukderm (oesofagus)', 'Gullet (oesophagus)'), info: B('Spierbuis wat kos met golwe (peristalse) na die maag stoot.', 'A muscular tube that pushes food to the stomach with waves (peristalsis).') },
          { id: 'liver', x: 135, y: 128, name: B('Lewer', 'Liver'), info: B('Die grootste klier. Dit maak gal, wat vette in klein druppels verdeel.', 'The largest gland. It makes bile, which breaks fats into tiny droplets.') },
          { id: 'gall', x: 173, y: 160, name: B('Galblaas', 'Gall bladder'), info: B('Bêre gal en stuur dit na die dunderm wanneer vet verteer moet word.', 'Stores bile and sends it to the small intestine when fat must be digested.') },
          { id: 'stomach', x: 250, y: 134, name: B('Maag', 'Stomach'), info: B('Knee kos met sure en pepsien, wat proteïene begin verteer en kieme doodmaak.', 'Churns food with acid and pepsin, which starts digesting protein and kills germs.') },
          { id: 'pancreas', x: 214, y: 166, name: B('Pankreas (alvleier)', 'Pancreas'), info: B('Maak ensieme vir stysel, proteïen en vet en stuur dit na die dunderm.', 'Makes enzymes for starch, protein and fat and sends them to the small intestine.') },
          { id: 'small', x: 204, y: 232, name: B('Dunderm', 'Small intestine'), info: B('Ongeveer 6 m lank. Hier eindig vertering en word voedingstowwe in die bloed opgeneem.', 'About 6 m long. Here digestion finishes and nutrients are absorbed into the blood.') },
          { id: 'large', x: 146, y: 220, name: B('Dikderm', 'Large intestine'), info: B('Neem water op. Wat oorbly, word ontlasting en gaan deur die endeldarm en anus uit.', 'Absorbs water. What remains becomes faeces and leaves through the rectum and anus.') },
        ],
      },
    },
    {
      title: B('Mond, slukderm en maag', 'Mouth, gullet and stomach'),
      text: B(
        'In die mond maal die tande kos fyn en speeksel maak dit nat. Speeksel bevat die ensiem amilase, wat stysel in suikers verander. Kou ŉ stuk brood lank en dit begin soet smaak!\n\nDie slukderm stoot die kos met peristalse: golwe van spiersaamtrekkings. Dit werk selfs as jy onderstebo hang. Die maag knee die kos 2 tot 4 uur lank saam met maagsuur en die ensiem pepsien, wat proteïene verteer. Die suur dood kieme, en ŉ laag slym beskerm die maagwand.',
        'In the mouth the teeth grind food fine and saliva wets it. Saliva contains the enzyme amylase, which changes starch into sugars. Chew a piece of bread for long and it starts to taste sweet!\n\nThe gullet pushes the food with peristalsis: waves of muscle contractions. This works even when you hang upside down. The stomach churns the food for 2 to 4 hours with stomach acid and the enzyme pepsin, which digests proteins. The acid kills germs, and a layer of mucus protects the stomach wall.',
      ),
      pic: 'tooth',
    },
    {
      title: B('Ensieme en die dunderm', 'Enzymes and the small intestine'),
      text: B(
        'ŉ Ensiem is ŉ stof wat ŉ chemiese reaksie vinniger maak sonder dat dit opgebruik word. Elke ensiem werk op net een soort kos: amilase op stysel, proteases op proteïene (word aminosure) en lipase op vette (word vetsure en gliserol). Ensieme werk die beste by liggaamstemperatuur (omtrent 37 °C); te veel hitte vernietig hulle.\n\nIn die dunderm kom ensieme van die pankreas en gal van die lewer by. Gal is nie ŉ ensiem nie, maar maak vet in klein druppeltjies sodat lipase dit vinniger kan afbreek. Die dunderm se wand het miljoene vingervormige vilusse, wat die oppervlak groot maak sodat opgeloste voedingstowwe in die bloed opgeneem word.',
        'An enzyme is a substance that speeds up a chemical reaction without being used up. Each enzyme works on only one kind of food: amylase on starch, proteases on proteins (making amino acids) and lipase on fats (making fatty acids and glycerol). Enzymes work best at body temperature (about 37 °C); too much heat destroys them.\n\nIn the small intestine enzymes arrive from the pancreas and bile from the liver. Bile is not an enzyme, but it breaks fat into tiny droplets so that lipase can break it down faster. The wall of the small intestine has millions of finger-shaped villi, which make the surface large so that dissolved nutrients are absorbed into the blood.',
      ),
      pic: 'dna',
    },
    {
      title: B('Dikderm en afvoer', 'Large intestine and getting rid of waste'),
      text: B(
        'Wat nie verteer is nie, soos vesel uit plante, gaan in die dikderm. Daar word water en soute opgeneem. Nuttige bakterieë leef hier en maak sommige vitamiene. Die res word hard en vorm ontlasting, wat in die endeldarm gebêre en deur die anus uitgestoot word.\n\nDit heet egestie, nie uitskeiding nie: die ontlasting was nooit in die liggaam se selle nie. Uitskeiding is wanneer die selle self afval maak, soos CO₂ of ureum, en dit uitstoot. Vesel hou die kos aan die beweeg en help teen hardlywigheid.',
        'What was not digested, such as fibre from plants, goes into the large intestine. Water and salts are absorbed there. Helpful bacteria live here and make some vitamins. The rest becomes firm and forms faeces, which are stored in the rectum and pushed out through the anus.\n\nThis is called egestion, not excretion: the faeces were never inside the body\'s cells. Excretion is when cells themselves make waste, like CO₂ or urea, and remove it. Fibre keeps food moving and helps against constipation.',
      ),
      pic: 'broccoli',
    },
  ],
  asks: [
    k(1, ['Waar begin spysvertering?', 'Where does digestion begin?'], ['In die mond', 'In the mouth'], [['In die maag', 'In the stomach'], ['In die dunderm', 'In the small intestine'], ['In die dikderm', 'In the large intestine']], ['Kou en speeksel begin dadelik.', 'Chewing and saliva start at once.']),
    k(1, ['Watter orgaan het sterk suur wat kieme doodmaak?', 'Which organ has strong acid that kills germs?'], ['Die maag', 'The stomach'], [['Die lewer', 'The liver'], ['Die slukderm', 'The gullet'], ['Die dikderm', 'The large intestine']], ['Die suur help ook proteïene verteer.', 'The acid also helps digest proteins.']),
    k(1, ['Waar word voedingstowwe hoofsaaklik in die bloed opgeneem?', 'Where are nutrients mainly absorbed into the blood?'], ['In die dunderm', 'In the small intestine'], [['In die maagsappe', 'In the stomach juices'], ['In die mond en slukderm', 'In the mouth and gullet'], ['In die dikderm', 'In the large intestine']], ['Vilusse maak die oppervlak groot.', 'Villi make the surface large.']),
    k(1, ['Watter deel neem water uit die oorskot kos op?', 'Which part absorbs water from the leftover food?'], ['Die dikderm', 'The large intestine'], [['Die maagwand', 'The stomach wall'], ['Die lewer en galblaas', 'The liver and gall bladder'], ['Die slukderm (oesofagus)', 'The gullet (oesophagus)']], ['Wat oorbly word ontlasting.', 'What is left becomes faeces.']),
    k(2, ['Watter ensiem in speeksel begin stysel verteer?', 'Which enzyme in saliva starts digesting starch?'], ['Amilase', 'Amylase'], [['Gal', 'Bile'], ['Pepsien', 'Pepsin'], ['Maagsuur', 'Stomach acid']], ['Amilase verander stysel in suiker.', 'Amylase turns starch into sugar.']),
    k(2, ['Wat is peristalse?', 'What is peristalsis?'], ['Spiergolwe wat kos deur die buis aanstoot', 'Muscle waves that push food through the tube'], [['Die kou van kos met die tande in die mond', 'The chewing of food with the teeth in the mouth'], ['ŉ Ensiem in die maag wat proteïene verteer', 'An enzyme in the stomach that digests proteins'], ['Die geluid van die maag wanneer dit honger is', 'The sound of the stomach when it is hungry']], ['Dit werk selfs onderstebo.', 'It works even upside down.']),
    k(2, ['Wat maak die lewer wat met vet help?', 'What does the liver make that helps with fat?'], ['Gal', 'Bile'], [['Amilase', 'Amylase'], ['Maagsuur', 'Stomach acid'], ['Speeksel', 'Saliva']], ['Gal word in die galblaas gebêre.', 'Bile is stored in the gall bladder.']),
    k(2, ['Wat is ensieme?', 'What are enzymes?'], ['Stowwe wat reaksies in vertering vinniger maak', 'Substances that speed up reactions in digestion'], [['Klein spiere in die ingewande wat kos aanstoot', 'Tiny muscles in the intestines that push food along'], ['Bakterieë in die dikderm wat kos afbreek', 'Bacteria in the large intestine that break food down'], ['Vitamiene in kos wat die hele liggaam gesond hou', 'Vitamins in food that keep the whole body healthy']], ['Elke ensiem werk op een soort kos.', 'Each enzyme works on one kind of food.']),
    k(2, ['Hoekom moet kos verteer word?', 'Why must food be digested?'], ['Sodat kos klein genoeg is om in die bloed te kom', 'So that food is small enough to enter the blood'], [['Sodat die kos warm word voor dit in die bloed kom', 'So that the food gets warm before it gets into the blood'], ['Sodat die kos ŉ ander kleur en geur kry', 'So that the food gets a different colour and flavour'], ['Sodat die maag so gou moontlik weer leeg is', 'So that the stomach is empty again as soon as possible']], ['Groot stukke kan nie deur die ingewandwand nie.', 'Big pieces cannot pass through the gut wall.']),
    k(2, ['Stysel word deur vertering afgebreek tot ...', 'Starch is broken down by digestion into ...'], ['suikers (glukose)', 'sugars (glucose)'], [['aminosure en peptiede', 'amino acids and peptides'], ['vetsure en gliserol', 'fatty acids and glycerol'], ['vitamiene en minerale', 'vitamins and minerals']], ['Aminosure kom van proteïene, vetsure van vette.', 'Amino acids come from proteins, fatty acids from fats.']),
    k(3, ['Watter volgorde volg kos?', 'Which order does food follow?'], ['Mond, slukderm, maag, dunderm, dikderm', 'Mouth, gullet, stomach, small intestine, large intestine'], [['Mond, maag, slukderm, dunderm, dikderm', 'Mouth, stomach, gullet, small intestine, large intestine'], ['Mond, slukderm, dunderm, maag, dikderm', 'Mouth, gullet, small intestine, stomach, large intestine'], ['Mond, slukderm, maag, dikderm, dunderm', 'Mouth, gullet, stomach, large intestine, small intestine']], ['Die dunderm kom voor die dikderm.', 'The small intestine comes before the large one.']),
    k(3, ['Hoekom begin brood soet smaak as jy dit lank kou?', 'Why does bread start to taste sweet if you chew it for long?'], ['Amilase verander die stysel in suiker', 'Amylase turns starch into sugar'], [['Die brood trek suiker uit jou tande', 'The bread draws sugar from your teeth'], ['Die maagsuur loop terug in die mond', 'The stomach acid runs back into the mouth'], ['Die tong verander die brood in suiker', 'The tongue turns the bread into sugar']], ['Stysel is ŉ ketting van suiker.', 'Starch is a chain of sugars.']),
    k(3, ['Wat doen gal?', 'What does bile do?'], ['Dit breek vet in druppeltjies vir lipase', 'It breaks fat into droplets for lipase'], [['Dit verteer proteïene tot aminosure in die dunderm', 'It digests proteins into amino acids in the small intestine'], ['Dit dood kieme wat saam met die kos in die maag kom', 'It kills germs that arrive with the food in the stomach'], ['Dit neem water uit die kos op sodat dit droog word', 'It absorbs water from the food so that it dries']], ['Gal is geen ensiem nie.', 'Bile is not an enzyme.']),
    k(3, ['Hoekom verteer die maagsuur nie die maag self nie?', 'Why does the stomach acid not digest the stomach itself?'], ['ŉ Laag slym beskerm die wand', 'A layer of mucus protects the wall'], [['Die maag het geen spiere nie', 'The stomach has no muscles'], ['Die suur is net water', 'The acid is just water'], ['Die suur werk net in die dunderm', 'The acid works only in the small intestine']], ['Slym is ŉ skild.', 'Mucus is a shield.']),
    k(3, ['Waarom het die dunderm vilusse?', 'Why does the small intestine have villi?'], ['Om die oppervlak vir opname groot te maak', 'To make the surface large for absorption'], [['Om kos vinniger af te breek met sure en ensieme', 'To break down food faster with acids and enzymes'], ['Om gal te maak vir die vertering van vet', 'To make bile for the digestion of fat'], ['Om kieme uit die kos vas te vang', 'To catch germs from the food']], ['Meer oppervlak beteken meer voedingstowwe wat deurgaan.', 'More surface means more nutrients pass through.']),
    k(3, ['ŉ Persoon kan onderstebo kos sluk. Waarom?', 'A person can swallow food while upside down. Why?'], ['Spiere stoot die kos aan, nie swaartekrag nie', 'Muscles push the food along, not gravity'], [['Die kos is so lig dat dit nie val of terugloop nie', 'The food is so light that it neither falls nor runs back'], ['Die maag suig die kos soos ŉ drinkstrooi op', 'The stomach sucks the food up like a drinking straw'], ['Die slukderm is altyd vol water wat die kos dra', 'The gullet is always full of water that carries the food']], ['Peristalse werk in alle rigtings.', 'Peristalsis works in every direction.']),
    k(4, ['ŉ Man maak nie genoeg lipase nie. Watter kos sal hom die meeste pla?', 'A man does not make enough lipase. Which food will trouble him most?'], ['Gebraaide vetterige kos', 'Fried, fatty food'], [['Gekookte wit rys', 'Boiled white rice'], ['ŉ Gewone gebakte aartappel', 'A plain baked potato'], ['ŉ Glas vrugtesap', 'A glass of fruit juice']], ['Lipase verteer vette.', 'Lipase digests fats.']),
    k(4, ['Wat is die verskil tussen egestie en uitskeiding?', 'What is the difference between egestion and excretion?'], ['Egestie verwyder onverteerde kos, uitskeiding selafval', 'Egestion removes undigested food, excretion cell waste'], [['Hulle is dieselfde ding, net met twee verskillende name', 'They are the same thing, only with two different names'], ['Egestie is deur die vel; uitskeiding deur die mond uit', 'Egestion is through the skin; excretion is out through the mouth'], ['Egestie is net vir diere; uitskeiding is net vir plante', 'Egestion is only for animals; excretion is only for plants']], ['Ontlasting was nooit in die selle nie.', 'Faeces were never inside the cells.']),
    k(4, ['Kos bly 2 uur in die maag en 4 uur in die dunderm. ŉ Kind eet middagete om 12:00. Wanneer gaan dit in die dikderm in?', 'Food stays 2 hours in the stomach and 4 hours in the small intestine. A child eats lunch at 12:00. When does it enter the large intestine?'], ['Omtrent 18:00', 'About 18:00'], [['Omtrent 14:00', 'About 14:00'], ['Omtrent 16:00', 'About 16:00'], ['Omtrent 20:00', 'About 20:00']], ['12 + 2 + 4 = 18.', '12 + 2 + 4 = 18.']),
    k(4, ['Watter paar is korrek: ensiem, kos, produk?', 'Which set is correct: enzyme, food, product?'], ['Protease, proteïen, aminosure', 'Protease, protein, amino acids'], [['Amilase, vet, vetsure en gliserol', 'Amylase, fat, fatty acids and glycerol'], ['Lipase, stysel, suiker', 'Lipase, starch, sugar'], ['Protease, stysel, aminosure', 'Protease, starch, amino acids']], ['Elke ensiem pas by een kos.', 'Each enzyme fits one food.']),
    k(4, ['ŉ Operasie verwyder ŉ man se dikderm. Wat sal waarskynlik sy grootste probleem wees?', 'An operation removes a man\'s large intestine. What is likely to be his biggest problem?'], ['Te min water word opgeneem; ontlasting vloeibaar', 'Too little water is absorbed, so faeces are watery'], [['Hy kan nie meer proteïene verteer nie en word swak', 'He can no longer digest proteins and becomes weak'], ['Sy maag maak geen suur meer nie en kieme oorleef', 'His stomach makes no acid any more and germs survive'], ['Sy bloed kry geen suurstof meer uit die kos nie', 'His blood gets no oxygen from the food any more']], ['Die dikderm se taak is water-opname.', 'The large intestine\'s job is water absorption.']),
    k(5, ['Hoekom kan amilase nie proteïene verteer nie?', 'Why can amylase not digest proteins?'], ['Elke ensiem werk net op een soort stof', 'Each enzyme works on only one kind of substance'], [['Amilase is te warm vir proteïene by liggaamstemperatuur', 'Amylase is too hot for proteins at body temperature'], ['Proteïene is te klein vir enige ensiem om te sien', 'Proteins are too small for any enzyme to see'], ['Amilase word dadelik deur gal vernietig', 'Amylase is destroyed at once by bile']], ['Ensieme is spesifiek, soos ŉ sleutel in een slot.', 'Enzymes are specific, like a key in one lock.']),
    k(5, ['Amilase uit speeksel hou op werk in die maag. Wat is die beste verklaring?', 'Amylase from saliva stops working in the stomach. What is the best explanation?'], ['Sterk suur verander die toestande sodat dit ophou werk', 'Strong acid changes conditions so it stops working'], [['Die maag het nooit stysel van die mond af nie', 'The stomach never receives any starch from the mouth'], ['Pepsien in die maag drink die amilase heeltemal op', 'Pepsin in the stomach drinks up the amylase completely'], ['Amilase werk net terwyl jy slaap en nie wanneer jy eet nie', 'Amylase works only while you sleep and not when you eat']], ['Ensieme het die regte toestande nodig.', 'Enzymes need the right conditions.']),
    k(5, ['ŉ Toets: stysel + speeksel by 37 °C word in 5 min afgebreek, by 0 °C amper nie, by gekookte speeksel glad nie. Watter gevolgtrekking is reg?', 'A test: starch + saliva at 37 °C is broken down in 5 min, at 0 °C hardly, with boiled saliva not at all. Which conclusion is right?'], ['Ensieme werk die beste by liggaamswarmte; kook maak hulle dood', 'Enzymes work best at body temperature; boiling kills them'], [['Speeksel werk al hoe beter hoe warmer dit word, selfs by kookpunt', 'Saliva works better and better the hotter it gets, even at boiling point'], ['Ensieme het koue nodig om te werk en word warm doodgemaak', 'Enzymes need cold to work and are killed by warmth'], ['Stysel kan nie by 0 °C bestaan nie en verdwyn in die yskas', 'Starch cannot exist at 0 °C and vanishes in the fridge']], ['Koue maak die reaksie stadig; kook vernietig die ensiem.', 'Cold slows the reaction; boiling destroys the enzyme.']),
  ],
};

// ───────────────────────── Unit 11: nutrition ─────────────────────────

const PLATE_PARTS: Array<[number, string, string[]]> = [
  [36, '#a8d889', ['#e8573d', '#5fae4e', '#f5b335', '#7a4fa3']],
  [30, '#f6d97a', ['#fff3c0', '#e9c25a', '#fff3c0']],
  [17, '#e6a28a', ['#b6573f', '#f3e3b0', '#8a5a3a']],
  [12, '#d6eaf7', ['#ffffff', '#fff1a8']],
  [5, '#ffe9a0', ['#e8b923']],
];
const plateAngle = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [200 + r * Math.cos(a), 150 + r * Math.sin(a)] as const;
};
let plateStart = 0;
const PLATE = `<circle cx="200" cy="150" r="140" fill="#ffffff" stroke="#333" stroke-width="2.5"/>${PLATE_PARTS.map(([pct, col, dots]) => {
  const a0 = plateStart * 3.6;
  const a1 = (plateStart + pct) * 3.6;
  plateStart += pct;
  const [x0, y0] = plateAngle(a0, 118);
  const [x1, y1] = plateAngle(a1, 118);
  const mid = (a0 + a1) / 2;
  const items = dots
    .map((c, i) => {
      const [x, y] = plateAngle(mid + (i - (dots.length - 1) / 2) * (pct > 10 ? 14 : 0), 60 + (i % 2) * 28);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${pct > 10 ? 12 : 8}" fill="${c}" stroke="#333" stroke-width="1.5"/>`;
    })
    .join('');
  return `<path d="M200 150 L${x0.toFixed(1)} ${y0.toFixed(1)} A118 118 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${col}" stroke="#333" stroke-width="2"/>${items}`;
}).join('')}`;

const U11: Unit = {
  id: 'body-nutrition',
  title: B('Voeding', 'Nutrition'),
  blurb: B('Pap, spinasie, maas en pampoen – wat doen elke kossoort vir jou liggaam?', 'Pap, spinach, maas and pumpkin – what does each kind of food do for your body?'),
  pic: 'green-salad',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Nutrients in food' }, { grade: 6, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Nutrition' }],
  pages: [
    {
      title: B('Hoekom ons kos nodig het', 'Why we need food'),
      text: B(
        'Kos gee jou liggaam drie dinge: energie (om te beweeg, te dink en warm te bly), boustowwe (om te groei en seer plekke te herstel) en beskerming teen siekte. Die stowwe in kos heet voedingstowwe. Daar is sewe groepe: koolhidrate, proteïene, vette, vitamiene, minerale, vesel en water.\n\nEnergie in kos word in kilojoule (kJ) gemeet. Koolhidrate gee vinnige energie, proteïene bou en herstel, en vette is ŉ energiebron en ŉ voorraad.',
        'Food gives your body three things: energy (to move, think and stay warm), building materials (to grow and repair injuries) and protection against disease. The substances in food are called nutrients. There are seven groups: carbohydrates, proteins, fats, vitamins, minerals, fibre and water.\n\nThe energy in food is measured in kilojoules (kJ). Carbohydrates give quick energy, proteins build and repair, and fats are an energy source and a store.',
      ),
      pic: 'bread',
    },
    {
      title: B('Die kossoorte', 'The food groups'),
      text: B(
        'Suid-Afrika se kosgidse sê: eet baie groente en vrugte elke dag; maak styselagtige kos deel van die meeste maaltye (pap, rys, brood, aartappel); eet bone, lensies en ander peulgewasse gereeld; eet vleis, vis, hoender of eiers; drink melk, maas of jogurt; gebruik vet spaarsamig; en drink baie skoon water.\n\nDie bord toon hoeveel van elke groep ŉ gebalanseerde maaltyd ongeveer moet hê. Tik op die kolle om elke groep te leer ken.',
        'South Africa\'s food guidelines say: eat plenty of vegetables and fruit every day; make starchy foods part of most meals (pap, rice, bread, potato); eat beans, lentils and other legumes regularly; eat meat, fish, chicken or eggs; have milk, maas or yoghurt; use fat sparingly; and drink lots of clean water.\n\nThe plate shows roughly how much of each group a balanced meal should have. Tap the dots to get to know each group.',
      ),
      diagram: {
        svg: PLATE,
        parts: [
          { id: 'veg', x: 272, y: 116, name: B('Groente en vrugte', 'Vegetables and fruit'), info: B('Vitamiene, minerale en vesel. Eet verskillende kleure, soos spinasie, pampoen en lemoen.', 'Vitamins, minerals and fibre. Eat different colours, such as spinach, pumpkin and orange.') },
          { id: 'starch', x: 195, y: 232, name: B('Styselagtige kos', 'Starchy foods'), info: B('Pap, rys, brood en aartappels gee koolhidrate vir energie.', 'Pap, rice, bread and potatoes give carbohydrates for energy.') },
          { id: 'protein', x: 120, y: 155, name: B('Proteïenkos', 'Protein foods'), info: B('Vleis, vis, eiers, bone en lensies bou en herstel die liggaam.', 'Meat, fish, eggs, beans and lentils build and repair the body.') },
          { id: 'dairy', x: 149, y: 89, name: B('Suiwel', 'Dairy'), info: B('Melk, maas, jogurt en kaas gee kalsium vir bene en tande.', 'Milk, maas, yoghurt and cheese give calcium for bones and teeth.') },
          { id: 'fat', x: 184, y: 54, name: B('Vet en olie', 'Fats and oils'), info: B('ŉ Klein hoeveelheid is nodig; te veel is ongesond.', 'A small amount is needed; too much is unhealthy.') },
        ],
      },
    },
    {
      title: B('Vitamiene en minerale', 'Vitamins and minerals'),
      text: B(
        'Vitamiene en minerale het jy net in klein hoeveelhede nodig, maar sonder hulle word jy siek. Vitamien A (wortels, oranje patats) help die oë en vel. Vitamien C (suurlemoen, koejawel, soetrissie) help teen infeksie en maak wonde heel. Vitamien D (sonlig, vis) en die mineraal kalsium maak sterk bene. Yster (vleis, lewer, spinasie, bone) maak haemoglobien.\n\nSeevaarders het eeufeë gelede skeurbuik gekry omdat hulle geen vars vrugte gehad het nie. Dit is een rede waarom die VOC in 1652 ŉ groentetuin in Kaapstad aangelê het.',
        'You need vitamins and minerals only in small amounts, but without them you fall ill. Vitamin A (carrots, orange sweet potato) helps the eyes and skin. Vitamin C (lemon, guava, sweet peppers) helps against infection and heals wounds. Vitamin D (sunlight, fish) and the mineral calcium make strong bones. Iron (meat, liver, spinach, beans) makes haemoglobin.\n\nSailors long ago got scurvy because they had no fresh fruit. That is one reason why the VOC (Dutch East India Company) planted a vegetable garden in Cape Town in 1652.',
      ),
      pic: 'carrot',
      fun: B('Skeurbuik is veroorsaak deur ŉ tekort aan vitamien C; die tandvleise het bloei en wonde wou nie genees nie.', 'Scurvy was caused by a lack of vitamin C; gums bled and wounds would not heal.'),
    },
    {
      title: B('Water en vesel', 'Water and fibre'),
      text: B(
        'Omtrent 60% van jou liggaam is water. Bloed, sweet, speeksel en alle selle het water nodig, en baie chemiese reaksies gebeur in water. Jy verloor elke dag ongeveer 2,5 liter deur urine, sweet en asem; dit moet jy vervang met drank en kos. Jy kan weke sonder kos klaarkom, maar net ŉ paar dae sonder water.\n\nVesel kom uit plante (volgraan, groente, vrugte, bone). Ons kan dit nie verteer nie, en dit gee geen energie nie, maar dit hou kos in die ingewande aan die beweeg en help teen hardlywigheid.',
        'About 60% of your body is water. Blood, sweat, saliva and every cell need water, and many chemical reactions happen in water. Each day you lose about 2.5 litres through urine, sweat and breath; you must replace it with drinks and food. You can last weeks without food, but only a few days without water.\n\nFibre comes from plants (whole grains, vegetables, fruit, beans). We cannot digest it, and it gives no energy, but it keeps food moving through the gut and helps against constipation.',
      ),
      pic: 'droplet',
    },
    {
      title: B('Gebalanseerde dieet en etikette', 'A balanced diet and labels'),
      text: B(
        'ŉ Gebalanseerde dieet het die regte hoeveelhede van alle voedingstowwe. Te veel energie word as vet gestoor en kan tot oorgewig, tandbederf en tipe-2-diabetes lei. Te min kos of ŉ tekort aan sekere stowwe lei tot wanvoeding.\n\nPer gram gee vet 37 kJ, terwyl koolhidrate en proteïene elk omtrent 17 kJ gee. Op verpakkings staan bestanddele van die meeste na die minste. Jy kan met jodiumoplossing toets vir stysel: dit verander van bruin na blou-swart.',
        'A balanced diet has the right amounts of all the nutrients. Too much energy is stored as fat and can lead to overweight, tooth decay and type 2 diabetes. Too little food, or a lack of certain nutrients, leads to malnutrition.\n\nPer gram, fat gives 37 kJ, while carbohydrates and proteins give about 17 kJ each. On packaging the ingredients are listed from most to least. You can test for starch with iodine solution: it changes from brown to blue-black.',
      ),
      pic: 'cooked-rice',
    },
  ],
  asks: [
    k(1, ['Watter voedingstof is die hoofbron van vinnige energie?', 'Which nutrient is the main source of quick energy?'], ['Koolhidrate', 'Carbohydrates'], [['Vitamiene uit vrugte', 'Vitamins from fruit'], ['Minerale in sout', 'Minerals in salt'], ['Vesel uit plante', 'Fibre from plants']], ['Pap, rys en brood is ryk aan koolhidrate.', 'Pap, rice and bread are rich in carbohydrates.']),
    k(1, ['Watter voedingstof bou en herstel die liggaam?', 'Which nutrient builds and repairs the body?'], ['Proteïene', 'Proteins'], [['Koolhidrate', 'Carbohydrates'], ['Vesel', 'Fibre'], ['Water', 'Water']], ['Vleis, eiers en bone bevat proteïene.', 'Meat, eggs and beans contain proteins.']),
    k(1, ['Watter kos is ŉ goeie bron van proteïen?', 'Which food is a good source of protein?'], ['Eiers', 'Eggs'], [['Suiker', 'Sugar'], ['Koeldrank', 'Cool drink'], ['Lekkers', 'Sweets']], ['Eiers bou die liggaam.', 'Eggs build the body.'], 'egg'),
    k(1, ['Watter vitamien maak jou vel in sonlig?', 'Which vitamin does your skin make in sunlight?'], ['Vitamien D', 'Vitamin D'], [['Vitamien A', 'Vitamin A'], ['Vitamien C', 'Vitamin C'], ['Vitamien B', 'Vitamin B']], ['Dit help bene sterk te word.', 'It helps bones become strong.'], 'sun'),
    k(2, ['Watter mineraal is nodig vir sterk bene en tande?', 'Which mineral is needed for strong bones and teeth?'], ['Kalsium uit melk', 'Calcium from milk'], [['Yster uit rooivleis', 'Iron from red meat'], ['Natrium uit sout', 'Sodium from salt'], ['Jodium uit seekos', 'Iodine from seafood']], ['Melk, maas en kaas is ryk aan kalsium.', 'Milk, maas and cheese are rich in calcium.']),
    k(2, ['Waarvoor het die liggaam yster nodig?', 'What does the body need iron for?'], ['Om haemoglobien in bloed te maak', 'To make haemoglobin in blood'], [['Om bene sag en buigbaar te maak', 'To make bones soft and bendy'], ['Om vinnig energie te gee', 'To give you energy quickly'], ['Om sweet te maak wanneer jy warm kry', 'To make sweat when you are hot']], ['Haemoglobien dra suurstof.', 'Haemoglobin carries oxygen.']),
    k(2, ['Wat is vesel?', 'What is fibre?'], ['Plantdele wat ons nie verteer nie', 'Plant parts we cannot digest'], [['ŉ Soort vitamien wat in vrugte voorkom', 'A kind of vitamin found in fruit'], ['ŉ Soort vet wat in neute voorkom', 'A kind of fat found in nuts'], ['ŉ Proteïen wat in rooivleis voorkom', 'A protein found in red meat']], ['Dit hou kos in die ingewande aan die beweeg.', 'It keeps food moving through the gut.']),
    k(2, ['Watter kos is ryk aan vesel?', 'Which food is rich in fibre?'], ['Volgraanbrood en bone', 'Wholegrain bread and beans'], [['Botter, gebraaide eiers en kaas', 'Butter, fried eggs and cheese'], ['Wit suiker en harde lekkers', 'White sugar and boiled sweets'], ['Koeldrank en roomystoeters', 'Cool drink and ice cream cones']], ['Plantkos bevat vesel.', 'Plant foods contain fibre.']),
    k(2, ['Hoeveel van jou liggaam is omtrent water?', 'About how much of your body is water?'], ['Omtrent 60%', 'About 60%'], [['Omtrent 10%', 'About 10%'], ['Omtrent 25%', 'About 25%'], ['Omtrent 90%', 'About 90%']], ['Water is in alle selle en in die bloed.', 'Water is in all cells and in the blood.'], 'droplet'),
    k(2, ['Wat is die beste daaglikse drankie vir ŉ kind?', 'What is the best everyday drink for a child?'], ['Skoon water', 'Clean water'], [['Koeldrank', 'Cool drink'], ['Energiedrankie', 'Energy drink'], ['Tee met baie suiker', 'Tea with lots of sugar']], ['Water het geen suiker nie.', 'Water has no sugar.']),
    k(3, ['Hoekom het die VOC in 1652 ŉ groentetuin in Kaapstad aangelê?', 'Why did the VOC plant a vegetable garden in Cape Town in 1652?'], ['Om skeurbuik by seevaarders te voorkom', 'To prevent scurvy in the sailors'], [['Om gewasse te verbou om in Europa te verkoop', 'To grow crops to sell in Europe'], ['Om ŉ park vir die setlaars te maak', 'To make a park for the settlers'], ['Om te keer dat die grond wegspoel', 'To keep the soil from washing away']], ['Vars groente en vrugte bevat vitamien C.', 'Fresh vegetables and fruit contain vitamin C.']),
    k(3, ['Hoekom kan jy langer sonder kos as sonder water oorleef?', 'Why can you survive longer without food than without water?'], ['Selle het water nodig en verloor dit gedurig', 'Cells need water and the body keeps losing it'], [['Water bevat baie meer energie as enige soort kos', 'Water contains far more energy than any food does'], ['Die liggaam kan sy eie water uit vesel maak', 'The body can make its own water out of fibre'], ['Kos hou binne ŉ paar dae op om in die bloed te kom', 'Food stops entering the blood after a few days']], ['Die liggaam het vetvoorrade, maar nie waterreserwes nie.', 'The body has fat stores, but no water reserves.']),
    k(3, ['Wat beteken ŉ "gebalanseerde dieet"?', 'What does a "balanced diet" mean?'], ['Alle voedingstowwe in regte hoeveelhede', 'All nutrients in the right amounts'], [['Net groente en slaaie sonder vleis of vis eet', 'Eating only vegetables and salads, no meat'], ['Elke dag dieselfde gesonde kos eet', 'Eating the same healthy food every day'], ['Nooit enige soort vet of olie eet nie', 'Never eating any kind of fat or oil']], ['Te veel of te min van enige groep is nie goed nie.', 'Too much or too little of any group is not good.']),
    k(3, ['Watter kos help die meeste om bloedarmoede weens yster-tekort te voorkom?', 'Which food helps most to prevent anaemia caused by iron lack?'], ['Lewer en spinasie', 'Liver and spinach'], [['Botter en vars room', 'Butter and fresh cream'], ['Wit suiker en lekkers', 'White sugar and sweets'], ['Koeldrank en skyfies', 'Cool drink and chips']], ['Dit bevat yster vir haemoglobien.', 'They contain iron for haemoglobin.']),
    k(3, ['Waarom het die liggaam ŉ bietjie vet nodig?', 'Why does the body need a little fat?'], ['As energievoorraad en isolasie', 'As an energy store and insulation'], [['Om beter in die donker te kan sien', 'To help you see better in the dark'], ['Om kieme wat inkom te vernietig', 'To kill germs that enter the body'], ['Om bloed ná ŉ sny te laat stol', 'To make the blood clot after a cut']], ['Te veel vet is egter ongesond.', 'Too much fat is, however, unhealthy.']),
    k(3, ['ŉ Druppel jodium op brood word blou-swart. Wat wys dit?', 'A drop of iodine on bread turns blue-black. What does it show?'], ['Daar is stysel in die brood', 'There is starch in the bread'], [['Daar is proteïen in die brood', 'There is protein in the bread'], ['Daar is vet in die brood', 'There is fat in the bread'], ['Die brood is vars', 'The bread is fresh']], ['Jodium is ŉ toets vir stysel.', 'Iodine is a test for starch.']),
    k(4, ['ŉ Snoepie het 20 g koolhidrate, 5 g proteïen en 10 g vet. (Koolhidraat en proteïen 17 kJ/g, vet 37 kJ/g.) Hoeveel kJ is dit in totaal?', 'A snack has 20 g carbohydrate, 5 g protein and 10 g fat. (Carbohydrate and protein 17 kJ/g, fat 37 kJ/g.) How many kJ in total?'], ['795 kJ', '795 kJ'], [['340 kJ', '340 kJ'], ['455 kJ', '455 kJ'], ['1 295 kJ', '1 295 kJ']], ['20 × 17 = 340; 5 × 17 = 85; 10 × 37 = 370; totaal 795.', '20 × 17 = 340; 5 × 17 = 85; 10 × 37 = 370; total 795.']),
    k(4, ['Die bestanddele van ŉ ontbytgraan is: suiker, mielieskroot, sout, kleurstof. Wat is die grootste bestanddeel?', 'The ingredients of a breakfast cereal are: sugar, maize meal, salt, colouring. What is the largest ingredient?'], ['Suiker', 'Sugar'], [['Mielieskroot', 'Maize meal'], ['Sout', 'Salt'], ['Kleurstof', 'Colouring']], ['Bestanddele word van die meeste na die minste gelys.', 'Ingredients are listed from most to least.']),
    k(4, ['ŉ Leerder eet elke dag net pap met suiker. Watter toevoeging maak die maaltyd die meeste gebalanseerd?', 'A learner eats only pap with sugar every day. Which addition makes the meal most balanced?'], ['ŉ Porsie bone en spinasie', 'A serving of beans and spinach'], [['ŉ Tweede groot bord pap', 'A second big plate of pap'], ['ŉ Groot koeldrank en ŉ koekie', 'A large cool drink and a biscuit'], ['Ekstra suiker en stroop bo-oor', 'Extra sugar and syrup on top']], ['Dit voeg proteïen, vitamiene, minerale en vesel by.', 'It adds protein, vitamins, minerals and fibre.']),
    k(4, ['Per 100 g bevat koejawel 230 mg vitamien C, appel 5 mg, brood 0 mg en melk 1 mg. Watter kos sal skeurbuik die beste voorkom?', 'Per 100 g, guava contains 230 mg vitamin C, apple 5 mg, bread 0 mg and milk 1 mg. Which food will prevent scurvy best?'], ['Koejawel', 'Guava'], [['Die appel', 'The apple'], ['Die brood', 'The bread'], ['Die melk', 'The milk']], ['Skeurbuik kom van ŉ tekort aan vitamien C.', 'Scurvy comes from a lack of vitamin C.'], 'pear'),
    k(4, ['Jy verloor 2,5 liter water per dag en kos gee omtrent 1 liter. Hoeveel moet jy ongeveer drink?', 'You lose 2.5 litres of water a day and food provides about 1 litre. About how much must you drink?'], ['Omtrent 1,5 liter', 'About 1.5 litres'], [['Omtrent 0,5 liter', 'About 0.5 litres'], ['Omtrent 2,5 liter', 'About 2.5 litres'], ['Omtrent 3,5 liter', 'About 3.5 litres']], ['2,5 − 1 = 1,5.', '2.5 − 1 = 1.5.']),
    k(5, ['Mpho sê: "Vitamiene gee my energie." Wat is reg?', 'Mpho says: "Vitamins give me energy." What is right?'], ['Vitamiene gee geen energie, maar help die liggaam', 'Vitamins give no energy but help the body work'], [['Vitamiene gee nog meer energie as wat vet gee', 'Vitamins give even more energy than fat does'], ['Vitamiene is net vir plante nodig, nie vir mense nie', 'Vitamins are only needed by plants, not people'], ['Vitamiene kan die water wat jy drink vervang', 'Vitamins can replace the water you drink']], ['Energie kom van koolhidrate, vette en proteïene.', 'Energy comes from carbohydrates, fats and proteins.']),
    k(5, ['Vesel word nie verteer of opgeneem nie en gee geen energie nie. Waarom is dit tog belangrik?', 'Fibre is not digested or absorbed and gives no energy. Why is it nevertheless important?'], ['Dit hou kos in die derm beweeg', 'It keeps food moving through the gut'], [['Dit word in die bloed in suurstof omgesit', 'It is turned into oxygen in the blood'], ['Dit maak die bene hard en sterk', 'It makes the bones hard and strong'], ['Dit maak die maagsuur baie sterker', 'It makes the stomach acid much stronger']], ['Sonder vesel raak ontlasting hard en stadig.', 'Without fibre, faeces become hard and slow.']),
    k(5, ['ŉ Dieetkundige sê: 30% van 8 000 kJ per dag mag uit vet kom. Hoeveel gram vet is dit (37 kJ/g)?', 'A dietitian says 30% of 8 000 kJ a day may come from fat. How many grams of fat is that (37 kJ/g)?'], ['Omtrent 65 g', 'About 65 g'], [['Omtrent 24 g', 'About 24 g'], ['Omtrent 240 g', 'About 240 g'], ['Omtrent 650 g', 'About 650 g']], ['30% van 8 000 = 2 400 kJ; 2 400 ÷ 37 ≈ 65 g.', '30% of 8 000 = 2 400 kJ; 2 400 ÷ 37 ≈ 65 g.']),
  ],
};

// ───────────────────────── Unit 12: teeth and oral health ─────────────────────────

const TEETH = `
<rect x="0" y="150" width="400" height="150" fill="#f6b6bd"/>
<g stroke="#333" stroke-width="2.2" stroke-linejoin="round">
<path d="M52 150 Q70 275 94 150Z" fill="#f1dca8"/>
<path d="M142 150 Q165 290 190 150Z" fill="#f1dca8"/>
<path d="M232 150 Q244 245 256 150Z M260 150 Q272 245 284 150Z" fill="#f1dca8"/>
<path d="M322 150 Q330 250 342 150Z M352 150 Q366 250 378 150Z" fill="#f1dca8"/>
<path d="M44 150 L48 78 Q70 66 92 78 L98 150Z" fill="#fffdf2"/>
<path d="M134 150 L140 100 L166 34 L192 100 L198 150Z" fill="#fffdf2"/>
<path d="M226 150 L228 92 L244 70 L258 90 L272 70 L288 92 L290 150Z" fill="#fffdf2"/>
<path d="M316 150 L318 98 L332 80 L348 98 L364 80 L382 98 L384 150Z" fill="#fffdf2"/>
</g>
<path d="M0 150 C30 140 40 152 100 148 C140 140 200 154 300 148 C340 146 370 152 400 146" fill="none" stroke="#e08a95" stroke-width="5"/>`;

const TOOTH = `
<path d="M0 196 H400 V300 H0Z" fill="#efe1c6"/>
<g fill="#cfb98e"><circle cx="40" cy="240" r="3"/><circle cx="70" cy="270" r="3"/><circle cx="340" cy="250" r="3"/><circle cx="360" cy="280" r="3"/><circle cx="300" cy="230" r="3"/></g>
<path d="M0 136 C60 126 118 134 140 148 L148 200 H0Z" fill="#f6b6bd" stroke="#333" stroke-width="2"/>
<path d="M400 136 C340 126 282 134 260 148 L252 200 H400Z" fill="#f6b6bd" stroke="#333" stroke-width="2"/>
<path d="M130 148 H270 V200 H130Z" fill="#f6b6bd"/>
<path d="M128 62 C126 28 172 20 186 38 C196 44 204 44 214 38 C228 20 274 28 272 62 C276 100 266 130 262 160 C258 210 250 262 234 272 C222 274 218 232 208 184 L192 184 C182 232 178 274 166 272 C150 262 142 210 138 160 C134 130 124 100 128 62Z" fill="#f3dc9b" stroke="#333" stroke-width="2.5"/>
<path d="M138 150 C134 128 124 100 128 62 C126 28 172 20 186 38 C196 44 204 44 214 38 C228 20 274 28 272 62 C276 100 266 128 262 150" fill="none" stroke="#333" stroke-width="15" stroke-linejoin="round"/>
<path d="M138 150 C134 128 124 100 128 62 C126 28 172 20 186 38 C196 44 204 44 214 38 C228 20 274 28 272 62 C276 100 266 128 262 150" fill="none" stroke="#e6f3fb" stroke-width="11" stroke-linejoin="round"/>
<path d="M160 74 C172 64 190 74 200 76 C210 74 228 64 240 74 C246 104 240 134 232 164 C230 214 226 252 218 258 C212 252 210 204 204 176 L196 176 C190 204 188 252 182 258 C174 252 170 214 168 164 C160 134 154 104 160 74Z" fill="#f0908f" stroke="#333" stroke-width="1.8"/>
<path d="M182 258 V296 M218 258 V296" stroke="#d9a400" stroke-width="3" fill="none"/><path d="M178 260 V294 M222 260 V294" stroke="#c0392b" stroke-width="2.5" fill="none"/>`;

const U12: Unit = {
  id: 'body-teeth',
  title: B('Tande en mondgesondheid', 'Teeth and oral health'),
  blurb: B('Die hardste stof in jou liggaam – en die klein bakterieë wat dit wil opeet.', 'The hardest substance in your body – and the tiny bacteria that want to eat it.'),
  pic: 'tooth',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Nutrition (diet-related disease: tooth decay)' }],
  pages: [
    {
      title: B('Tande vir elke werk', 'A tooth for every job'),
      text: B(
        'Tande breek kos in klein stukkies (meganiese vertering), help jou praat en gee jou gesig vorm. Daar is vier soorte: snytande (om af te byt), hoektande (om te skeur), voorkiestande en kiestande (om te maal en te vergruis).\n\nŉ Kind het 20 melktande: 8 snytande, 4 hoektande en 8 kiestande. Vanaf ongeveer ses jaar val hulle uit. ŉ Volwassene het 32 blywende tande: 8 snytande, 4 hoektande, 8 voorkiestande en 12 kiestande (insluitend 4 wysheidstande). Voorkiestande vervang die melkkiestande; die 12 kiestande is heeltemal nuut.',
        'Teeth break food into small pieces (mechanical digestion), help you speak and give your face its shape. There are four kinds: incisors (to bite off), canines (to tear), premolars and molars (to grind and crush).\n\nA child has 20 milk teeth: 8 incisors, 4 canines and 8 molars. From about six years they fall out. An adult has 32 permanent teeth: 8 incisors, 4 canines, 8 premolars and 12 molars (including 4 wisdom teeth). Premolars replace the milk molars; the 12 molars are completely new.',
      ),
      diagram: {
        svg: TEETH,
        parts: [
          { id: 'incisor', x: 70, y: 112, name: B('Snytand', 'Incisor'), info: B('Plat, skerp rand soos ŉ beitel om kos af te byt.', 'A flat, sharp edge like a chisel to bite off food.') },
          { id: 'canine', x: 166, y: 100, name: B('Hoektand', 'Canine'), info: B('Puntig om kos te skeur. By vleisvreters is dit groot.', 'Pointed, to tear food. In meat-eaters they are large.') },
          { id: 'premolar', x: 258, y: 118, name: B('Voorkiestand', 'Premolar'), info: B('Twee knobbels om kos te vergruis.', 'Two bumps for crushing food.') },
          { id: 'molar', x: 350, y: 118, name: B('Kiestand', 'Molar'), info: B('Breed met vier of meer knobbels en twee of drie wortels. Dit maal kos fyn.', 'Broad with four or more bumps and two or three roots. It grinds food fine.') },
        ],
      },
    },
    {
      title: B('Binne-in ŉ tand', 'Inside a tooth'),
      text: B(
        'Die kroon is die deel wat jy sien. Die buitenste laag is glasuur (emalje), die hardste stof in die liggaam. Dit bestaan uit minerale, het geen lewende selle nie en kan homself nie herstel nie. Onder die glasuur is dentien, effens sagter en soos been. In die middel is die pulpa, met bloedvate en senuwees.\n\nDie wortel sit in die kakebeen, vasgemaak deur ŉ dun laag sement. Die tandvleis omring die tand se nek.',
        'The crown is the part you see. The outer layer is enamel, the hardest substance in the body. It is made of minerals, has no living cells and cannot repair itself. Under the enamel is dentine, slightly softer and like bone. In the middle is the pulp, with blood vessels and nerves.\n\nThe root sits in the jawbone, held by a thin layer of cementum. The gum surrounds the neck of the tooth.',
      ),
      diagram: {
        svg: TOOTH,
        parts: [
          { id: 'enamel', x: 131, y: 92, name: B('Glasuur (emalje)', 'Enamel'), info: B('Die hardste stof in die liggaam. Geen lewende selle nie, dus geen herstel nie.', 'The hardest substance in the body. No living cells, so no repair.') },
          { id: 'dentine', x: 148, y: 118, name: B('Dentien', 'Dentine'), info: B('Geel, beenagtige laag onder die glasuur. Dit het fyn buisies tot by die pulpa.', 'The yellowish, bone-like layer under the enamel. It has tiny tubes leading to the pulp.') },
          { id: 'pulp', x: 200, y: 112, name: B('Pulpa', 'Pulp'), info: B('Sagte middel met bloedvate en senuwees. Hier voel jy tandpyn.', 'Soft centre with blood vessels and nerves. This is where toothache is felt.') },
          { id: 'gum', x: 72, y: 168, name: B('Tandvleis', 'Gum'), info: B('Taai, pienk weefsel wat die tand se nek omring en beskerm.', 'Tough, pink tissue that surrounds and protects the tooth\'s neck.') },
          { id: 'root', x: 237, y: 238, name: B('Wortel', 'Root'), info: B('Anker die tand in die kakebeen met ŉ laag sement.', 'Anchors the tooth in the jawbone with a layer of cementum.') },
          { id: 'bone', x: 80, y: 250, name: B('Kakebeen', 'Jawbone'), info: B('Been wat die wortels vashou.', 'The bone that holds the roots.') },
          { id: 'nerve', x: 200, y: 285, name: B('Senuwee en bloedvate', 'Nerve and blood vessels'), info: B('Kom deur die worteltop in en bring bloed en voel pyn.', 'Enter through the root tip, bring blood and feel pain.') },
        ],
      },
    },
    {
      title: B('Hoe tande bederf', 'How teeth decay'),
      text: B(
        'Op jou tande vorm daar aanhoudend tandplaak, ŉ taai laag bakterieë. Wanneer jy iets soets eet of drink, voed die bakterieë op die suiker en maak suur. Die suur los die glasuur stadig op. Na elke suiker-aanval duur die suur ongeveer 20 tot 30 minute. Koeldrank is ook self suur.\n\nEers kom ŉ gaatjie in die glasuur, dan in die dentien, en as dit die pulpa bereik, kry jy tandpyn. Plaak langs die tandvleis veroorsaak vleisontsteking: die vleis swel en bloei.',
        'On your teeth a sticky layer of bacteria, plaque, forms all the time. When you eat or drink something sweet, the bacteria feed on the sugar and make acid. The acid slowly dissolves the enamel. After each sugar attack the acid lasts about 20 to 30 minutes. Cool drinks are also acidic themselves.\n\nFirst a hole forms in the enamel, then in the dentine, and when it reaches the pulp you get toothache. Plaque along the gum causes gum disease: the gums swell and bleed.',
      ),
      pic: 'microbe',
    },
    {
      title: B('Sorg vir jou tande', 'Looking after your teeth'),
      text: B(
        'Borsel twee keer per dag twee minute lank met fluoriedtandepasta. Fluoried maak glasuur sterker. Gebruik tandesy vir die ruimtes tussen tande. Borsel ook die kiestande goed, want hulle het diep groewe waar kos en plaak wegkruip.\n\nEet minder soet goed, veral nie dwarsdeur die dag nie, want elke keer begin ŉ nuwe suur-aanval. Drink water. Gaan een of twee keer per jaar na die tandarts. Pas ook melktande op: hulle hou plek oop vir die blywende tande, en as een te vroeg verlore gaan, kan die ander tande skeef groei.',
        'Brush twice a day for two minutes with fluoride toothpaste. Fluoride makes enamel stronger. Use floss for the spaces between teeth. Also brush the molars well, because they have deep grooves where food and plaque hide.\n\nEat fewer sweet things, and especially not all through the day, because each time a new acid attack begins. Drink water. Visit the dentist once or twice a year. Look after milk teeth too: they keep space open for the permanent teeth, and if one is lost too early, the other teeth can grow crooked.',
      ),
      pic: 'toothbrush',
      fun: B('ŉ Olifant se slagtande is eintlik baie lang snytande! In die Krugerwildtuin kan jy sien hoe hulle dit gebruik om wortels uit te grawe.', 'An elephant\'s tusks are really very long incisors! In the Kruger National Park you can see them use them to dig up roots.'),
    },
  ],
  asks: [
    k(1, ['Wat is die harde buitenste laag van ŉ tand?', 'What is the hard outer layer of a tooth?'], ['Glasuur', 'Enamel'], [['Dentienlaag', 'Dentine layer'], ['Pulpaholte', 'Pulp cavity'], ['Die tandvleis', 'The gum']], ['Dit is die hardste stof in die liggaam.', 'It is the hardest substance in the body.']),
    k(1, ['Hoeveel melktande het ŉ kind?', 'How many milk teeth does a child have?'], ['20', '20'], [['16', '16'], ['28', '28'], ['32', '32']], ['Volwassenes het 32 blywende tande.', 'Adults have 32 permanent teeth.']),
    k(1, ['Watter tande byt kos af?', 'Which teeth bite food off?'], ['Snytande', 'Incisors'], [['Hoektande', 'Canines'], ['Voorkiestande', 'Premolars'], ['Kiestande', 'Molars']], ['Hulle het ŉ plat, skerp rand.', 'They have a flat, sharp edge.']),
    k(1, ['Wat help om tandbederf te voorkom?', 'What helps to prevent tooth decay?'], ['Borsel met fluoriedpasta', 'Brushing with fluoride paste'], [['Heeldag stadig koeldrank sluk', 'Sipping cool drink all day long'], ['Harde ysblokkies daagliks kou', 'Chewing hard ice cubes daily'], ['Net een keer per week borsel', 'Brushing only once a week']], ['Fluoried maak glasuur sterker.', 'Fluoride makes enamel stronger.'], 'toothbrush'),
    k(2, ['Watter deel van die tand het bloedvate en senuwees?', 'Which part of the tooth has blood vessels and nerves?'], ['Die pulpa', 'The pulp'], [['Die glasuur', 'The enamel'], ['Die dentien', 'The dentine'], ['Die tandvleis', 'The gum']], ['Daarom is dit pynlik as bederf die pulpa bereik.', 'That is why it hurts when decay reaches the pulp.']),
    k(2, ['Hoeveel blywende tande het ŉ volwassene gewoonlik?', 'How many permanent teeth does an adult usually have?'], ['32', '32'], [['20', '20'], ['24', '24'], ['36', '36']], ['Dit sluit 4 wysheidstande in.', 'This includes 4 wisdom teeth.']),
    k(2, ['Watter tande skeur kos?', 'Which teeth tear food?'], ['Hoektande', 'Canines'], [['Snytande', 'Incisors'], ['Kiestande', 'Molars'], ['Wysheidstande', 'Wisdom teeth']], ['Hoektande is puntig.', 'Canines are pointed.']),
    k(2, ['Wat is tandplaak?', 'What is plaque?'], ['ŉ Taai laag bakterieë op tande', 'A sticky film of bacteria on teeth'], [['ŉ Harde laag ekstra emalje op tande', 'A hard layer of extra enamel on teeth'], ['ŉ Soort vitamien wat tande nodig het', 'A kind of vitamin that teeth need'], ['Speeksel wat op die tande droog geword het', 'Saliva that has dried on the teeth']], ['Dit moet elke dag verwyder word.', 'It must be removed every day.']),
    k(2, ['Wat maak die bakterieë van suiker?', 'What do the bacteria make from sugar?'], ['Suur', 'Acid'], [['Meer glasuur', 'More enamel'], ['Kalsium', 'Calcium'], ['Speeksel', 'Saliva']], ['Die suur los glasuur op.', 'The acid dissolves enamel.']),
    k(2, ['Wat doen kiestande?', 'What do molars do?'], ['Hulle maal en vergruis kos', 'They grind and crush food'], [['Hulle skeur vleis in repe', 'They tear meat into strips'], ['Hulle byt kos vooraan af', 'They bite food off at the front'], ['Hulle maak speeksel vir die mond', 'They make saliva for the mouth']], ['Hulle is breed met knobbels.', 'They are broad with bumps.']),
    k(3, ['Hoekom kan glasuur nie homself herstel nie?', 'Why can enamel not repair itself?'], ['Dit het geen lewende selle nie', 'It has no living cells'], [['Dit is te sag', 'It is too soft'], ['Dit het te veel bloedvate', 'It has too many blood vessels'], ['Dit word deur die tandvleis gevreet', 'It is eaten by the gum']], ['Net lewende selle kan nuwe weefsel maak.', 'Only living cells can make new tissue.']),
    k(3, ['Waarom voel jy tandpyn as bederf by die pulpa uitkom?', 'Why do you feel toothache when decay reaches the pulp?'], ['Die pulpa bevat senuwees', 'The pulp contains nerves'], [['Die pulpa is van been gemaak', 'The pulp is made of bone'], ['Die glasuur trek saam en bars', 'The enamel contracts and cracks'], ['Die tandvleis skeur om die tand', 'The gum tears around the tooth']], ['Senuwees stuur die pyn-boodskap na die brein.', 'Nerves send the pain message to the brain.']),
    k(3, ['Hoekom is koeldrank sleg vir tande?', 'Why are cool drinks bad for teeth?'], ['Dit bevat suiker en is self suur', 'They contain sugar and are acidic'], [['Dit maak tande so koud dat hulle bars', 'They make teeth so cold that they crack'], ['Dit hou plaak weg deur dit af te spoel', 'They keep plaque away by washing it off'], ['Dit maak glasuur dikker en sterker', 'They make enamel thicker and stronger']], ['Suur los glasuur op.', 'Acid dissolves enamel.']),
    k(3, ['ŉ Olifant se slagtande is eintlik baie lang ...', 'An elephant\'s tusks are actually very long ...'], ['snytande', 'incisors'], [['hoektande', 'canines'], ['kiestande', 'molars'], ['voorkiestande', 'premolars']], ['Hulle is verlengde snytande.', 'They are elongated incisors.'], 'elephant'),
    k(3, ['Wat doen fluoried?', 'What does fluoride do?'], ['Dit maak glasuur suurbestand', 'It makes enamel resist acid'], [['Dit laat die bakterieë vetter groei', 'It makes the bacteria grow fatter'], ['Dit maak tande witter maar sagter', 'It makes teeth whiter but softer'], ['Dit vervang die pulpa met been', 'It replaces the pulp with bone']], ['Fluoried word in tandepasta gebruik.', 'Fluoride is used in toothpaste.']),
    k(3, ['In watter volgorde versprei tandbederf?', 'In which order does decay spread through a tooth?'], ['Glasuur, dentien, pulpa', 'Enamel, dentine, pulp'], [['Pulpa, dentien, glasuur', 'Pulp, dentine, enamel'], ['Dentien, glasuur, pulpa', 'Dentine, enamel, pulp'], ['Glasuur, pulpa, dentien', 'Enamel, pulp, dentine']], ['Dit werk van buite na binne.', 'It works from the outside in.']),
    k(4, ['Hoekom is dit erger om ŉ soet drankie ŉ uur lank te sluk as om dit vinnig te drink?', 'Why is it worse to sip a sweet drink over an hour than to drink it quickly?'], ['Elke sluk begin ŉ suuraanval van 20–30 min', 'Each sip restarts a 20–30 min acid attack'], [['Stadige drink maak die suiker baie sterker', 'Slow drinking makes the sugar much stronger'], ['Die drankie word warm en skaad die glasuur', 'The drink gets warm and harms the enamel'], ['Speeksel maak meer suur as jy stadig drink', 'Saliva makes more acid when you sip slowly']], ['Die tande bly lank in suur.', 'The teeth stay in acid for a long time.']),
    k(4, ['Hoeveel permanente tande het geen melktand wat hulle vervang nie?', 'How many permanent teeth have no milk tooth that they replace?'], ['12 (die kiestande)', '12 (the molars)'], [['8 (die snytande)', '8 (the incisors)'], ['20 (die melktande)', '20 (the milk teeth)'], ['4 (die hoektande)', '4 (the canines)']], ['32 − 20 = 12.', '32 − 20 = 12.']),
    k(4, ['ŉ Koei het breë, plat kiestande en geen hoektande nie. Wat wys dit?', 'A cow has wide, flat molars and no canines. What does this show?'], ['Dit maal plantkos soos gras', 'It grinds plant food like grass'], [['Dit skeur vleis en breek bene', 'It tears meat and crushes bones'], ['Dit eet net sagte kos soos vrugte', 'It eats only soft food like fruit'], ['Dit sluk sy kos heel en ongekou', 'It swallows its food whole, unchewed']], ['Plat kiestande is vir maal; hoektande vir skeur.', 'Flat molars are for grinding; canines for tearing.'], 'cow'),
    k(4, ['Jy borsel twee keer per dag twee minute lank. Hoeveel uur is dit ongeveer in ŉ jaar?', 'You brush twice a day for two minutes. About how many hours is that in a year?'], ['Omtrent 24 uur', 'About 24 hours'], [['Omtrent 4 uur', 'About 4 hours'], ['Omtrent 240 uur', 'About 240 hours'], ['Omtrent 2,4 uur', 'About 2.4 hours']], ['4 × 365 = 1 460 minute ≈ 24 uur.', '4 × 365 = 1 460 minutes ≈ 24 hours.']),
    k(4, ['Waarom bederf kiestande dikwels die eerste?', 'Why do molars often decay first?'], ['Hulle diep groewe vang kos en plaak vas', 'Their deep grooves trap food and plaque'], [['Hulle het glad geen glasuur om hulle te beskerm nie', 'They have no enamel at all to protect them'], ['Hulle is die kleinste tande in die hele mond', 'They are the smallest teeth in the whole mouth'], ['Hulle het geen wortels om hulle vas te hou nie', 'They have no roots to keep them firmly in place']], ['Daarom borsel jy hulle noukeurig.', 'That is why you brush them carefully.']),
    k(5, ['Kind A eet 3 lekkers by maaltye. Kind B suig 6 lekkers deur die middag. As elke inname 30 minute suur-aanval gee, hoe vergelyk hul tande?', 'Child A eats 3 sweets at meals. Child B sucks 6 sweets through the afternoon. If each intake gives a 30-minute acid attack, how do their teeth compare?'], ['B se tande is 180 min in suur, A s\'n 90 min', 'B\'s teeth spend 180 min in acid and A\'s 90 min'], [['Albei se tande is altesaam 90 minute in suur', 'Both teeth spend 90 minutes in acid in total'], ['A se tande is 180 minute in suur, B s\'n net 90', 'A\'s teeth spend 180 minutes, B\'s only 90 minutes'], ['Albei se tande is altesaam net 30 minute in suur', 'Both teeth spend only 30 minutes in acid in total']], ['3 × 30 = 90; 6 × 30 = 180.', '3 × 30 = 90; 6 × 30 = 180.']),
    k(5, ['ŉ Gebreekte been genees, maar ŉ afgebreekte stuk glasuur groei nie terug nie. Wat is die beste rede?', 'A broken bone heals but a chipped piece of enamel does not grow back. What is the best reason?'], ['Been het lewende selle; glasuur nie', 'Bone has living cells; enamel does not'], [['Glasuur is sagter as been en slyt weg', 'Enamel is softer than bone and wears away'], ['Been bevat geen kalsium nie, dus genees dit', 'Bone contains no calcium, so it mends'], ['Tande het geen minerale nie, net sagte weefsel', 'Teeth have no minerals, only soft tissue']], ['Herstel verg lewende selle.', 'Repair needs living cells.']),
    k(5, ['ŉ Kind van ses verloor ŉ melktand te vroeg weens bederf. Watter probleem kan volg?', 'A six-year-old loses a milk tooth too early because of decay. What problem may follow?'], ['Tande skuif in die gaping en verdring die nuwe tand', 'Teeth drift into the gap and crowd the new tooth'], [['Die blywende tand groei vinniger en sterker', 'The permanent tooth grows faster and stronger'], ['Die kakebeen verdwyn stadig op daardie plek', 'The jawbone slowly disappears at that spot'], ['Die ander tande kry meer glasuur om dit goed te maak', 'The other teeth get more enamel to make up for it']], ['Melktande bewaar die spasie.', 'Milk teeth save the space.']),
  ],
};

// ───────────────────────── Unit 13: the brain and nervous system ─────────────────────────

const NEURON = `
<g stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"><path d="M68 140 L32 112 M46 120 L30 94 M46 120 L20 128 M66 162 L32 190 M48 177 L22 172 M48 177 L34 206 M82 122 L72 92 M72 94 L58 76"/></g>
<path d="M126 150 H334" stroke="#333" stroke-width="9" stroke-linecap="round"/><path d="M126 150 H334" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round"/>
<g fill="#fff3c4" stroke="#333" stroke-width="2.2"><rect x="146" y="134" width="46" height="32" rx="14"/><rect x="200" y="134" width="46" height="32" rx="14"/><rect x="254" y="134" width="46" height="32" rx="14"/></g>
<circle cx="94" cy="150" r="34" fill="#ffd9a0" stroke="#333" stroke-width="2.5"/>
<circle cx="94" cy="150" r="13" fill="#8e6fd1" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"><path d="M332 150 L356 124 M332 150 L360 150 M332 150 L356 176"/></g>
<g fill="#ffd9a0" stroke="#333" stroke-width="2"><circle cx="358" cy="122" r="8"/><circle cx="364" cy="150" r="8"/><circle cx="358" cy="178" r="8"/></g>
<path d="M386 90 C376 120 376 180 386 210 L400 210 L400 90Z" fill="#c9e4f7" stroke="#333" stroke-width="2.2"/>`;

const BRAIN = `
<defs><clipPath id="brainclip"><path d="M88 150 C66 82 130 30 200 30 C282 30 332 80 322 140 C320 172 300 186 270 190 L150 190 C118 190 94 176 88 150Z"/></clipPath></defs>
<path d="M208 184 C210 220 214 250 216 264 L248 264 C246 240 246 210 250 190Z" fill="#f5d18a" stroke="#333" stroke-width="2.5"/>
${tube('M232 262 V298', 24, '#f0e2a0')}
<ellipse cx="282" cy="206" rx="54" ry="30" fill="#c9b6e8" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke="#9a82c9" stroke-width="2"><path d="M242 200 Q282 190 322 200 M238 210 Q282 200 328 210 M246 220 Q282 212 318 220"/></g>
<g clip-path="url(#brainclip)">
<polygon points="0,0 205,0 195,125 100,150 0,150" fill="#f9c5cf"/>
<polygon points="205,0 285,0 278,128 195,125" fill="#fbe0a8"/>
<polygon points="285,0 400,0 400,250 262,250 262,190 278,128" fill="#bcd6f3"/>
<polygon points="0,150 100,150 195,125 278,128 262,250 0,250" fill="#bfe3c6"/>
<g fill="none" stroke="#b0788a" stroke-width="2"><path d="M120 60 Q150 50 170 70 M110 100 Q140 90 165 105 M150 40 Q170 45 185 60"/><path d="M225 50 Q250 45 268 62 M222 90 Q248 80 270 95"/><path d="M300 60 Q315 75 305 95 M296 110 Q310 120 316 135"/><path d="M110 165 Q150 150 190 165 M200 168 Q240 155 265 170"/></g>
</g>
<path d="M88 150 C66 82 130 30 200 30 C282 30 332 80 322 140 C320 172 300 186 270 190 L150 190 C118 190 94 176 88 150Z" fill="none" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="2.5" fill="none"><path d="M205 31 L195 125"/><path d="M100 150 L195 125 L278 128"/><path d="M283 41 L278 128 L262 190"/></g>`;

const U13: Unit = {
  id: 'body-brain',
  title: B('Die brein en senuweestelsel', 'The brain and nervous system'),
  blurb: B('Hoe weet jou hand om weg te spring van ŉ warm pot voordat jy dink?', 'How does your hand know to jump away from a hot pot before you even think?'),
  pic: 'brain',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Animal skeletons (the skull protects the brain)' }],
  pages: [
    {
      title: B('Die liggaam se kommunikasienetwerk', 'The body\'s communication network'),
      text: B(
        'Die senuweestelsel stuur boodskappe deur die liggaam. Die brein en rugmurg vorm die sentrale senuweestelsel; die senuwees wat na die res van die liggaam loop, is die perifere senuweestelsel.\n\nDit werk so: reseptore (soos in oë, ore en vel) bespeur ŉ prikkel, sensoriese neurone stuur die boodskap na die brein of rugmurg, en motoriese neurone stuur ŉ opdrag na ŉ effektor, soos ŉ spier of klier, wat reageer. Die vinnigste boodskappe beweeg vinniger as 100 m per sekonde.',
        'The nervous system sends messages through the body. The brain and spinal cord form the central nervous system; the nerves running to the rest of the body are the peripheral nervous system.\n\nIt works like this: receptors (such as in the eyes, ears and skin) detect a stimulus, sensory neurons carry the message to the brain or spinal cord, and motor neurons send an instruction to an effector, such as a muscle or gland, which responds. The fastest messages travel faster than 100 m per second.',
      ),
      pic: 'brain',
    },
    {
      title: B('Die neuron', 'The neuron'),
      text: B(
        'ŉ Neuron (senuwee-sel) het ŉ selliggaam met ŉ kern. Kort takkies, dendriete, ontvang boodskappe. Een lang vesel, die akson, dra die elektriese sein weg. Baie aksone is met ŉ vetterige mielienskede toegedraai, wat die sein baie vinniger maak. Aan die einde is akson-eindpunte.\n\nTussen twee neurone is ŉ klein gaping, die sinaps. Die sein spring nie oor nie: die eindpunt stel chemikalieë vry wat oor die gaping dryf en die volgende neuron aan die gang sit.',
        'A neuron (nerve cell) has a cell body with a nucleus. Short branches, dendrites, receive messages. One long fibre, the axon, carries the electrical signal away. Many axons are wrapped in a fatty myelin sheath, which makes the signal much faster. At the end are axon terminals.\n\nBetween two neurons is a tiny gap, the synapse. The signal does not jump across: the terminal releases chemicals that drift over the gap and start the next neuron.',
      ),
      diagram: {
        svg: NEURON,
        parts: [
          { id: 'dendrites', x: 34, y: 112, name: B('Dendriete', 'Dendrites'), info: B('Kort, vertakte uitsteeksels wat boodskappe van ander selle ontvang.', 'Short, branching extensions that receive messages from other cells.') },
          { id: 'body', x: 94, y: 174, name: B('Selliggaam', 'Cell body'), info: B('Bevat die kern en hou die neuron aan die lewe.', 'Contains the nucleus and keeps the neuron alive.') },
          { id: 'nucleus', x: 94, y: 148, name: B('Kern', 'Nucleus'), info: B('Beheer die selliggaam, soos in alle selle.', 'Controls the cell body, as in all cells.') },
          { id: 'axon', x: 138, y: 150, name: B('Akson', 'Axon'), info: B('Lang vesel wat die elektriese sein na die volgende sel dra. Dit kan meer as ŉ meter lank wees.', 'A long fibre that carries the electrical signal to the next cell. It can be longer than a metre.') },
          { id: 'myelin', x: 223, y: 150, name: B('Mielienskede', 'Myelin sheath'), info: B('Vetterige laag wat die akson isoleer en die sein vinniger maak.', 'A fatty layer that insulates the axon and makes the signal faster.') },
          { id: 'terminals', x: 352, y: 124, name: B('Akson-eindpunte', 'Axon terminals'), info: B('Stel chemikalieë vry wat die boodskap na die volgende neuron stuur.', 'Release chemicals that pass the message to the next neuron.') },
          { id: 'synapse', x: 378, y: 150, name: B('Sinaps', 'Synapse'), info: B('Die klein gaping tussen twee neurone waar chemikalieë die boodskap oordra.', 'The tiny gap between two neurons where chemicals pass on the message.') },
        ],
      },
    },
    {
      title: B('Die dele van die brein', 'The parts of the brain'),
      text: B(
        'Die brein weeg ongeveer 1,4 kg en het ongeveer 86 miljard neurone. Die grootbrein (cerebrum) is die groot geplooide deel. Dit is vir dink, onthou, voel en bewegings besluit. Dit het twee helftes; die linkerhelfte beheer die regterkant van die liggaam en omgekeerd. Elke helfte het vier lobbe: voorhoof (beplanning en beweging), kruin (aanraking), slaap (gehoor en geheue) en agterhoof (sien).\n\nDie kleinbrein (cerebellum) hou jou in balans en koördineer beweging. Die breinstam beheer outomatiese dinge soos asemhaling en hartklop en verbind die brein met die rugmurg.',
        'The brain weighs about 1.4 kg and has about 86 billion neurons. The cerebrum is the large folded part. It is for thinking, remembering, feeling and deciding movements. It has two halves; the left half controls the right side of the body and vice versa. Each half has four lobes: frontal (planning and movement), parietal (touch), temporal (hearing and memory) and occipital (seeing).\n\nThe cerebellum keeps you balanced and coordinates movement. The brain stem controls automatic things such as breathing and heartbeat and joins the brain to the spinal cord.',
      ),
      diagram: {
        svg: BRAIN,
        parts: [
          { id: 'frontal', x: 140, y: 90, name: B('Voorhoofslob', 'Frontal lobe'), info: B('Beplanning, besluite en die beheer van willekeurige bewegings.', 'Planning, decisions and control of voluntary movements.') },
          { id: 'parietal', x: 240, y: 80, name: B('Kruinslob', 'Parietal lobe'), info: B('Verwerk aanraking, druk en pyn van die vel.', 'Processes touch, pressure and pain from the skin.') },
          { id: 'occipital', x: 306, y: 120, name: B('Agterhoofslob', 'Occipital lobe'), info: B('Verwerk wat die oë sien.', 'Processes what the eyes see.') },
          { id: 'temporal', x: 180, y: 160, name: B('Slaaplob', 'Temporal lobe'), info: B('Gehoor en geheue.', 'Hearing and memory.') },
          { id: 'cerebellum', x: 296, y: 212, name: B('Kleinbrein', 'Cerebellum'), info: B('Balans en gladde, gekoördineerde bewegings.', 'Balance and smooth, coordinated movements.') },
          { id: 'stem', x: 230, y: 236, name: B('Breinstam', 'Brain stem'), info: B('Beheer asemhaling en hartklop en stuur boodskappe tussen brein en rugmurg.', 'Controls breathing and heartbeat and passes messages between brain and spinal cord.') },
          { id: 'cord', x: 232, y: 288, name: B('Rugmurg', 'Spinal cord'), info: B('Bondel senuwees in die werwelkolom wat boodskappe na die hele liggaam stuur.', 'A bundle of nerves in the backbone that sends messages to the whole body.') },
        ],
      },
    },
    {
      title: B('Rugmurg en refleks', 'Spinal cord and reflexes'),
      text: B(
        'Die rugmurg loop deur die werwelkolom, beskerm deur die werwels, en verbind die brein met die liggaam. Dit kan ook self beheer: ŉ refleks is ŉ vinnige, outomatiese reaksie sonder dat jy dink.\n\nRefleksboog: prikkel (warm pot), reseptor in die vel, sensoriese neuron, relê-neuron in die rugmurg, motoriese neuron, effektor (spier trek die hand weg). Die boodskap hoef nie eers by die brein uit te kom nie, so dit is vinnig; die brein hoor daarna en jy voel dan die pyn. Ander refleksse: knie-skok, knip, niesen en die pupil wat kleiner word.',
        'The spinal cord runs through the backbone, protected by the vertebrae, and links the brain with the body. It can also take control itself: a reflex is a fast, automatic reaction without you thinking.\n\nReflex arc: stimulus (hot pot), receptor in the skin, sensory neuron, relay neuron in the spinal cord, motor neuron, effector (muscle pulls the hand away). The message does not even need to reach the brain, so it is fast; the brain is told afterwards and then you feel the pain. Other reflexes: the knee jerk, blinking, sneezing and the pupil getting smaller.',
      ),
      pic: 'hand-with-fingers-splayed',
    },
    {
      title: B('Sorg vir jou brein', 'Looking after your brain'),
      text: B(
        'Die brein is sag en gebruik ongeveer 20% van die liggaam se energie, al is dit net 2% van jou gewig. Dit kry glukose en suurstof uit die bloed en kan nie ŉ voorraad hou nie. As die bloedvloei na die brein ŉ paar sekondes stop, flou jy.\n\nBeskerm dit: dra ŉ helm op ŉ fiets, gebruik sitplekgordels, slaap genoeg (wanneer die brein sy dag verwerk), eet gereeld en bly weg van alkohol en dwelms. Leer en oefen bou nuwe verbindings tussen neurone. Die brein self voel geen pyn nie. En die storie dat ons net 10% van ons brein gebruik, is ŉ mite: elke deel het ŉ taak.',
        'The brain is soft and uses about 20% of the body\'s energy, although it is only 2% of your weight. It gets glucose and oxygen from the blood and cannot keep a store. If the blood flow to the brain stops for a few seconds, you faint.\n\nProtect it: wear a helmet on a bicycle, use seat belts, sleep enough (when the brain processes its day), eat regularly and stay away from alcohol and drugs. Learning and practice build new connections between neurons. The brain itself feels no pain. And the story that we use only 10% of our brain is a myth: every part has a job.',
      ),
      pic: 'person-biking',
      fun: B('Die brein is ongeveer 75% water, en jy het meer neurone in jou brein as wat daar sterre in die Melkweg is wat ons met die blote oog sien.', 'The brain is about 75% water, and you have many more neurons in your brain than the stars we can see with the bare eye.'),
    },
  ],
  asks: [
    k(1, ['Wat is die beheersentrum van die liggaam?', 'What is the control centre of the body?'], ['Die brein', 'The brain'], [['Die hart', 'The heart'], ['Die longe', 'The lungs'], ['Die maag', 'The stomach']], ['Die brein ontvang en stuur boodskappe.', 'The brain receives and sends messages.'], 'brain'),
    k(1, ['Hoe heet senuwee-selle?', 'What are nerve cells called?'], ['Neurone', 'Neurons'], [['Longblaasies', 'Alveoli'], ['Bloedplaatjies', 'Platelets'], ['Vilusse', 'Villi']], ['Neurone dra boodskappe.', 'Neurons carry messages.']),
    k(1, ['Watter deel loop deur die werwelkolom?', 'Which part runs through the backbone?'], ['Die rugmurg', 'The spinal cord'], [['Die grootbrein', 'The cerebrum'], ['Die kleinbrein', 'The cerebellum'], ['Die oogsenuwee', 'The optic nerve']], ['Die werwels beskerm dit.', 'The vertebrae protect it.']),
    k(1, ['Watter deel van die brein beheer balans en koördinasie?', 'Which part of the brain controls balance and coordination?'], ['Die kleinbrein', 'The cerebellum'], [['Die grootbrein', 'The cerebrum'], ['Die breinstam', 'The brain stem'], ['Die rugmurg', 'The spinal cord']], ['Die kleinbrein sit agter onder die brein.', 'The cerebellum sits at the back, underneath.']),
    k(2, ['Watter deel is vir dink, onthou en voel?', 'Which part is for thinking, remembering and feeling?'], ['Die grootbrein', 'The cerebrum'], [['Die kleinbrein', 'The cerebellum'], ['Die breinstam', 'The brain stem'], ['Die rugmurg', 'The spinal cord']], ['Dit is die grootste deel van die brein.', 'It is the largest part of the brain.']),
    k(2, ['Wat beheer die breinstam?', 'What does the brain stem control?'], ['Asemhaling en hartklop', 'Breathing and heartbeat'], [['Lees en skryf van woorde', 'Reading and writing words'], ['Kleure en vorms sien', 'Seeing colours and shapes'], ['Skaak en ander speletjies speel', 'Playing chess and other games']], ['Dit werk outomaties, selfs as jy slaap.', 'It works automatically, even when you sleep.']),
    k(2, ['Watter neurone dra boodskappe van reseptore na die brein of rugmurg?', 'Which neurons carry messages from receptors to the brain or spinal cord?'], ['Sensoriese neurone', 'Sensory neurons'], [['Die motoriese neurone', 'The motor neurons'], ['Die relê-neurone', 'The relay neurons'], ['Die rooibloedselle', 'The red blood cells']], ['Sensories bring inligting in.', 'Sensory ones bring information in.']),
    k(2, ['Wat is ŉ refleks?', 'What is a reflex?'], ['ŉ Vinnige reaksie sonder dink', 'A fast reaction without thinking'], [['ŉ Deeglike gedagte oor die toekoms', 'A careful thought about the future'], ['ŉ Droom wat jy in jou slaap het', 'A dream you have in your sleep'], ['ŉ Besluit wat jy na lank dink neem', 'A decision taken after long thought']], ['Dit beskerm jou vinnig teen gevaar.', 'It protects you quickly against danger.']),
    k(2, ['Wat doen motoriese neurone?', 'What do motor neurons do?'], ['Hulle beveel spiere en kliere', 'They command muscles and glands'], [['Hulle voel warm en koud in die vel', 'They feel hot and cold in the skin'], ['Hulle maak bloed in die beenmurg', 'They make blood in the bone marrow'], ['Hulle bêre herinneringe in die vel', 'They store memories in the skin']], ['Spiere en kliere is effektors.', 'Muscles and glands are effectors.']),
    k(2, ['Watter deel van die neuron dra die sein weg van die selliggaam?', 'Which part of the neuron carries the signal away from the cell body?'], ['Die akson', 'The axon'], [['Die dendriete', 'The dendrites'], ['Die kern', 'The nucleus'], ['Die sinaps', 'The synapse']], ['Dendriete ontvang; die akson stuur.', 'Dendrites receive; the axon sends.']),
    k(3, ['Wat is die korrekte volgorde van ŉ refleksboog?', 'What is the correct order of a reflex arc?'], ['Reseptor, sensoriese neuron, relê-neuron, motoriese neuron, effektor', 'Receptor, sensory neuron, relay neuron, motor neuron, effector'], [['Effektor, motoriese neuron, relê-neuron, sensoriese neuron, reseptor', 'Effector, motor neuron, relay neuron, sensory neuron, receptor'], ['Reseptor, motoriese neuron, relê-neuron, sensoriese neuron, effektor', 'Receptor, motor neuron, relay neuron, sensory neuron, effector'], ['Sensoriese neuron, reseptor, effektor, relê-neuron, motoriese neuron', 'Sensory neuron, receptor, effector, relay neuron, motor neuron']], ['Eers voel die reseptor, laaste reageer die effektor.', 'The receptor senses first, the effector reacts last.']),
    k(3, ['Hoekom is ŉ refleks so vinnig?', 'Why is a reflex so fast?'], ['Die sein gaan net tot by die rugmurg', 'The signal goes only to the spinal cord'], [['Refleksneurone het geen akson nie en is dus vinnig', 'Reflex neurons have no axon, so they are quick'], ['Die hart help die sein langs die senuwee', 'The heart helps the signal along the nerve'], ['Die sein beweeg teen die spoed van lig', 'The signal travels at the speed of light']], ['Die kortpad bespaar tyd.', 'The short route saves time.']),
    k(3, ['Wat doen die mielienskede?', 'What does the myelin sheath do?'], ['Dit isoleer die akson om seine te versnel', 'It insulates the axon to speed signals'], [['Dit maak die chemiese boodskappers by die sinaps', 'It makes the chemical messengers at the synapse'], ['Dit ontvang boodskappe van ander neurone', 'It receives messages from other neurons'], ['Dit bevat die kern van die neuron', 'It contains the nucleus of the neuron']], ['Dit is ŉ vetterige laag om die akson.', 'It is a fatty layer around the axon.']),
    k(3, ['Watter kant van die liggaam beheer die linkerhelfte van die grootbrein?', 'Which side of the body does the left half of the cerebrum control?'], ['Die regterkant', 'The right side'], [['Die linkerkant', 'The left side'], ['Albei kante gelyk', 'Both sides equally'], ['Net die kop', 'Only the head']], ['Die senuwees kruis oor.', 'The nerves cross over.']),
    k(3, ['Watter lob verwerk wat jy sien?', 'Which lobe processes what you see?'], ['Die agterhoofslob', 'The occipital lobe'], [['Die voorhoofslob', 'The frontal lobe'], ['Die slaaplob aan die kant', 'The temporal lobe at the side'], ['Die kruinslob bo-op', 'The parietal lobe on top']], ['Die agterhoofslob sit aan die agterkant.', 'The occipital lobe is at the back.']),
    k(3, ['Wat beskerm die brein?', 'What protects the brain?'], ['Die skedel en vloeistof', 'The skull and fluid'], [['Die ribbes en borsbeen', 'The ribs and breastbone'], ['Die tandvleis en kakebeen', 'The gums and the jawbone'], ['Die kleinbrein en breinstam', 'The cerebellum and brain stem']], ['Die brein is sag en moet beskerm word.', 'The brain is soft and must be protected.']),
    k(4, ['ŉ Sein beweeg 100 m/s. Hoe lank neem dit van ŉ toon na die brein, 1,5 m ver?', 'A signal travels 100 m/s. How long does it take from a toe to the brain, 1.5 m away?'], ['0,015 sekondes', '0.015 seconds'], [['0,15 sekondes', '0.15 seconds'], ['1,5 sekondes', '1.5 seconds'], ['0,0015 sekondes', '0.0015 seconds']], ['1,5 ÷ 100 = 0,015.', '1.5 ÷ 100 = 0.015.']),
    k(4, ['Thandi raak aan ŉ warm plaat en haar hand spring weg voor sy pyn voel. Hoekom?', 'Thandi touches a hot plate and her hand jumps away before she feels pain. Why?'], ['Die rugmurg reageer eerste, die brein later', 'The spinal cord reacts first, the brain later'], [['Haar hand het sy eie klein brein wat reageer', 'Her hand has its own small brain that reacts'], ['Pyn gebeur voor die aanraking, so sy ruk weg', 'Pain happens before the touch, so she jumps'], ['Die seine gaan glad nie deur enige neurone nie', 'The signals do not pass through any neurons at all']], ['Die kort pad is vinniger as die lang pad na die brein.', 'The short path is faster than the long path to the brain.']),
    k(4, ['ŉ Man beseer sy nek se rugmurg. Wat gebeur waarskynlik?', 'A man injures his spinal cord in the neck. What probably happens?'], ['Hy verloor beweging onder die besering', 'He loses movement below the injury'], [['Hy kan niks meer sien of hoor nie', 'He can no longer see or hear anything'], ['Sy hart kry ŉ vyfde kamer om by te bly', 'His heart gets a fifth chamber to cope'], ['Sy kleinbrein groei groter om by te bly', 'His cerebellum grows bigger to cope']], ['Seine kan nie deur die beskadigde deel nie.', 'Signals cannot pass through the damaged part.']),
    k(4, ['Watter een is ŉ refleks?', 'Which one is a reflex?'], ['Die pupil wat in helder lig krimp', 'The pupil shrinking in bright light'], [['Jou skoenveters in ŉ strik vasmaak', 'Tying your shoelaces in a bow'], ['ŉ Boek stil vir jouself in die bed lees', 'Reading a book to yourself in bed'], ['ŉ Sokkerbal doelbewus na die doel skop', 'Deliberately kicking a football at goal']], ['Jy besluit nie daaroor nie.', 'You do not decide about it.']),
    k(4, ['Ná ŉ kopbesering kan ŉ man goed dink en praat, maar loop onvas en mis wanneer hy na ŉ koppie reik. Watter deel is waarskynlik beseer?', 'After a head injury a man can think and speak well but walks unsteadily and misses when reaching for a cup. Which part is probably injured?'], ['Die kleinbrein', 'The cerebellum'], [['Die voorhoofslob', 'The frontal lobe'], ['Die agterhoofslob', 'The occipital lobe'], ['Die slaaplob', 'The temporal lobe']], ['Die kleinbrein koördineer beweging en balans.', 'The cerebellum coordinates movement and balance.']),
    k(5, ['Hoekom flou iemand as die bloedvloei na die brein ŉ paar sekondes stop?', 'Why does someone faint when blood flow to the brain stops for a few seconds?'], ['Die brein kan nie suurstof of glukose bêre nie', 'The brain cannot store oxygen or glucose'], [['Die brein raak oorverhit sodra die bloed stop', 'The brain overheats as soon as the blood stops'], ['Die skedel druk die brein plat sonder bloed', 'The skull squashes the brain without blood'], ['Die brein verloor al sy neurone sodra bloed stop', 'The brain loses all its neurons when blood stops']], ['Dit is ŉ groot energiegebruiker sonder voorraad.', 'It is a big energy user without a store.']),
    k(5, ['Hoekom is die storie dat ons net 10% van ons brein gebruik ŉ mite?', 'Why is the story that we use only 10% of our brain a myth?'], ['Elke deel het ŉ taak; skade veroorsaak probleme', 'Every part has a job; damage causes problems'], [['Die brein het nie 100% beskikbaar om te gebruik nie', 'The brain does not have 100% available to use'], ['Ons gebruik 100% van die brein net as ons slaap', 'We use 100% of the brain only when we sleep'], ['Die brein is 90% bloed, so meeste is nie weefsel nie', 'The brain is 90% blood, so most is not tissue']], ['Breinskanderings wys aktiwiteit in alle dele.', 'Brain scans show activity in all parts.']),
    k(5, ['ŉ Medisyne blokkeer die chemikalieë by die sinaps tussen ŉ senuwee en spier. Die neurone is nog heel. Wat gebeur?', 'A drug blocks the chemicals at the synapse between a nerve and a muscle. The neurons are still intact. What happens?'], ['Die boodskap kom nie oor die gaping na die spier nie', 'The message cannot cross the gap to the muscle'], [['Die spier trek vir ewig saam en bly heeltyd styf', 'The muscle contracts and stays tight for ever'], ['Die sein gaan tog deur, selfs vinniger as voorheen', 'The signal goes through anyway, faster than before'], ['Die akson verander in ŉ dendriet om dit goed te maak', 'The axon turns into a dendrite to make up for it']], ['Die sein moet by die sinaps chemies oorgedra word.', 'The signal must be passed on chemically at the synapse.']),
  ],
};

export const UNITS_BODY2: Unit[] = [U6, U7, U8, U9, U10, U11, U12, U13];
