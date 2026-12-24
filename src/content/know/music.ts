// Music: instruments and their families, how sound is made, note names and
// values, music words, composers, songs, and South African music.
import { F, T, type Topic } from '../knowledge-kit';

export const MUSIC: Topic = {
  id: 'music',
  tap: 'knowTap',
  what: 'knowWhat',
  core: 12,
  things: [
    T('violin', 'violin', "viool", "violin"),
    T('guitar', 'guitar', "kitaar", "guitar"),
    T('drum', 'drum', "drom", "drum"),
    T('trumpet', 'trumpet', "trompet", "trumpet"),
    T('saxophone', 'saxophone', "saksofoon", "saxophone"),
    T('piano', 'musical-keyboard', "klavier", "piano"),
    T('accordion', 'accordion', "trekklavier", "accordion"),
    T('banjo', 'banjo', "banjo", "banjo"),
    T('flute', 'flute', "fluit", "flute"),
    T('harp', 'harp', "harp", "harp"),
    T('maracas', 'maracas', "marakas", "maracas"),
    T('trombone', 'trombone', "tromboon", "trombone"),
    T('microphone', 'microphone', "mikrofoon", "microphone"),
    T('headphones', 'headphone', "oorfone", "headphones"),
    T('note', 'musical-note', "nootjie", "note"),
    T('notes', 'musical-notes', "nootjies", "notes"),
    T('score', 'musical-score', "bladmusiek", "sheet music"),
    T('bell', 'bell', "klok", "bell"),
    T('singer', 'singer', "sanger", "singer"),
    T('clap', 'clapping-hands', "hande wat klap", "clapping hands"),
    T('speaker', 'loudspeaker', "luidspreker", "loudspeaker"),
    T('radio', 'radio', "radio", "radio"),
    T('dancer', 'woman-dancing', "danser", "dancer"),
    T('megaphone', 'megaphone', "megafoon", "megaphone"),
    T('ear', 'ear', "oor", "ear"),
  ],
  facts: [
    // ---- instrument families
    F('family', "Watter groep instrumente is die viool deel van?", "Which family of instruments is the violin part of?", "snaarinstrumente", "strings"),
    F('family', "Watter groep instrumente is die kitaar deel van?", "Which family of instruments is the guitar part of?", "snaarinstrumente", "strings"),
    F('family', "Watter groep instrumente is die harp deel van?", "Which family of instruments is the harp part of?", "snaarinstrumente", "strings"),
    F('family', "Watter groep instrumente is die tromme deel van?", "Which family of instruments are drums part of?", "slaginstrumente", "percussion"),
    F('family', "Watter groep instrumente is die driehoek deel van?", "Which family of instruments is the triangle part of?", "slaginstrumente", "percussion"),
    F('family', "Watter groep instrumente is die xilofoon deel van?", "Which family of instruments is the xylophone part of?", "slaginstrumente", "percussion"),
    F('family', "Watter groep instrumente is die trompet deel van?", "Which family of instruments is the trumpet part of?", "koperblasers", "brass"),
    F('family', "Watter groep instrumente is die tromboon deel van?", "Which family of instruments is the trombone part of?", "koperblasers", "brass"),
    F('family', "Watter groep instrumente is die blokfluit deel van?", "Which family of instruments is the recorder part of?", "houtblasers", "woodwind"),
    F('family', "Watter groep instrumente is die klavier deel van?", "Which family of instruments is the piano part of?", "klawerborde", "keyboard"),
    F('family', "Watter groep instrumente is die orrel deel van?", "Which family of instruments is the organ part of?", "klawerborde", "keyboard"),
    F('family', "Watter groep instrumente slaan, skud of skraap ons?", "Which family do we hit, shake or scrape?", "slaginstrumente", "percussion"),
    F('family', "Watter groep instrumente speel ons met gonsende lippe?", "Which family do we play with buzzing lips?", "koperblasers", "brass", true),
    F('family', "Watter groep instrumente is die fluit deel van, al is dit van metaal?", "Which family is the flute part of, even though it is made of metal?", "houtblasers", "woodwind", true),
    F('family', "Watter groep instrumente is die saksofoon deel van?", "Which family of instruments is the saxophone part of?", "houtblasers", "woodwind", true),
    F('family', "Watter groep instrumente het die meeste spelers in 'n orkes?", "Which family has the most players in an orchestra?", "snaarinstrumente", "strings", true),
    F('family', "Watter instrument het elke mens by hom?", "Which instrument does every person have with them?", "stem", "voice"),

    // ---- which instrument
    F('instrument', "Watter instrument speel ons met 'n strykstok?", "Which instrument do we play with a bow?", "viool", "violin"),
    F('instrument', "Watter instrument het gewoonlik ses snare en word gepluk of gestrum?", "Which instrument usually has six strings that we pluck or strum?", "kitaar", "guitar"),
    F('instrument', "Watter instrument het 'n gespande vel wat ons slaan?", "Which instrument has a stretched skin that we hit?", "drom", "drum"),
    F('instrument', "Watter blink koperinstrument het drie kleppe en 'n helder, harde klank?", "Which shiny brass instrument has three valves and a bright, loud sound?", "trompet", "trumpet"),
    F('instrument', "Watter lang, dun silwer instrument blaas ons oor die sygat?", "Which long, thin silver instrument do we blow across the side hole of?", "fluit", "flute"),
    F('instrument', "Watter groot instrument het 88 swart en wit toetse?", "Which big instrument has 88 black and white keys?", "klavier", "piano"),
    F('instrument', "Watter geboë metaalinstrument het 'n riet in die mondstuk en toetse?", "Which curved metal instrument has a reed in the mouthpiece and keys?", "saksofoon", "saxophone", true),
    F('instrument', "Watter klein metaalinstrument het drie kante?", "Which small metal instrument has three sides?", "driehoek", "triangle"),
    F('instrument', "Watter instrument het houtstawe van verskillende lengtes wat ons met stokkies slaan?", "Which instrument has wooden bars of different lengths that we hit with beaters?", "xilofoon", "xylophone"),
    F('instrument', "Watter instrument druk en trek ons soos 'n bal in en uit?", "Which instrument do we squeeze in and out while pressing buttons or keys?", "trekklavier", "accordion"),
    F('instrument', "Watter eenvoudige instrument leer baie kinders eerste op skool?", "Which simple wooden or plastic instrument do many children learn first at school?", "blokfluit", "recorder"),

    // ---- how a sound is made
    F('how', "Hoe speel ons 'n trompet?", "How do we play a trumpet?", "deur te blaas", "by blowing"),
    F('how', "Hoe speel ons 'n drom?", "How do we play a drum?", "deur te slaan", "by hitting"),
    F('how', "Hoe maak ons klank met marakas?", "How do we make sound with maracas?", "deur te skud", "by shaking"),
    F('how', "Hoe speel ons 'n harp?", "How do we play a harp?", "deur snare te pluk", "by plucking"),
    F('how', "Hoe speel ons gewoonlik 'n viool?", "How do we usually play a violin?", "met 'n strykstok", "with a bow"),
    F('how', "Hoe speel ons 'n klavier?", "How do we play a piano?", "deur toetse te druk", "by pressing keys"),
    F('how', "Hoe maak 'n koor musiek?", "How does a choir make music?", "deur te sing", "by singing"),

    // ---- tools
    F('tool', "Waarmee speel ons 'n viool?", "What do we use to play a violin?", "'n strykstok", "a bow"),
    F('tool', "Waarmee slaan ons 'n drom?", "What do we hit a drum with?", "tromstokkies", "drumsticks"),
    F('tool', "Wat swaai 'n dirigent in sy hand?", "What does a conductor wave in his or her hand?", "'n dirigeerstok", "a baton"),
    F('tool', "Waarin sing ons sodat meer mense ons kan hoor?", "What do we sing into so that more people can hear us?", "'n mikrofoon", "a microphone"),
    F('tool', "Wat sit ons oor ons ore om alleen na musiek te luister?", "What do we put over our ears to listen to music on our own?", "oorfone", "headphones"),
    F('tool', "Wat noem ons die stokkies met sagte koppe waarmee ons 'n marimba speel?", "What are the soft-headed sticks for playing a marimba called?", "slaanstokkies", "mallets"),
    F('tool', "Watter dun stukkie hout in 'n klarinet vibreer as ons blaas?", "Which thin piece of cane in a clarinet vibrates when we blow?", "riet", "reed", true),

    // ---- sound words
    F('sound', "'n Fluistering is baie ...", "A whisper is very ...", "sag", "soft"),
    F('sound', "'n Leeu se gebrul is ...", "A lion's roar is ...", "hard", "loud"),
    F('sound', "'n Muis se piepie is ...", "A mouse's squeak is ...", "hoog", "high"),
    F('sound', "'n Groot tuba se klank is ...", "A big tuba's sound is ...", "laag", "low"),
    F('sound', "'n Skilpad is ...", "A tortoise is ...", "stadig", "slow"),
    F('sound', "'n Jagluiperd is ...", "A cheetah is ...", "vinnig", "fast"),
    F('sound', "'n Handklap is ...", "A hand clap is ...", "kort", "short"),
    F('sound', "As ons 'n noot vier tellings lank hou, is dit ...", "If we hold a note for four counts, it is ...", "lang", "long"),
    F('sound', "Watter woord beteken die teenoorgestelde van sag?", "Which word is the opposite of soft?", "hard", "loud"),
    F('sound', "Watter woord beteken die teenoorgestelde van stadig?", "Which word is the opposite of slow?", "vinnig", "fast"),
    F('sound', "Watter klanke maak die regterkant van 'n klavier?", "What sounds do the keys on the right side of a piano make?", "hoog", "high"),
    F('sound', "Wat beteken forte in musiek?", "What does the word forte mean in music?", "hard", "loud", true),
    F('sound', "Wat beteken piano as 'n musiekwoord?", "What does the word piano mean when it tells us how to play?", "sag", "soft", true),

    // ---- music words
    F('term', "Hoe noem ons die deuntjie van 'n lied?", "What do we call the tune of a song?", "melodie", "melody"),
    F('term', "Hoe noem ons die bestendige polsslag in musiek waarop ons klap?", "What do we call the steady pulse in music that we clap along to?", "maat", "beat"),
    F('term', "Hoe noem ons 'n patroon van lang en kort klanke?", "What do we call a pattern of long and short sounds?", "ritme", "rhythm"),
    F('term', "Hoe noem ons die stilte in musiek?", "What do we call a silence in music?", "rus", "rest"),
    F('term', "Hoe noem ons die woorde van 'n lied?", "What do we call the words of a song?", "lirieke", "lyrics"),
    F('term', "Hoe noem ons hoe hoog of laag 'n noot klink?", "What do we call how high or low a note sounds?", "toonhoogte", "pitch"),
    F('term', "Hoe noem ons hoe hard of sag musiek is?", "What do we call how loud or soft music is?", "volume", "volume"),
    F('term', "Hoe noem ons hoe vinnig of stadig musiek is?", "What do we call how fast or slow music is?", "tempo", "tempo"),
    F('term', "Hoe noem ons verskillende note wat saam goed klink?", "What do we call different notes that sound nicely together?", "harmonie", "harmony", true),
    F('term', "Hoe noem ons die deel van 'n lied wat telkens herhaal word?", "What do we call the part of a song that is repeated again and again?", "refrein", "chorus", true),
    F('term', "Hoe noem ons 'n ry note wat trap vir trap op of af gaan?", "What do we call a row of notes going up or down step by step?", "toonleer", "scale", true),

    // ---- groups of players and singers
    F('group', "Hoe noem ons musiek wat een persoon speel of sing?", "What do we call music played or sung by one person?", "solo", "solo"),
    F('group', "Hoe noem ons musiek vir twee spelers of sangers?", "What do we call music for two players or singers?", "duet", "duet"),
    F('group', "Hoe noem ons musiek vir drie spelers of sangers?", "What do we call music for three players or singers?", "trio", "trio"),
    F('group', "Hoe noem ons musiek vir vier spelers of sangers?", "What do we call music for four players or singers?", "kwartet", "quartet", true),
    F('group', "Hoe noem ons 'n groot groep sangers?", "What do we call a big group of singers?", "koor", "choir"),
    F('group', "Hoe noem ons 'n groot groep wat op baie soorte instrumente saam speel?", "What do we call a big group that plays many kinds of instruments together?", "orkes", "orchestra"),
    F('group', "Hoe noem ons 'n klein groep wat popmusiek speel?", "What do we call a small group that plays pop songs together?", "band", "band"),

    // ---- people
    F('person', "Wie lei die orkes?", "Who leads the orchestra?", "dirigent", "conductor"),
    F('person', "Wie skryf musiek?", "Who writes music?", "komponis", "composer"),
    F('person', "Wie speel klavier?", "Who plays the piano?", "pianis", "pianist"),
    F('person', "Wie speel viool?", "Who plays the violin?", "violis", "violinist"),
    F('person', "Wie speel tromme?", "Who plays the drums?", "tromspeler", "drummer"),
    F('person', "Wie sing 'n lied?", "Who sings a song?", "sanger", "singer"),

    // ---- singing voices
    F('voice', "Wat is die hoogste sangstem van vroue en kinders?", "What is the highest singing voice of women and children?", "sopraan", "soprano", true),
    F('voice', "Wat is die laer stem van vroue in 'n koor?", "What is the lower voice of women in a choir?", "alt", "alto", true),
    F('voice', "Wat is die hoogste gewone stem van mans?", "What is the highest usual voice of men?", "tenoor", "tenor", true),
    F('voice', "Wat is die laagste stem van mans?", "What is the lowest voice of men?", "bas", "bass", true),
    F('voice', "Watter mansstem is tussen tenoor en bas?", "Which men's voice is between tenor and bass?", "bariton", "baritone", true),

    // ---- note values
    F('beats', "Hoeveel tellings is 'n kwartnoot werd?", "How many beats is a crotchet worth?", "1 telling", "1 beat"),
    F('beats', "Hoeveel tellings is 'n halfnoot werd?", "How many beats is a minim worth?", "2 tellings", "2 beats"),
    F('beats', "Hoeveel tellings is 'n heelnoot werd?", "How many beats is a semibreve worth?", "4 tellings", "4 beats"),
    F('beats', "Hoeveel tellings is 'n agstenoot werd?", "How many beats is a quaver worth?", "'n halwe telling", "half a beat", true),
    F('beats', "Hoeveel tellings is 'n gepunteerde halfnoot werd?", "How many beats is a dotted minim worth?", "3 tellings", "3 beats", true),
    F('beats', "Hoeveel tellings is 'n sestiendenoot werd?", "How many beats is a semiquaver worth?", "'n kwart telling", "a quarter of a beat", true),
    F('beats', "Hoeveel tellings het een maat van 'n wals?", "How many beats are in one bar of a waltz?", "3 tellings", "3 beats", true),
    F('beats', "Hoeveel tellings het een maat van 'n lied met vier tellings?", "How many beats are in one bar of a song counted in fours?", "4 tellings", "4 beats"),
    F('beats', "Hoe lank is stilte by 'n kwartnoot-rus?", "How long is the silence of a crotchet rest?", "1 telling", "1 beat", true),

    // ---- which note
    F('notename', "Hoe noem ons die noot wat een telling werd is?", "What is the note worth one beat called?", "kwartnoot", "crotchet"),
    F('notename', "Hoe noem ons die noot wat twee tellings werd is?", "What is the note worth two beats called?", "halfnoot", "minim"),
    F('notename', "Hoe noem ons die noot wat vier tellings werd is?", "What is the note worth four beats called?", "heelnoot", "semibreve"),
    F('notename', "Hoe noem ons die noot wat 'n halwe telling werd is?", "What is the note worth half a beat called?", "agstenoot", "quaver", true),
    F('notename', "Hoe noem ons die noot wat drie tellings werd is?", "What is the note worth three beats called?", "gepunteerde halfnoot", "dotted minim", true),
    F('notename', "Hoe noem ons die noot wat 'n kwart telling werd is?", "What is the note worth a quarter of a beat called?", "sestiendenoot", "semiquaver", true),

    // ---- do re mi
    F('solfa', "Watter noot kom ná do in do-re-mi?", "Which note comes after do in do-re-mi?", "re", "re"),
    F('solfa', "Watter noot kom ná re in do-re-mi?", "Which note comes after re in do-re-mi?", "mi", "mi"),
    F('solfa', "Watter noot kom ná mi in do-re-mi?", "Which note comes after mi in do-re-mi?", "fa", "fa"),
    F('solfa', "Watter noot kom ná fa in do-re-mi?", "Which note comes after fa in do-re-mi?", "so", "soh"),
    F('solfa', "Watter noot kom ná so in do-re-mi?", "Which note comes after soh in do-re-mi?", "la", "la"),
    F('solfa', "Watter noot kom ná la in do-re-mi?", "Which note comes after la in do-re-mi?", "ti", "ti"),
    F('solfa', "Met watter noot begin die toonleer van do-re-mi?", "Which note does the do-re-mi scale start on?", "do", "do"),
    F('solfa', "Watter noot kom net voor die hoë do?", "Which note comes just before the high do?", "ti", "ti", true),

    // ---- note letters
    F('letter', "Met watter letter begin die nootname?", "Which letter do the note names start with?", "A", "A"),
    F('letter', "Met watter letter eindig die nootname voordat dit weer by A begin?", "Which letter is the last note name before it starts again at A?", "G", "G"),
    F('letter', "Watter nootletter kom ná A?", "Which note letter comes after A?", "B", "B"),
    F('letter', "Watter nootletter kom ná C?", "Which note letter comes after C?", "D", "D"),
    F('letter', "Watter nootletter kom ná E?", "Which note letter comes after E?", "F", "F"),
    F('letter', "Watter wit klawer is links van die twee swart klawers?", "Which white key is just to the left of the two black keys on a piano?", "C", "C", true),

    // ---- music signs
    F('sign', "Hoe noem ons die vyf lyne waarop ons note skryf?", "What do we call the five lines that we write notes on?", "notebalk", "staff"),
    F('sign', "Hoe noem ons die krullerige teken aan die begin van die notebalk vir hoë note?", "What is the curly sign at the start of the staff for higher notes called?", "diskantsleutel", "treble clef"),
    F('sign', "Watter sleutel is vir lae note?", "Which clef is for lower notes?", "bassleutel", "bass clef", true),
    F('sign', "Hoe noem ons die reguit lyn wat musiek in mate verdeel?", "What do we call the straight line that divides music into bars?", "maatstreep", "bar line"),
    F('sign', "Hoe noem ons die twee syfers aan die begin wat wys hoeveel tellings in 'n maat is?", "What do we call the two numbers at the start that show how many beats are in a bar?", "maatteken", "time signature", true),
    F('sign', "Watter teken maak 'n noot 'n bietjie hoër?", "Which sign makes a note a little higher?", "kruis", "sharp", true),
    F('sign', "Watter teken maak 'n noot 'n bietjie laer?", "Which sign makes a note a little lower?", "mol", "flat", true),

    // ---- numbers
    F('number', "Hoeveel lyne het 'n notebalk?", "How many lines does a staff have?", "5", "5"),
    F('number', "Hoeveel snare het 'n viool?", "How many strings does a violin have?", "4", "4"),
    F('number', "Hoeveel snare het 'n gewone kitaar?", "How many strings does a standard guitar have?", "6", "6"),
    F('number', "Hoeveel verskillende letters gebruik ons vir nootname?", "How many different letters do we use for note names?", "7", "7"),
    F('number', "Hoeveel sangers of spelers is daar in 'n duet?", "How many players or singers are there in a duet?", "2", "2"),
    F('number', "Hoeveel toetse het 'n groot klavier?", "How many keys does a full-size piano have?", "88", "88", true),
    F('number', "Hoeveel note het die toonleer van do tot ti?", "How many different notes are there from do to ti?", "7", "7", true),

    // ---- composers
    F('composer', "Watter komponis het al as 'n klein kind van omtrent vyf jaar musiek geskryf?", "Which composer started writing music as a small child of about five?", "Mozart", "Mozart"),
    F('composer', "Watter komponis se eerste name was Ludwig van?", "Which composer's first names were Ludwig van?", "Beethoven", "Beethoven"),
    F('composer', "Watter komponis se eerste name was Johann Sebastian?", "Which composer's first names were Johann Sebastian?", "Bach", "Bach"),
    F('composer', "Watter komponis het steeds musiek geskryf al kon hy later nie goed hoor nie?", "Which composer kept writing music even though he could not hear well later in life?", "Beethoven", "Beethoven", true),
    F('composer', "Watter komponis het die musiek vir die ballet Die Neutbreker geskryf?", "Which composer wrote the music for the ballet The Nutcracker?", "Tsjaikowski", "Tchaikovsky", true),
    F('composer', "Watter komponis het Die Vier Seisoene geskryf?", "Which composer wrote The Four Seasons?", "Vivaldi", "Vivaldi", true),
    F('composer', "Watter Suid-Afrikaner het Nkosi Sikelel' iAfrika geskryf?", "Which South African wrote Nkosi Sikelel' iAfrika?", "Enoch Sontonga", "Enoch Sontonga", true),

    // ---- where from
    F('country', "In watter land is Mozart gebore?", "In which country was Mozart born?", "Oostenryk", "Austria", true),
    F('country', "In watter land is Beethoven gebore?", "In which country was Beethoven born?", "Duitsland", "Germany", true),
    F('country', "In watter land is Vivaldi gebore?", "In which country was Vivaldi born?", "Italië", "Italy", true),
    F('country', "In watter land is Tsjaikowski gebore?", "In which country was Tchaikovsky born?", "Rusland", "Russia", true),
    F('country', "Uit watter land kom Ladysmith Black Mambazo?", "Which country does Ladysmith Black Mambazo come from?", "Suid-Afrika", "South Africa"),
    F('country', "In watter land is die mbira veral tuis, by die Shona-mense?", "In which country is the mbira especially at home, among the Shona people?", "Zimbabwe", "Zimbabwe", true),

    // ---- songs
    F('song', "Watter liedjie gaan oor 'n ster in die lug?", "Which song is about a star in the sky?", "Twinkel, twinkel, klein sterretjie", "Twinkle, Twinkle, Little Star"),
    F('song', "Watter liedjie sing ons op iemand se verjaarsdag?", "Which song do we sing on someone's birthday?", "Happy Birthday", "Happy Birthday"),
    F('song', "Watter Kersliedjie gaan oor klokkies?", "Which Christmas song is about bells?", "Jingle Bells", "Jingle Bells"),
    F('song', "Watter liedjie gaan oor 'n boer met diere op sy plaas?", "Which song is about a farmer with animals on his farm?", "Old MacDonald", "Old MacDonald"),
    F('song', "Watter liedjie gaan oor 'n skaap en wol?", "Which song is about a sheep and wool?", "Baa Baa Black Sheep", "Baa Baa Black Sheep"),
    F('song', "Watter liedjie gaan oor 'n boot wat ons roei?", "Which song is about rowing a boat?", "Row, Row, Row Your Boat", "Row, Row, Row Your Boat"),
    F('song', "Watter bekende tradisionele Suid-Afrikaanse lied word deur mynwerkers en sportondersteuners gesing?", "Which well-known South African traditional song is sung by miners and sports fans?", "Shosholoza", "Shosholoza", true),

    // ---- South African instruments
    F('sa', "Watter Afrika-instrument het houtstawe wat ons met stokkies slaan, soos 'n groot xilofoon?", "Which African instrument has wooden bars that we hit with mallets, like a big xylophone?", "marimba", "marimba"),
    F('sa', "Watter Wes-Afrikaanse trom speel ons met die hande?", "Which West African drum do we play with our hands?", "djembe", "djembe"),
    F('sa', "Watter instrument het metaaltongetjies wat ons met die duime pluk?", "Which instrument has little metal tongues that we pluck with our thumbs?", "mbira", "mbira"),
    F('sa', "Watter instrument word van 'n koedoe se horing gemaak?", "Which instrument is made from the horn of a kudu?", "koedoehoring", "kudu horn"),
    F('sa', "Watter lang plastiekhoring blaas mense by sokkerwedstryde?", "Which long plastic horn do people blow at soccer matches?", "vuvuzela", "vuvuzela"),
    F('sa', "Watter klein metaalfluitjie het kwela-musiek bekend gemaak?", "Which small metal whistle made kwela music famous?", "pennyfluitjie", "penny whistle"),
    F('sa', "Watter klein sesvlakkige trekklavier word in boeremusiek gespeel?", "Which small six-sided squeezebox is played in boeremusiek?", "konsertina", "concertina"),

    // ---- South African music styles and groups
    F('sastyle', "Watter Suid-Afrikaanse dans dans mense met rubberstewels?", "Which South African dance do people dance in gumboots?", "gumboot-dans", "gumboot dance"),
    F('sastyle', "Watter musiekstyl met die pennyfluitjie het in die townships begin?", "Which music style, played on the penny whistle, started in the townships?", "kwela", "kwela", true),
    F('sastyle', "Watter musiekstyl gebruik die konsertina en is baie geliefd by Afrikaanse byeenkomste?", "Which music style uses the concertina and is loved at Afrikaans family gatherings?", "boeremusiek", "boeremusiek"),
    F('sastyle', "Watter sangstyl sing Ladysmith Black Mambazo sag en glad sonder instrumente?", "Which gentle singing style is sung by Ladysmith Black Mambazo?", "isicathamiya", "isicathamiya", true),
    F('sastyle', "Watter Suid-Afrikaanse manssanggroep is wêreldwyd bekend vir Zoeloe-harmonieë?", "Which South African group of men singers is famous around the world for Zulu harmonies?", "Ladysmith Black Mambazo", "Ladysmith Black Mambazo"),
    F('sastyle', "Watter bekende seunskoor is na berge in Suid-Afrika vernoem?", "Which famous boys' choir is named after mountains in South Africa?", "Drakensberg-seunskoor", "Drakensberg Boys' Choir", true),
  ],
};
