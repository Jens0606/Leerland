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
    k(1, ['Waarmee proe ons?', 'What do we taste with?'], ['Smaakpapille op die tong', 'Taste buds on the tongue'], [['Die lippe alleen', 'The lips alone'], ['Die tande', 'The teeth'], ['Die keel se wande', 'The walls of the throat']], ['Smaakpapille is klein sensors op die tong.', 'Taste buds are tiny sensors on the tongue.'], 'tongue'),
    k(1, ['Watter een is een van die vyf basiese smake?', 'Which one is one of the five basic tastes?'], ['Sout', 'Salty'], [['Kraak', 'Crunchy'], ['Romerig', 'Creamy'], ['Warm', 'Hot']], ['Die vyf is soet, suur, sout, bitter en umami.', 'The five are sweet, sour, salty, bitter and umami.']),
    k(2, ['Waardeur word klank veroorsaak?', 'What causes sound?'], ['Bewings', 'Vibrations'], [['Hitte', 'Heat'], ['Kleur', 'Colour'], ['Magnetisme', 'Magnetism']], ['Iets moet bewe om klank te maak.', 'Something must vibrate to make sound.']),
    k(2, ['Wat doen die drie klein beentjies in die middeloor?', 'What do the three tiny bones in the middle ear do?'], ['Hulle dra die bewing aan en versterk dit', 'They pass the vibration on and strengthen it'], [['Hulle maak was', 'They make wax'], ['Hulle hou jou in balans', 'They keep you balanced'], ['Hulle verander bewings in kleur', 'They turn vibrations into colour']], ['Hulle verbind die trommelvlies met die slakkehuis.', 'They link the eardrum with the cochlea.']),
    k(2, ['Wat doen die haarselle in die slakkehuis?', 'What do the hair cells in the cochlea do?'], ['Hulle verander bewings in senusein', 'They turn vibrations into nerve signals'], [['Hulle maak oorwas', 'They make earwax'], ['Hulle hou die trommelvlies styf', 'They hold the eardrum tight'], ['Hulle suig lug deur die Eustachiusbuis', 'They suck air through the Eustachian tube']], ['Die brein ontvang die seine as klank.', 'The brain receives the signals as sound.']),
    k(2, ['Wat ruik jou neus eintlik?', 'What does your nose actually detect when you smell?'], ['Klein deeltjies in die lug', 'Tiny particles in the air'], [['Klankgolwe', 'Sound waves'], ['Ligstrale', 'Light rays'], ['Hitte van die kos', 'Heat from the food']], ['Reukselle reageer op deeltjies wat jy inasem.', 'Smell cells react to particles you breathe in.'], 'nose'),
    k(2, ['Watter deel van jou liggaam het die meeste tasreseptore naby mekaar?', 'Which part of your body has the most touch receptors close together?'], ['Die vingerpunte', 'The fingertips'], [['Die rug', 'The back'], ['Die elmboog', 'The elbow'], ['Die dy', 'The thigh']], ['Daarom kan jy braille met jou vingers lees.', 'That is why you can read braille with your fingers.']),
    k(2, ['Jou ore "klik" in ŉ vliegtuig. Watter buis laat die lugdruk gelyk word?', 'Your ears "pop" in an aeroplane. Which tube evens out the air pressure?'], ['Die Eustachiusbuis', 'The Eustachian tube'], [['Die gehoorsenuwee', 'The auditory nerve'], ['Die gehoorgang', 'The ear canal'], ['Die halfsirkelvormige kanaal', 'A semicircular canal']], ['Dit verbind die middeloor met die keel.', 'It joins the middle ear to the throat.'], 'airplane'),
    k(3, ['Watter volgorde volg klank deur die oor?', 'Which order does sound follow through the ear?'], ['Oorskulp, gehoorgang, trommelvlies, gehoorbeentjies, slakkehuis', 'Pinna, ear canal, eardrum, ossicles, cochlea'], [['Trommelvlies, oorskulp, gehoorgang, slakkehuis, gehoorbeentjies', 'Eardrum, pinna, ear canal, cochlea, ossicles'], ['Gehoorgang, oorskulp, slakkehuis, trommelvlies, gehoorbeentjies', 'Ear canal, pinna, cochlea, eardrum, ossicles'], ['Slakkehuis, gehoorbeentjies, trommelvlies, gehoorgang, oorskulp', 'Cochlea, ossicles, eardrum, ear canal, pinna']], ['Dit gaan van buite na binne.', 'It goes from the outside inwards.']),
    k(3, ['Hoekom is kos vaal as jou neus toe is?', 'Why is food dull when your nose is blocked?'], ['Geur is smaak en reuk saam; die reuk ontbreek', 'Flavour is taste and smell together; the smell is missing'], [['Die tong hou op werk by verkoue', 'The tongue stops working in a cold'], ['Die smaakpapille word groter', 'The taste buds get bigger'], ['Kos verloor sy kleur', 'The food loses its colour']], ['Die tong proe net die vyf basiese smake.', 'The tongue tastes only the five basic tastes.']),
    k(3, ['Watter deel help jou om in balans te bly?', 'Which part helps you keep your balance?'], ['Die halfsirkelvormige kanale', 'The semicircular canals'], [['Die trommelvlies', 'The eardrum'], ['Die oorskulp', 'The pinna'], ['Die gehoorgang', 'The ear canal']], ['Vloeistof in die lusse beweeg wanneer jy jou kop draai.', 'Fluid in the loops moves when you turn your head.']),
    k(3, ['Hoekom is harde geraas gevaarlik vir die ore?', 'Why is very loud noise dangerous for the ears?'], ['Dit kan haarselle in die slakkehuis vir altyd beskadig', 'It can damage the hair cells in the cochlea for ever'], [['Dit maak die trommelvlies groter', 'It makes the eardrum bigger'], ['Dit vul die gehoorgang met water', 'It fills the ear canal with water'], ['Dit verander jou ore se balans na een kant', 'It shifts your ears\' balance to one side']], ['Haarselle word nie vervang nie.', 'Hair cells are not replaced.']),
    k(3, ['Jy hou jou hand agter jou oor en hoor beter. Hoekom?', 'You cup your hand behind your ear and hear better. Why?'], ['Jou hand vang meer klank in, soos ŉ groter oorskulp', 'Your hand collects more sound, like a bigger pinna'], [['Die hand maak die klank harder in die lug', 'The hand makes the sound louder in the air'], ['Die hand versterk die gehoorbeentjies', 'The hand strengthens the ossicles'], ['Die hand verander die trommelvlies', 'The hand changes the eardrum']], ['ŉ Groter opvangoppervlak vang meer klank.', 'A larger collecting surface catches more sound.']),
    k(3, ['Hoekom is pyn nuttig?', 'Why is pain useful?'], ['Dit waarsku jou en laat jou wegtrek van gevaar', 'It warns you and makes you pull away from danger'], [['Dit maak die vel dikker', 'It makes the skin thicker'], ['Dit help jou om kos te proe', 'It helps you to taste food'], ['Dit hou die senuwees warm', 'It keeps the nerves warm']], ['Sonder pyn sou ons brandwonde nie opmerk nie.', 'Without pain we would not notice burns.']),
    k(4, ['Hoekom sien jy weerlig voor jy die donder hoor?', 'Why do you see lightning before you hear the thunder?'], ['Lig beweeg baie vinniger as klank', 'Light travels much faster than sound'], [['Weerlig gebeur eers, dan donder, ver van mekaar', 'Lightning happens first, then thunder, far apart'], ['Jou oë werk vinniger as jou ore', 'Your eyes work faster than your ears'], ['Klank moet deur die son gaan', 'Sound must pass through the sun']], ['Lig is amper onmiddellik; klank doen ongeveer 340 m per sekonde.', 'Light is almost instant; sound does about 340 m per second.'], 'cloud-with-lightning'),
    k(4, ['Waarom kan jy nie klank in die ruimte hoor nie?', 'Why can you not hear sound in space?'], ['Daar is geen lug of ander stof wat kan bewe nie', 'There is no air or other matter to vibrate'], [['Die ruimte is te koud', 'Space is too cold'], ['Die ore werk nie in die donker nie', 'Ears do not work in the dark'], ['Klank beweeg te vinnig in die ruimte', 'Sound travels too fast in space']], ['Klank is ŉ bewing van stof.', 'Sound is a vibration of matter.']),
    k(4, ['Na ŉ uur in ŉ bakkery ruik jy die brood skaars. Hoekom?', 'After an hour in a bakery you hardly smell the bread. Why?'], ['Die brein raak gewoond aan ŉ aanhoudende reuk', 'The brain gets used to a constant smell'], [['Die reukselle verbrand', 'The smell cells burn up'], ['Die brood maak minder reuk', 'The bread makes less smell'], ['Die tong neem oor van die neus', 'The tongue takes over from the nose']], ['Dit heet aanpassing.', 'This is called adaptation.']),
    k(4, ['ŉ Man se trommelvlies is deur ŉ infeksie beskadig. Hy hoor swakker. Hoekom?', 'A man\'s eardrum is damaged by an infection. He hears less well. Why?'], ['Klank se bewings word nie goed na die gehoorbeentjies oorgedra nie', 'The sound vibrations are not passed on well to the ossicles'], [['Die oorskulp is te klein', 'The pinna is too small'], ['Die haarselle is almal weg', 'All the hair cells have gone'], ['Sy balans is verlore', 'His balance is lost']], ['Die trommelvlies begin die ketting van bewings.', 'The eardrum starts the chain of vibrations.']),
    k(4, ['Hoekom kan jy met jou vingerpunte braille lees, maar nie met jou rug nie?', 'Why can you read braille with your fingertips but not with your back?'], ['Vingerpunte het baie meer reseptore, baie naby aanmekaar', 'Fingertips have many more receptors, very close together'], [['Die rug het geen vel nie', 'The back has no skin'], ['Vingers is warmer', 'Fingers are warmer'], ['Die rug het te veel haarselle', 'The back has too many hair cells']], ['Meer reseptore gee fyner besonderhede.', 'More receptors give finer detail.']),
    k(5, ['Jy sien weerlig en hoor die donder 9 sekondes later. Ongeveer hoe ver is die weerlig (klank doen 340 m/s)?', 'You see lightning and hear the thunder 9 seconds later. About how far away is the lightning (sound does 340 m/s)?'], ['Omtrent 3 km', 'About 3 km'], [['Omtrent 300 m', 'About 300 m'], ['Omtrent 30 km', 'About 30 km'], ['Omtrent 1 km', 'About 1 km']], ['9 × 340 = 3 060 m, dus omtrent 3 km.', '9 × 340 = 3 060 m, so about 3 km.']),
    k(5, ['Die trommelvlies is groot en die venster na die slakkehuis klein. Wat is die gevolg?', 'The eardrum is large and the window to the cochlea is small. What is the result?'], ['Die bewing word gekonsentreer en sterker', 'The vibration is concentrated and becomes stronger'], [['Die klank word sagter', 'The sound becomes softer'], ['Die haarselle het minder werk', 'The hair cells have less work'], ['Die klank gaan terug uit die oor', 'The sound goes back out of the ear']], ['Dieselfde krag op ŉ kleiner oppervlak gee meer druk.', 'The same force on a smaller area gives more pressure.']),
    k(5, ['Jy hou jou neus toe en eet ŉ koffie-gesmaakte lekker. Wat verwag jy?', 'You hold your nose and eat a coffee-flavoured sweet. What do you expect?'], ['Jy proe net soet; die koffie-geur kom eers wanneer jy jou neus oopmaak', 'You taste only sweet; the coffee flavour comes only when you release your nose'], [['Jy proe die koffie sterker as gewoonlik', 'You taste the coffee more strongly than usual'], ['Jy proe niks, ook nie soet nie', 'You taste nothing, not even sweet'], ['Die sweet verander in ŉ bitter smaak', 'The sweet turns bitter']], ['Die tong proe soet; die reuk gee die koffie-geur.', 'The tongue tastes sweet; smell gives the coffee flavour.'], 'candy'),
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
    k(1, ['Wat doen die hart?', 'What does the heart do?'], ['Dit pomp bloed deur die liggaam', 'It pumps blood through the body'], [['Dit maak bloedselle', 'It makes blood cells'], ['Dit suiwer die lug wat jy inasem', 'It cleans the air you breathe in'], ['Dit verteer kos', 'It digests food']], ['Die hart is ŉ spier wat as pomp werk.', 'The heart is a muscle that works as a pump.']),
    k(1, ['Hoeveel kamers het die hart?', 'How many chambers does the heart have?'], ['Vier', 'Four'], [['Twee', 'Two'], ['Drie', 'Three'], ['Ses', 'Six']], ['Twee boesems en twee ventrikels.', 'Two atria and two ventricles.']),
    k(1, ['Watter bloedvate dra bloed weg van die hart?', 'Which blood vessels carry blood away from the heart?'], ['Slagare', 'Arteries'], [['Are', 'Veins'], ['Haarvate', 'Capillaries'], ['Kleppe', 'Valves']], ['Slagare = weg; are = terug.', 'Arteries = away; veins = back.']),
    k(1, ['Watter bloedvate is die kleinste?', 'Which blood vessels are the smallest?'], ['Haarvate', 'Capillaries'], [['Slagare', 'Arteries'], ['Are', 'Veins'], ['Die aorta', 'The aorta']], ['Haarvate is soms net een sel dik.', 'Capillaries are only one cell thick.']),
    k(2, ['Wat doen die kleppe in die hart en are?', 'What do the valves in the heart and veins do?'], ['Hulle laat bloed net een kant toe vloei', 'They let blood flow in one direction only'], [['Hulle maak bloed', 'They make blood'], ['Hulle bêre suurstof', 'They store oxygen'], ['Hulle pomp bloed', 'They pump blood']], ['Dit keer dat bloed terugvloei.', 'This stops blood from flowing back.']),
    k(2, ['Watter kant van die hart pomp bloed na die longe?', 'Which side of the heart pumps blood to the lungs?'], ['Die regterkant', 'The right side'], [['Die linkerkant', 'The left side'], ['Albei kante, gelyk', 'Both sides equally'], ['Net die boesems', 'Only the atria']], ['Die linkerkant pomp na die res van die liggaam.', 'The left side pumps to the rest of the body.']),
    k(2, ['Watter kamer het die dikste spierwand?', 'Which chamber has the thickest muscle wall?'], ['Die linkerventrikel', 'The left ventricle'], [['Die regterboesem', 'The right atrium'], ['Die linkerboesem', 'The left atrium'], ['Die regterventrikel', 'The right ventricle']], ['Dit moet bloed deur die hele liggaam druk.', 'It must push blood round the whole body.']),
    k(2, ['Watter vat dra suurstofryke bloed van die hart na die liggaam?', 'Which vessel carries oxygen-rich blood from the heart to the body?'], ['Die aorta', 'The aorta'], [['Die holaar', 'The vena cava'], ['Die longslagaar', 'The pulmonary artery'], ['Haarvate in die longe', 'Capillaries in the lungs']], ['Die aorta is die grootste slagaar.', 'The aorta is the largest artery.']),
    k(2, ['Wat gebeur in die haarvate?', 'What happens in the capillaries?'], ['Suurstof en afval word met die selle uitgeruil', 'Oxygen and waste are exchanged with the cells'], [['Bloed word gepomp', 'Blood is pumped'], ['Die polsslag word getel', 'The pulse is counted'], ['Bloed meng met lug', 'Blood mixes with air']], ['Die dun wande laat stowwe deur.', 'The thin walls let substances through.']),
    k(2, ['Wat veroorsaak die "lub-dub"-klank van die hart?', 'What causes the "lub-dub" sound of the heart?'], ['Kleppe wat toeklap', 'Valves closing'], [['Bene wat teen mekaar skuur', 'Bones rubbing together'], ['Longe wat vol raak', 'Lungs filling up'], ['Bloed wat teen die ribbes slaan', 'Blood hitting the ribs']], ['Die klank is die kleppe wat toemaak.', 'The sound is the valves shutting.']),
    k(3, ['Hoekom het are kleppe?', 'Why do veins have valves?'], ['Die druk is laag; kleppe keer dat bloed terugvloei, veral in die bene', 'The pressure is low; valves stop blood flowing back, especially in the legs'], [['Om die bloed vinniger te maak', 'To make the blood faster'], ['Om suurstof by te voeg', 'To add oxygen'], ['Om die polsslag te voel', 'To make the pulse felt']], ['Bloed moet in are teen swaartekrag opwaarts.', 'Blood in veins must travel upwards against gravity.']),
    k(3, ['Hoekom het slagare dikker wande as are?', 'Why do arteries have thicker walls than veins?'], ['Die bloed daarin is onder hoë druk', 'The blood in them is under high pressure'], [['Hulle bêre meer bloed', 'They store more blood'], ['Hulle het kleppe nodig', 'They need valves'], ['Hulle word nooit gebruik nie', 'They are never used']], ['Die hart stoot bloed met krag in die slagare.', 'The heart pushes blood into arteries with force.']),
    k(3, ['Bloed kom van die liggaam terug in die regterboesem. Wat is die volgende stap?', 'Blood returns from the body into the right atrium. What is the next step?'], ['Regterventrikel, dan na die longe', 'Right ventricle, then to the lungs'], [['Linkerventrikel, dan na die liggaam', 'Left ventricle, then to the body'], ['Linkerboesem, dan na die liggaam', 'Left atrium, then to the body'], ['Reguit na die aorta', 'Straight to the aorta']], ['Bloed gaan eers na die longe voordat dit die linkerkant bereik.', 'Blood goes to the lungs first before it reaches the left side.']),
    k(3, ['Hoekom is die wande van haarvate net een sel dik?', 'Why are capillary walls only one cell thick?'], ['Sodat suurstof en voedingstowwe vinnig deurgaan', 'So that oxygen and nutrients pass through quickly'], [['Sodat die bloed vinniger vloei', 'So that the blood flows faster'], ['Sodat hulle kleppe kan hê', 'So that they can have valves'], ['Sodat die hart ligter is', 'So that the heart is lighter']], ['Dun wande beteken kort afstand.', 'Thin walls mean a short distance.']),
    k(3, ['Hoekom bevat die longare suurstofryke bloed?', 'Why do the pulmonary veins contain oxygen-rich blood?'], ['Hulle bring bloed van die longe, waar dit suurstof opgeneem het', 'They bring blood from the lungs, where it picked up oxygen'], [['Hulle bring bloed van die res van die liggaam', 'They bring blood from the rest of the body'], ['Hulle is slagare', 'They are arteries'], ['Hulle het suurstof van die hart', 'They get oxygen from the heart']], ['Naam wys nie die kleur nie, maar die rigting: na die hart.', 'The name shows the direction, to the heart, not the colour.']),
    k(3, ['In 15 sekondes tel jy 20 klopte. Wat is die polsslag per minuut?', 'In 15 seconds you count 20 beats. What is the pulse per minute?'], ['80', '80'], [['35', '35'], ['60', '60'], ['120', '120']], ['20 × 4 = 80.', '20 × 4 = 80.']),
    k(4, ['Na hardloop styg jou polsslag van 70 tot 140. Wat beteken dit?', 'After running, your pulse rises from 70 to 140. What does this mean?'], ['Die hart pomp twee keer so vinnig om meer suurstof na die spiere te bring', 'The heart pumps twice as fast to bring more oxygen to the muscles'], [['Die hart is siek', 'The heart is ill'], ['Die longe het geen suurstof meer', 'The lungs have run out of oxygen'], ['Die kleppe is oop vasgesteek', 'The valves are stuck open']], ['Meer werk = meer energie = meer suurstof.', 'More work = more energy = more oxygen.']),
    k(4, ['ŉ Atleet het ŉ rustende polsslag van 50, haar vriend 75. Wat is die waarskynlikste rede?', 'An athlete has a resting pulse of 50, her friend 75. What is the most likely reason?'], ['Haar hart is sterker en pomp meer bloed per klop', 'Her heart is stronger and pumps more blood per beat'], [['Haar hart is kleiner', 'Her heart is smaller'], ['Sy het minder bloed in haar liggaam', 'She has less blood in her body'], ['Haar kleppe is wyer', 'Her valves are wider']], ['Meer bloed per klop beteken minder klop is nodig.', 'More blood per beat means fewer beats are needed.']),
    k(4, ['Die klep tussen die linkerventrikel en aorta lek. Wat gebeur?', 'The valve between the left ventricle and the aorta leaks. What happens?'], ['Bloed vloei gedeeltelik terug en die hart moet harder werk', 'Some blood flows back and the heart must work harder'], [['Bloed meng met lug', 'Blood mixes with air'], ['Die bloed word blou', 'The blood turns blue'], ['Die polsslag hou op', 'The pulse stops']], ['Die klep keer normaalweg terugvloei.', 'The valve normally stops backflow.']),
    k(4, ['Vat A het dik wande en voel kloppend. B het dun wande en kleppe. C het wande een sel dik. Wat is A, B, C?', 'Vessel A has thick walls and throbs. B has thin walls and valves. C has walls one cell thick. What are A, B, C?'], ['Slagaar, aar, haarvat', 'Artery, vein, capillary'], [['Aar, slagaar, haarvat', 'Vein, artery, capillary'], ['Haarvat, aar, slagaar', 'Capillary, vein, artery'], ['Slagaar, haarvat, aar', 'Artery, capillary, vein']], ['Elke vat se bou pas sy werk.', 'Each vessel\'s build suits its job.']),
    k(4, ['Die hart klop 70 keer per minuut en pomp 70 ml per klop. Ongeveer hoeveel liter per minuut?', 'The heart beats 70 times a minute and pumps 70 ml per beat. About how many litres a minute?'], ['Omtrent 5 liter', 'About 5 litres'], [['Omtrent 0,5 liter', 'About 0.5 litres'], ['Omtrent 50 liter', 'About 50 litres'], ['Omtrent 500 liter', 'About 500 litres']], ['70 × 70 = 4 900 ml ≈ 5 liter.', '70 × 70 = 4 900 ml ≈ 5 litres.']),
    k(5, ['ŉ Baba word gebore met ŉ gaatjie in die skeidingswand tussen die ventrikels. Watter probleem veroorsaak dit?', 'A baby is born with a hole in the septum between the ventricles. What problem does this cause?'], ['Suurstofryk en suurstofarm bloed meng, so die liggaam kry minder suurstof', 'Oxygen-rich and oxygen-poor blood mix, so the body gets less oxygen'], [['Die longe kry geen bloed nie', 'The lungs get no blood'], ['Die hart hou onmiddellik op klop', 'The heart stops beating at once'], ['Die bloed word te dik', 'The blood becomes too thick']], ['Die skeidingswand hou die twee bloedsoorte geskei.', 'The septum keeps the two bloods apart.']),
    k(5, ['Hoekom het mense twee afsonderlike pompe (links en regs) in een hart?', 'Why do humans have two separate pumps (left and right) in one heart?'], ['Die longe het sagte druk nodig en die liggaam sterk druk', 'The lungs need gentle pressure and the body needs strong pressure'], [['Een pomp sou te klein wees', 'One pump would be too small'], ['Die regterkant maak bloed, die linkerkant bêre dit', 'The right side makes blood, the left stores it'], ['Dit is net ŉ toeval', 'It is just a coincidence']], ['Die dun longhaarvate sou breek onder hoë druk.', 'The thin lung capillaries would burst under high pressure.']),
    k(5, ['Teen 70 klopte per minuut: ongeveer hoeveel klopte per dag?', 'At 70 beats a minute: about how many beats in a day?'], ['Omtrent 100 000', 'About 100 000'], [['Omtrent 4 000', 'About 4 000'], ['Omtrent 10 000', 'About 10 000'], ['Omtrent 1 000 000', 'About 1 000 000']], ['70 × 60 × 24 = 100 800.', '70 × 60 × 24 = 100 800.']),
  ],
};
