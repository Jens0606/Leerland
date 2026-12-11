// Offline tasks for Creative Arts (visual art, drama and dance, music; grades 1 to 3), from
// docs/coverage/foundation-life-skills-offline-tasks.md (the tasks L2 to L8).
import { ot, type OfflineTask } from './offline-tasks-kit';

const S = 'arts';

export const ARTS_TASKS: OfflineTask[] = [
  ot(S, 'k2', '1', 0, 'smiling-face-with-smiling-eyes', 'Creative Arts, Visual Art: a self-portrait',
    ['Teken myself', 'Draw myself'],
    ['Teken \'n prent van jouself met ogies, ore, neus en mond. Gebruik drie kleure en sê wat jou spesiaal maak.', 'Draw a picture of yourself with eyes, ears, nose and mouth. Use three colours and say what makes you special.'],
    [['Teken \'n gesig met ogies, ore, neus en mond op die regte plekke', 'Draws a face with eyes, ears, nose and mouth in the right places'], ['Gebruik minstens drie kleure', 'Uses at least three colours'], ['Noem een lyn en een vorm in die prent', 'Names one line and one shape in the drawing'], ['Sê een ding wat hom of haar spesiaal maak', 'Says one thing that makes them special']]),
  ot(S, 'k3', '1-3', 0, 'rainbow', 'Creative Arts, Visual Art: primary and secondary colours, warm and cool',
    ['Meng kleure en verf', 'Mix colours and paint'],
    ['Meng rooi en geel, geel en blou, blou en rooi en noem die nuwe kleure. Verf een prent met net warm kleure en een met net koel kleure.', 'Mix red and yellow, yellow and blue, blue and red and name the new colours. Paint one picture with only warm colours and one with only cool colours.'],
    [['Meng die drie pare en noem die nuwe kleure', 'Mixes the three pairs and names the new colours'], ['Verf een prent met net warm en een met net koel kleure', 'Paints one picture with warm colours only and one with cool colours only'], ['Noem die primêre en sekondêre kleure wat gebruik is', 'Names the primary and secondary colours used'], ['Graad 3: wys \'n plek met kontras (lig langs donker)', 'Grade 3: points out one place with contrast (light next to dark)']]),
  ot(S, 'k4', '2-3', 0, 'potted-plant', 'Creative Arts, Visual Art: clay modelling',
    ['Maak \'n kleipot', 'Make a clay pot'],
    ['Maak \'n kneep- of rolpot van klei wat regop staan. Versier dit met strepe, kolletjies of \'n rand.', 'Make a pinch pot or coil pot from clay that stands up. Decorate it with lines, dots or a border.'],
    [['Die pot staan regop (kneeppot of rolpot)', 'The pot stands up (pinch pot or coil pot)'], ['Versier met lyne, kolletjies of \'n randpatroon', 'Decorated with lines, dots or a border pattern'], ['Gebruik gereedskap veilig en deel dit', 'Uses tools safely and shares them'], ['Sê of dit \'n kneep- of rolpot is en hoekom', 'Says whether it is a pinch or coil pot and why']]),
  ot(S, 'k5', '2-3', 0, 'recycling-symbol', 'Creative Arts, Visual Art: papier-mâché, printing and collage',
    ['Papier-maché, afdruk en kolase', 'Papier-mâché, printing and collage'],
    ['Maak iets van papier-maché of \'n kolase, druk \'n herhalende patroon met \'n aartappel of blaar, en gebruik iets wat andersins weggegooi sou word.', 'Make something from papier-mâché or a collage, print a repeating pattern with a potato or leaf, and use something that would otherwise be thrown away.'],
    [['Maak een ding van papier-maché of kolase (lae droog voor verf)', 'Makes one object with papier-mâché or a collage (layers dry before painting)'], ['Druk \'n herhalende patroon met \'n aartappel of blaar', 'Prints a repeating pattern with a potato or leaf'], ['Graad 3: teken \'n Ndebele-ontwerp met \'n rand en \'n vorm in \'n vorm', 'Grade 3: draws a Ndebele-style design with a border and a shape inside a shape'], ['Gebruik \'n herwonne materiaal (boks, dop, buis)', 'Uses a recycled material (box, cap, tube)']]),
  ot(S, 'k6', '1-3', 0, 'performing-arts', 'Creative Arts, Drama: mime, role play and puppets',
    ['Speel \'n storie', 'Act a story'],
    ['Speel \'n kort storie met \'n begin, middel en einde. Wys \'n aksie sonder woorde, soos \'n roomys eet. Graad 2 en 3 maak \'n sokkie- of vingerpop.', 'Act a short story with a beginning, middle and end. Mime an action without words, like eating an ice cream. Grade 2 and 3 make a sock or finger puppet.'],
    [['Speel \'n storie met \'n duidelike begin, middel en einde', 'Acts a short story with a clear beginning, middle and end'], ['Verander stem en lyf vir minstens twee karakters', 'Changes voice and body for at least two characters'], ['Wys \'n aksie sonder woorde (mimiek)', 'Mimes an action without words'], ['Graad 2 en 3: maak \'n pop en praat vir hom', 'Grade 2 and 3: makes a puppet and speaks for it']]),
  ot(S, 'k7', '2-3', 0, 'woman-dancing', 'Creative Arts, Dance: a South African dance',
    ['Leer \'n Suid-Afrikaanse dans', 'Learn a South African dance'],
    ['Leer \'n paar bewegings van \'n Suid-Afrikaanse dans (gumboot, pantsula of indlamu). Warm eers op en dans saam met ander.', 'Learn some movements of a South African dance (gumboot, pantsula or indlamu). Warm up first and dance with others.'],
    [['Warm op en rek voor die dans', 'Does a warm-up and stretch before dancing'], ['Leer minstens vier bewegings (klap, stamp, stap, draai) in die regte volgorde', 'Learns at least four movements (slap, stamp, step, turn) in the right order'], ['Hou by die maat', 'Keeps to the beat'], ['Dans saam met \'n groep en maak veilig plek', 'Dances with a group and makes space safely']]),
  ot(S, 'k8', '1-3', 0, 'drum', 'Creative Arts, Music: beat, rhythm, pitch and instruments',
    ['Sing, klap en maak musiek', 'Sing, clap and make music'],
    ['Klap die maat van \'n liedjie, klap \'n ritme, maak \'n skudder of tromme van dinge by die huis en sing \'n liedjie met \'n maat in \'n kanon of vraag-en-antwoord.', 'Clap the beat of a song, clap a rhythm, make a shaker or drum from things at home and sing a song with a friend in a canon or call-and-response.'],
    [['Klap \'n bestendige maat vir minstens twintig slae', 'Claps a steady beat for at least twenty beats'], ['Klap \'n ritme met lang en kort klanke', 'Claps a rhythm with long and short sounds'], ['Maak \'n skudder of tromme van huisgoed en speel dit', 'Makes a shaker or drum from household things and plays it'], ['Sing in \'n kanon of vraag-en-antwoord met \'n maat', 'Sings in a canon or call-and-response with a friend'], ['Sê of die musiek vinnig of stadig, hard of sag is', 'Says whether the music is fast or slow, loud or soft']]),
];
