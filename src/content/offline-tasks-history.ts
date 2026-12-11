// Offline tasks for History (the history strand of Social Sciences, grades 4 to 6), from
// docs/coverage/history-geography-offline-tasks.md. Left out: "My family timeline" (the first library has "My timeline").
import { ot, type OfflineTask } from './offline-tasks-kit';

const S = 'history';

export const HISTORY_TASKS: OfflineTask[] = [
  ot(S, 'h1', '4', 1, 'classical-building', 'History: sources, a museum of my area',
    ['\'n Museum van my omgewing', 'A museum of my area'],
    ['Maak \'n klein museum-uitstalling met minstens vyf voorwerpe, foto\'s of tekeninge wat die geskiedenis van jou omgewing wys. Skryf by elkeen \'n etiket.', 'Make a small museum display with at least five objects, photos or drawings that show the history of your area. Write a label for each.'],
    [['Elke ding het \'n etiket: wat dit is, hoe oud (ongeveer) en waarvandaan', 'Each item has a label: what it is, how old (or about) and where from'], ['Minstens twee soorte bronne (voorwerp, foto, geskrewe nota)', 'At least two kinds of source (object, photograph, written note)'], ['Die uitstalling het \'n titel en is in \'n volgorde (oudste na nuutste)', 'The display has a title and an order (oldest to newest)'], ['Kan verduidelik hoekom elke ding gekies is', 'Can explain why each item was chosen']]),
  ot(S, 'h2', '4', 1, 'microphone', 'History: oral history, an interview',
    ['Onderhoud met iemand wat \'n verskil gemaak het', 'Interview with someone who made a difference'],
    ['Doen \'n onderhoud met \'n ouer mens wat jou gemeenskap gehelp het. Skryf twee of drie sinne oor wat jy geleer het.', 'Interview an older person who has helped your community. Write two or three sentences about what you learned.'],
    [['Het verlof gevra en minstens vyf oop vrae voorberei', 'Asked permission and prepared at least five open questions beforehand'], ['Het geluister en regte antwoorde neergeskryf', 'Listened and wrote down real answers'], ['Sê wie die persoon is en watter verskil hulle gemaak het', 'Says who the person is and what difference they made'], ['Het die persoon bedank en die feite met hulle nagegaan', 'Thanked the person and checked the facts with them']]),
  ot(S, 'h4', '4', 3, 'telephone', 'History: change over time, communication or transport',
    ['Hoe het kommunikasie of vervoer verander?', 'How did communication or transport change?'],
    ['Skryf drie kort paragrawe oor hoe kommunikasie of vervoer verander het: inleiding, die veranderinge in volgorde en \'n slot.', 'Write three short paragraphs about how communication or transport changed: an introduction, the changes in order and a conclusion.'],
    [['Die inleiding sê wat die onderwerp is', 'The introduction says what the topic is'], ['Die middel sit die veranderinge in tydsorde', 'The middle puts the changes in time order'], ['Noem een ding wat verander het en een wat dieselfde gebly het', 'Names one thing that changed and one that stayed the same'], ['Die slot antwoord \'n vraag (Watter verandering het die meeste saak gemaak?) met \'n rede', 'The conclusion answers a question (Which change mattered most?) with a reason']]),
  ot(S, 'h5', '6', 2, 'ship', 'History: the first European explorers and the VOC, a sailor\'s log',
    ['\'n Seeman se logboek', 'A sailor\'s logbook'],
    ['Skryf \'n logboek-inskrywing vir een dag op \'n VOC-skip: kos, gevaar, werk en weer. Skryf soos iemand wat daar was.', 'Write a logbook entry for one day on a VOC ship: food, danger, tasks and weather. Write as someone who was there.'],
    [['Minstens vier feite uit die les, en hulle is reg', 'At least four facts from the lesson, and they are correct'], ['Geskryf soos iemand wat daar was (ek-vorm, een dag)', 'Written as someone who was there (first person, one day)'], ['Noem een gevaar en een manier waarop seemanne dit hanteer het', 'Mentions one danger and one way sailors dealt with it'], ['Sê wie praat: \'n seeman, offisier of kok', 'Says whose point of view it is: a sailor, an officer or a cook']]),
  ot(S, 'h6', '4', 2, 'speaking-head', 'History: leaders, a debate',
    ['Debat: moet \'n leier altyd gewild wees?', 'Debate: must a leader always be popular?'],
    ['Hou \'n kort debat by die huis. Gee jou mening met minstens een rede en \'n voorbeeld van \'n regte leier.', 'Hold a short debate at home. Give your opinion with at least one reason and an example of a real leader.'],
    [['Elke spreker gee \'n duidelike mening en minstens een rede', 'Each speaker gives a clear opinion and at least one reason'], ['Redes gebruik \'n voorbeeld van \'n regte leier uit die lesse', 'Reasons use an example of a real leader from the lessons'], ['Luister en antwoord wat die ander kant gesê het', 'Listens and responds to what the other side said'], ['Bly respekvol en almal kry \'n beurt', 'Stays respectful and everyone has a turn']]),
  ot(S, 'h7', '6', 3, 'ballot-box-with-ballot', 'History: democracy and citizenship, a biography',
    ['Biografie van \'n Suid-Afrikaner wat demokrasie help bou het', 'Biography of a South African who helped build democracy'],
    ['Soek meer oor iemand soos Albertina Sisulu, Fatima Meer of Pius Langa uit twee bronne en skryf \'n kort lewensverhaal in jou eie woorde.', 'Find out about someone like Albertina Sisulu, Fatima Meer or Pius Langa from two sources and write a short life story in your own words.'],
    [['Het minstens twee bronne gebruik en noem hulle', 'Used at least two sources and names them'], ['Die teks is in volgorde: vroeë lewe, wat hulle gedoen het, wat daardeur verander het', 'The text is in order: early life, what they did, what changed because of it'], ['Verduidelik watter eienskappe van \'n goeie leier die persoon gewys het', 'Explains which qualities of a good leader the person showed'], ['Skei feite van mening en skryf in eie woorde', 'Keeps facts and opinions apart and writes in own words']]),
  ot(S, 'h8', '5-6', 0, 'placard', 'History: heritage and commemoration',
    ['Herdenkingsplakkaat', 'A commemoration poster'],
    ['Maak \'n plakkaat vir een Suid-Afrikaanse openbare vakansiedag of \'n gedenkplek. Sê hoekom dit vandag saak maak.', 'Make a poster for one South African public holiday or a memorial place. Say why it matters today.'],
    [['Die datum en wat herdenk word is reg', 'The date and what it remembers are correct'], ['Wys hoekom dit vandag saak maak', 'Shows why it matters today'], ['Het een vraag om mense te laat dink', 'Includes one question to make people think'], ['Is respekvol teenoor almal se ervaring', 'Is respectful of everybody\'s experience']]),
  ot(S, 'h9', '5', 3, 'scroll', 'History: ancient Egypt, names and the calendar',
    ['Egiptiese naam en kalender', 'An Egyptian name and calendar'],
    ['Skryf jou naam in prentjies soos hiërogliewe, met \'n sleutel, en teken die Egiptiese jaar in drie seisoene.', 'Write your name in hieroglyph-style pictures, with a key, and draw the Egyptian year in three seasons.'],
    [['Wys 365 dae as 12 maande van 30 dae plus 5 ekstra dae', 'Shows 365 days as 12 months of 30 days plus 5 extra days'], ['Die drie seisoene is reg benoem (vloed, groei, oes)', 'The three seasons are named correctly (flood, growing, harvest)'], ['Die naam gebruik simbole vir klanke, met \'n sleutel', 'The name uses symbols for sounds, with a key'], ['Een sin sê hoekom die kalender vir boere saak gemaak het', 'One sentence says why the calendar mattered to farmers']]),
];
