// Grammatik-Module und Dialoge, je Sprache.
// Frage: [Aufgabe mit ___, [Optionen], Index der richtigen Option, Erklärung]
// IDs: Modul-ID + Fragenummer. Neue Fragen nur ANHÄNGEN.

window.GRAMMAR = {
en: [
{ id:'ge1', lvl:'A0', unit:'u1', title:'a, an, the', rule:
`<p><b>the</b> = der, die, das (bestimmt). Es gibt nur <i>eine</i> Form.</p>
<p><b>a / an</b> = ein, eine. <b>an</b> steht vor einem Vokal-<i>Laut</i>: <i>an apple, an hour</i> – aber <i>a university</i> (gesprochen „ju…“).</p>
<p>Bei Berufen braucht man <b>a/an</b>: <i>I am a teacher.</i></p>`, q:[
['I eat ___ apple.',['a','an','the'],1,'„apple“ beginnt mit einem Vokal-Laut → an.'],
['She is ___ teacher.',['a','an','–'],0,'Bei Berufen steht im Englischen „a/an“.'],
['I need ___ hour.',['a','an'],1,'Bei „hour“ ist das h stumm → Vokal-Laut → an.'],
['He studies at ___ university.',['a','an'],0,'„university“ spricht man „ju…“ → Konsonant-Laut → a.'],
['Where is ___ station? (der Bahnhof, den wir kennen)',['a','the'],1,'Ein bestimmter, bekannter Bahnhof → the.'],
['I have ___ idea!',['a','an'],1,'„idea“ beginnt mit Vokal → an.'],
]},
{ id:'ge2', lvl:'A0', unit:'u1', title:'to be: am, is, are', rule:
`<p>„sein“ hat im Präsens drei Formen:</p>
<p><b>I am</b> · <b>you are</b> · <b>he/she/it is</b> · <b>we/you/they are</b></p>
<p>Kurzformen im Gespräch: <i>I'm, you're, he's, she's, it's, we're, they're</i>.</p>
<p>Verneinung mit <b>not</b>: <i>I am not tired. She isn't here.</i></p>`, q:[
['I ___ from Switzerland.',['am','is','are'],0,'Zu „I“ gehört immer „am“.'],
['She ___ my sister.',['am','is','are'],1,'he/she/it → is.'],
['They ___ in London.',['am','is','are'],2,'we/you/they → are.'],
['You ___ very nice.',['am','is','are'],2,'you → are (auch wenn nur eine Person gemeint ist).'],
['It ___ cold today.',['am','is','are'],1,'it → is.'],
['We ___ not tired.',['am','is','are'],2,'we → are; Verneinung: are not / aren\'t.'],
['___ you happy?',['Am','Is','Are'],2,'Frage: Verb nach vorne → Are you …?'],
]},
{ id:'ge3', lvl:'A1', unit:'u5', title:'Präsens: he/she/it + s', rule:
`<p>Im Simple Present hat das Verb nur bei <b>he/she/it</b> eine Endung: <b>-s</b>.</p>
<p><i>I work · you work · <b>she works</b> · we work · they work</i></p>
<p>Nach -o, -sh, -ch, -ss, -x: <b>-es</b> (<i>goes, watches</i>). Konsonant + y → <b>-ies</b> (<i>study → studies</i>). Unregelmässig: <i>have → has</i>.</p>`, q:[
['She ___ in an office.',['work','works','working'],1,'he/she/it → Verb + s.'],
['I ___ coffee every day.',['drink','drinks'],0,'Bei „I“ keine Endung.'],
['He ___ to school by bus.',['go','gos','goes'],2,'Nach -o kommt -es: goes.'],
['My brother ___ a car.',['have','has','haves'],1,'have → has bei he/she/it.'],
['They ___ English.',['speak','speaks'],0,'they → keine Endung.'],
['Anna ___ every evening.',['studys','studies','study'],1,'Konsonant + y → -ies: studies.'],
]},
{ id:'ge4', lvl:'A1', unit:'u5', title:'Verneinung & Fragen mit do/does', rule:
`<p>Normale Verben brauchen für Verneinung und Frage ein Hilfsverb: <b>do</b> bzw. <b>does</b> (he/she/it).</p>
<p><i>I <b>don't</b> like fish. She <b>doesn't</b> like fish.</i></p>
<p><i><b>Do</b> you speak German? <b>Does</b> he live here?</i></p>
<p>Nach does steht das Verb <b>ohne s</b>: <i>She doesn't work</i> (nicht „works“).</p>`, q:[
['I ___ like tea.',["don't","doesn't","not"],0,'I → do not / don\'t.'],
['She ___ eat meat.',["don't","doesn't","isn't"],1,'she → does not / doesn\'t.'],
['___ you speak German?',['Do','Does','Are'],0,'Frage mit you → Do.'],
['___ he live in Bern?',['Do','Does','Is'],1,'Frage mit he → Does.'],
["He doesn't ___ football.",['play','plays','playing'],0,'Nach does/doesn\'t: Grundform ohne s.'],
['Where ___ they work?',['do','does'],0,'they → do.'],
]},
{ id:'ge5', lvl:'A1', unit:'u3', title:'Mehrzahl (Plural)', rule:
`<p>Meistens: <b>+s</b> (<i>book → books</i>).</p>
<p>Nach -s, -sh, -ch, -x: <b>+es</b> (<i>box → boxes</i>). Konsonant + y: <b>-ies</b> (<i>city → cities</i>).</p>
<p>Unregelmässig: <i>child → children, man → men, woman → women, foot → feet, person → people</i>.</p>`, q:[
['one book – two ___',['book','books','bookes'],1,'Regelfall: +s.'],
['one child – two ___',['childs','childrens','children'],2,'Unregelmässig: children.'],
['one city – two ___',['citys','cities','cityes'],1,'Konsonant + y → -ies.'],
['one box – two ___',['boxs','boxes','boxen'],1,'Nach -x → -es.'],
['one man – two ___',['mans','men','mens'],1,'Unregelmässig: men.'],
['one foot – two ___',['foots','feet','feets'],1,'Unregelmässig: feet.'],
]},
{ id:'ge6', lvl:'A1', unit:'u3', title:'my, your, his, her …', rule:
`<p><b>my</b> mein · <b>your</b> dein/euer/Ihr · <b>his</b> sein (Mann) · <b>her</b> ihr (Frau) · <b>its</b> sein (Ding) · <b>our</b> unser · <b>their</b> ihr (Mehrzahl)</p>
<p>Die Form ändert sich nie – keine Endungen wie im Deutschen.</p>`, q:[
['Tom and ___ sister. (seine)',['his','her','its'],0,'Besitzer ist Tom (männlich) → his.'],
['Anna and ___ brother. (ihr)',['his','her','their'],1,'Besitzerin ist Anna → her.'],
['We love ___ house. (unser)',['our','their','your'],0,'we → our.'],
['They sell ___ car. (ihr Auto, Mehrzahl)',['her','their','there'],1,'they → their. „there“ heisst dort!'],
['What is ___ name? (dein)',['you','your',"you're"],1,'Besitz → your. „you\'re“ = you are.'],
]},
{ id:'ge7', lvl:'A1', unit:'u2', title:'in, on, at (Zeit)', rule:
`<p><b>at</b> + Uhrzeit: <i>at 7 o'clock, at night</i></p>
<p><b>on</b> + Tag/Datum: <i>on Monday, on 5 May</i></p>
<p><b>in</b> + Monat, Jahr, Jahreszeit, Tageszeit: <i>in July, in 2027, in winter, in the morning</i></p>`, q:[
['The film starts ___ eight o\'clock.',['in','on','at'],2,'Uhrzeit → at.'],
['I work ___ Monday.',['in','on','at'],1,'Wochentag → on.'],
['My birthday is ___ May.',['in','on','at'],0,'Monat → in.'],
['It snows ___ winter.',['in','on','at'],0,'Jahreszeit → in.'],
['I drink coffee ___ the morning.',['in','on','at'],0,'Tageszeit → in the morning.'],
['We go out ___ night.',['in','on','at'],2,'Feste Wendung: at night.'],
]},
{ id:'ge8', lvl:'A2', unit:'u11', title:'Present Progressive (gerade jetzt)', rule:
`<p>Was <b>gerade jetzt</b> passiert: <b>am/is/are + Verb-ing</b>.</p>
<p><i>I <b>am reading</b>. She <b>is cooking</b>. They <b>are playing</b>.</i></p>
<p>Gewohnheiten dagegen im Simple Present: <i>I read every day.</i></p>`, q:[
['Look! It ___ .',['rains','is raining','rain'],1,'„Look!“ → passiert gerade → is raining.'],
['I ___ TV right now.',['watch','am watching','watching'],1,'„right now“ → am + -ing.'],
['She ___ tennis every Sunday.',['plays','is playing'],0,'Gewohnheit („every Sunday“) → Simple Present.'],
['They ___ dinner at the moment.',['are having','have','is having'],0,'they → are + -ing.'],
['Listen! The baby ___ .',['cries','is crying','crying'],1,'„Listen!“ → gerade jetzt → is crying.'],
]},
{ id:'ge9', lvl:'A2', unit:'u12', title:'Vergangenheit: was/were & -ed', rule:
`<p>„sein“ in der Vergangenheit: <b>I/he/she/it was</b> · <b>you/we/they were</b>.</p>
<p>Regelmässige Verben: <b>+ed</b> (<i>work → worked, play → played</i>).</p>
<p>Häufige unregelmässige: <i>go → went, have → had, see → saw, eat → ate</i>.</p>`, q:[
['Yesterday I ___ tired.',['was','were','am'],0,'I → was.'],
['We ___ in Amsterdam last week.',['was','were'],1,'we → were.'],
['She ___ all day yesterday.',['work','worked','works'],1,'Vergangenheit regelmässig: +ed.'],
['Last summer we ___ to Spain.',['goed','went','go'],1,'Unregelmässig: go → went.'],
['I ___ a great film on Sunday.',['saw','seed','see'],0,'Unregelmässig: see → saw.'],
]},
{ id:'ge10', lvl:'A2', unit:'u5', title:'can & can\'t', rule:
`<p><b>can</b> = können. Es bleibt immer gleich – <b>kein -s</b>, kein „to“ danach.</p>
<p><i>She <b>can</b> swim. I <b>can't</b> (cannot) drive. <b>Can</b> you help me?</i></p>`, q:[
['She ___ speak French.',['can','cans','can to'],0,'„can“ bekommt nie ein -s.'],
['I can ___ the guitar.',['play','to play','plays'],0,'Nach can: Grundform ohne „to“.'],
['___ you help me, please?',['Can','Do','Are'],0,'Bitte/Frage nach Fähigkeit → Can you …?'],
["He ___ drive. He has no licence.",["can","can't"],1,'Er hat keinen Führerschein → can\'t.'],
]}
],
nl: [
{ id:'gn1', lvl:'A0', unit:'u1', title:'de oder het?', rule:
`<p>Niederländisch hat zwei Artikel: <b>de</b> (männlich + weiblich) und <b>het</b> (sächlich).</p>
<p>Etwa 2/3 der Wörter sind <b>de</b>-Wörter. Lerne jedes Nomen <b>mit</b> Artikel.</p>
<p>Fixe Regeln: <b>Mehrzahl → immer de</b> (<i>de huizen</i>). <b>Verkleinerung (-je) → immer het</b> (<i>het huisje</i>).</p>
<p><b>een</b> = ein/eine (für beide).</p>`, q:[
['___ huis (das Haus)',['de','het'],1,'„huis“ ist ein het-Wort.'],
['___ man (der Mann)',['de','het'],0,'Personen sind meist de-Wörter.'],
['___ huizen (die Häuser)',['de','het'],0,'Mehrzahl ist IMMER de.'],
['___ huisje (das Häuschen)',['de','het'],1,'Verkleinerungen auf -je sind IMMER het.'],
['___ kind (das Kind)',['de','het'],1,'„kind“ ist ein het-Wort – wie im Deutschen „das Kind“.'],
['___ fiets (das Fahrrad)',['de','het'],0,'„fiets“ ist ein de-Wort, obwohl es im Deutschen „das“ heisst.'],
['___ meisje (das Mädchen)',['de','het'],1,'Endung -je → het.'],
]},
{ id:'gn2', lvl:'A0', unit:'u1', title:'zijn (sein)', rule:
`<p><b>ik ben</b> · <b>jij bent</b> · <b>u bent</b> · <b>hij/zij/het is</b> · <b>wij zijn</b> · <b>jullie zijn</b> · <b>zij zijn</b></p>
<p>Frage: Verb nach vorne. Steht <b>jij</b> hinter dem Verb, fällt das <b>-t</b> weg: <i>Jij bent … → <b>Ben jij</b> …?</i></p>`, q:[
['Ik ___ moe.',['ben','bent','is'],0,'ik → ben.'],
['Jij ___ aardig.',['ben','bent','zijn'],1,'jij → bent.'],
['Hij ___ mijn broer.',['ben','is','zijn'],1,'hij/zij/het → is.'],
['Wij ___ vrienden.',['is','bent','zijn'],2,'wij → zijn.'],
['___ jij moe?',['Ben','Bent','Is'],0,'Inversion: Wenn jij nach dem Verb steht, fällt das -t weg → Ben jij?'],
['Jullie ___ laat.',['bent','zijn','is'],1,'jullie → zijn.'],
]},
{ id:'gn3', lvl:'A0', unit:'u1', title:'hebben (haben)', rule:
`<p><b>ik heb</b> · <b>jij hebt</b> · <b>u hebt/heeft</b> · <b>hij/zij heeft</b> · <b>wij/jullie/zij hebben</b></p>
<p>Frage: <i><b>Heb jij</b> tijd?</i> (das -t fällt weg).</p>`, q:[
['Ik ___ honger.',['heb','hebt','heeft'],0,'ik → heb.'],
['Zij (sie, Einzahl) ___ een kat.',['hebt','heeft','hebben'],1,'hij/zij → heeft (unregelmässig).'],
['Wij ___ tijd.',['heeft','hebben','heb'],1,'wij → hebben.'],
['___ jij een fiets?',['Heb','Hebt','Heeft'],0,'Inversion mit jij → -t fällt weg: Heb jij?'],
['Jij ___ dorst.',['heb','hebt','heeft'],1,'jij (vor dem Verb) → hebt.'],
]},
{ id:'gn4', lvl:'A1', unit:'u5', title:'Präsens: Stamm + t', rule:
`<p>Stamm = Infinitiv ohne <b>-en</b>: <i>werken → werk</i>.</p>
<p><b>ik werk</b> · <b>jij werkt</b> · <b>hij werkt</b> · <b>wij/jullie/zij werken</b></p>
<p>Schreibregel: <i>lopen → ik l<b>oo</b>p</i> (langer Vokal bleibt lang), <i>zitten → ik z<b>i</b>t</i> (kein Doppel-Konsonant am Ende). Endet der Stamm auf -t, kein zweites t: <i>hij zit</i>.</p>
<p>Frage mit jij: kein -t → <i><b>Werk jij</b>?</i></p>`, q:[
['Ik ___ in Utrecht. (werken)',['werk','werkt','werken'],0,'ik → Stamm: werk.'],
['Hij ___ Nederlands. (leren)',['leer','leert','leren'],1,'hij → Stamm + t: leert.'],
['Wij ___ graag. (koken)',['kook','kookt','koken'],2,'wij → Infinitiv: koken.'],
['Ik ___ naar huis. (lopen)',['lop','loop','loopt'],1,'Langer Vokal bleibt lang → loop.'],
['___ jij vandaag? (werken)',['Werk','Werkt','Werken'],0,'jij nach dem Verb → kein -t: Werk jij?'],
['Zij ___ op de bank. (zitten)',['zit','zitt','zitten'],0,'Stamm zit + t → zit (kein doppeltes t).'],
]},
{ id:'gn5', lvl:'A1', unit:'u4', title:'niet oder geen?', rule:
`<p><b>geen</b> = kein/keine – vor Nomen <i>ohne</i> bestimmten Artikel: <i>Ik heb <b>geen</b> auto.</i></p>
<p><b>niet</b> = nicht – in allen anderen Fällen: <i>Ik werk <b>niet</b>. De auto is <b>niet</b> nieuw.</i></p>`, q:[
['Ik heb ___ tijd.',['niet','geen'],1,'Nomen ohne Artikel → geen.'],
['Ik ben ___ moe.',['niet','geen'],0,'Vor Adjektiv → niet.'],
['Hij eet ___ vlees.',['niet','geen'],1,'„vlees“ ohne Artikel → geen.'],
['Wij werken ___ .',['niet','geen'],0,'Verb verneinen → niet.'],
['De film is ___ saai.',['niet','geen'],0,'Adjektiv → niet.'],
['Zij heeft ___ broer.',['niet','geen'],1,'„een broer“ → geen broer.'],
]},
{ id:'gn6', lvl:'A1', unit:'u3', title:'Mehrzahl: -en oder -s', rule:
`<p>Meistens <b>-en</b>: <i>boek → boeken, fiets → fietsen</i>.</p>
<p>Nach unbetontem <b>-el, -er, -em, -en, -je</b>: <b>-s</b> (<i>tafel → tafels, meisje → meisjes</i>).</p>
<p>Wörter auf Vokal wie -a, -o, -u: <b>-'s</b> (<i>auto → auto's</i>).</p>
<p>Langer Vokal: <i>boom → bomen</i>. Kurzer Vokal: Konsonant verdoppeln: <i>bus → bussen</i>.</p>`, q:[
['één boek – twee ___',['boeks','boeken'],1,'Regelfall: -en.'],
['één tafel – twee ___',['tafelen','tafels'],1,'Unbetontes -el → -s.'],
['één auto – twee ___',["autos","auto's","autoen"],1,'Auf -o → -\'s.'],
['één kind – twee ___',['kinds','kinderen','kinden'],1,'Unregelmässig: kinderen.'],
['één bus – twee ___',['busen','bussen','buss'],1,'Kurzer Vokal → Konsonant verdoppeln: bussen.'],
['één meisje – twee ___',['meisjes','meisjen'],0,'-je → -s.'],
]},
{ id:'gn7', lvl:'A1', unit:'u3', title:'mijn, jouw, zijn, haar …', rule:
`<p><b>mijn</b> mein · <b>jouw/je</b> dein · <b>uw</b> Ihr · <b>zijn</b> sein · <b>haar</b> ihr · <b>ons/onze</b> unser · <b>jullie</b> euer · <b>hun</b> ihr (Mehrzahl)</p>
<p><b>ons</b> vor het-Wörtern (<i>ons huis</i>), <b>onze</b> vor de-Wörtern und Mehrzahl (<i>onze auto</i>).</p>`, q:[
['Dit is ___ moeder. (meine)',['mijn','zijn','haar'],0,'mein → mijn.'],
['Lisa en ___ broer. (ihr)',['zijn','haar','hun'],1,'Besitzerin Lisa → haar.'],
['Tom en ___ zus. (seine)',['zijn','haar','jouw'],0,'Besitzer Tom → zijn.'],
['___ huis is groot. (unser, het huis)',['Ons','Onze'],0,'het-Wort → ons.'],
['___ auto is oud. (unser, de auto)',['Ons','Onze'],1,'de-Wort → onze.'],
['Ze verkopen ___ huis. (ihr, Mehrzahl)',['haar','hun','zijn'],1,'Mehrere Besitzer → hun.'],
]},
{ id:'gn8', lvl:'A1', unit:'u5', title:'Satzbau: Verb an Position 2', rule:
`<p>Wie im Deutschen steht das Verb im Hauptsatz an <b>Position 2</b>.</p>
<p><i>Ik ga morgen naar Amsterdam.</i> → <i>Morgen <b>ga</b> ik naar Amsterdam.</i></p>
<p>Nach <b>omdat, dat, als</b> geht das Verb ans <b>Ende</b>: <i>… omdat ik ziek <b>ben</b>.</i></p>`, q:[
['Morgen ___ naar Amsterdam.',['ik ga','ga ik'],1,'Verb an Position 2 → Morgen ga ik …'],
['Vandaag ___ thuis.',['werk ik','ik werk'],0,'Zeitangabe vorne → Verb, dann Subjekt.'],
['Ik blijf thuis, omdat ik ziek ___ .',['ben','is','zijn'],0,'Nach omdat: Verb am Ende, ik → ben.'],
['Soms ___ ik vis.',['eet','eten'],0,'Verb an Position 2 und konjugiert: ik eet.'],
['Ik denk dat het ___ .',['regent','regenen'],0,'Nach dat: Verb ans Ende, het → regent.'],
]},
{ id:'gn9', lvl:'A2', unit:'u12', title:'Perfekt: hebben/zijn + ge…', rule:
`<p>Gebildet wie im Deutschen: <b>hebben</b> oder <b>zijn</b> + Partizip am Satzende.</p>
<p>Regelmässig: <b>ge + Stamm + t/d</b>. „t“ wenn der Stamm auf einen Laut aus <b>’t kofschip</b> endet (t, k, f, s, ch, p): <i>werken → gewerkt</i>, sonst „d“: <i>spelen → gespeeld</i>.</p>
<p>Bewegung zu einem Ziel / Zustandsänderung → <b>zijn</b>: <i>Ik ben naar huis gegaan.</i></p>`, q:[
['Ik heb gisteren ___ . (werken)',['gewerkt','gewerkd','werkt'],0,'werk endet auf k (’t kofschip) → gewerkt.'],
['Wij hebben voetbal ___ . (spelen)',['gespeelt','gespeeld'],1,'speel endet auf l (nicht in ’t kofschip) → gespeeld.'],
['Hij ___ naar Amsterdam gegaan.',['heeft','is'],1,'Bewegung zu einem Ziel → zijn: is gegaan.'],
['Ik ___ een boek gelezen.',['heb','ben'],0,'lezen → hebben: heb gelezen.'],
['Wat ___ je gedaan?',['heb','ben','is'],0,'doen → hebben; Inversion mit je → heb je.'],
]},
{ id:'gn10', lvl:'A2', unit:'u11', title:'Verkleinerung: -je', rule:
`<p>Niederländer verkleinern sehr oft – es klingt freundlich oder locker.</p>
<p>Meist <b>-je</b>: <i>huis → huisje</i>. Nach m: <b>-pje</b> (<i>boom → boompje</i>). Nach Vokal oder l/n/r: <b>-tje</b> (<i>auto → autootje, tafel → tafeltje</i>).</p>
<p>Verkleinerungen sind <b>immer het</b>-Wörter.</p>`, q:[
['een klein huis = een ___',['huisje','huistje','huispje'],0,'Normalfall: -je.'],
['een klein biertje → ___ biertje',['de','het'],1,'Verkleinerungen sind immer het.'],
['een kleine boom = een ___',['boomje','boompje','boomtje'],1,'Nach -m → -pje.'],
['een kleine tafel = een ___',['tafeltje','tafelje'],0,'Nach -l (unbetont) → -tje.'],
]}
]
};

// Mini-Dialoge: Zeile = [Sprecher A|B, Text, Deutsch]
window.DIALOGS = {
en: [
{ id:'de1', unit:'u1', lvl:'A0', title:'Neu in der Sprachschule', lines:[
['A','Hi! My name is Sarah. What\'s your name?','Hallo! Ich heisse Sarah. Wie heisst du?'],
['B','Hi Sarah, I\'m Luca. Nice to meet you.','Hallo Sarah, ich bin Luca. Freut mich.'],
['A','Nice to meet you too. Where are you from?','Freut mich auch. Woher kommst du?'],
['B','I\'m from Switzerland. And you?','Ich komme aus der Schweiz. Und du?'],
['A','I\'m from Manchester. How are you?','Ich komme aus Manchester. Wie geht es dir?'],
['B','I\'m fine, thanks. A bit tired.','Mir geht\'s gut, danke. Ein bisschen müde.'] ], q:[
['Woher kommt Luca?',['Aus der Schweiz','Aus Manchester','Aus London'],0],
['Wie geht es Luca?',['Gut, aber etwas müde','Schlecht','Er ist krank'],0] ]},
{ id:'de2', unit:'u4', lvl:'A0', title:'Im Café', lines:[
['A','Good morning! What would you like?','Guten Morgen! Was möchten Sie?'],
['B','Good morning. A coffee, please.','Guten Morgen. Einen Kaffee, bitte.'],
['A','With milk?','Mit Milch?'],
['B','Yes, please. And a croissant. How much is it?','Ja, bitte. Und ein Croissant. Was kostet das?'],
['A','That\'s five pounds twenty.','Das macht fünf Pfund zwanzig.'],
['B','Here you are. Thank you!','Bitte schön. Danke!'] ], q:[
['Was bestellt B?',['Kaffee mit Milch und ein Croissant','Tee und Kuchen','Nur Wasser'],0],
['Wie viel kostet es?',['£5.20','£2.50','£12'],0] ]},
{ id:'de3', unit:'u6', lvl:'A1', title:'Nach dem Weg fragen', lines:[
['A','Excuse me, how do I get to the station?','Entschuldigung, wie komme ich zum Bahnhof?'],
['B','Go straight on and then turn left at the traffic lights.','Gehen Sie geradeaus und dann an der Ampel links.'],
['A','Is it far?','Ist es weit?'],
['B','No, it\'s near. About five minutes on foot.','Nein, es ist nah. Etwa fünf Minuten zu Fuss.'],
['A','Thank you very much!','Vielen Dank!'],
['B','You\'re welcome.','Gern geschehen.'] ], q:[
['Wo muss A abbiegen?',['An der Ampel links','An der Ecke rechts','Gar nicht'],0],
['Wie lange dauert es zu Fuss?',['Etwa fünf Minuten','Eine Stunde','Zwanzig Minuten'],0] ]},
{ id:'de4', unit:'u10', lvl:'A2', title:'Beim Arzt', lines:[
['A','Good afternoon. What\'s the problem?','Guten Tag. Was ist das Problem?'],
['B','I have a headache and a fever.','Ich habe Kopfschmerzen und Fieber.'],
['A','Since when?','Seit wann?'],
['B','Since yesterday. And my back hurts too.','Seit gestern. Und mein Rücken tut auch weh.'],
['A','I think it\'s a cold. Take this medicine and stay in bed.','Ich glaube, es ist eine Erkältung. Nehmen Sie dieses Medikament und bleiben Sie im Bett.'] ], q:[
['Was tut B weh?',['Kopf und Rücken','Fuss und Arm','Bauch'],0],
['Was soll B tun?',['Medikament nehmen und im Bett bleiben','Sport machen','Nichts'],0] ]}
],
nl: [
{ id:'dn1', unit:'u1', lvl:'A0', title:'Neu in der Sprachschule', lines:[
['A','Hoi! Ik heet Sanne. Hoe heet jij?','Hallo! Ich heisse Sanne. Wie heisst du?'],
['B','Hoi Sanne, ik ben Luca. Leuk je te ontmoeten.','Hallo Sanne, ich bin Luca. Freut mich.'],
['A','Insgelijks! Waar kom je vandaan?','Gleichfalls! Woher kommst du?'],
['B','Ik kom uit Zwitserland. En jij?','Ich komme aus der Schweiz. Und du?'],
['A','Ik kom uit Utrecht. Hoe gaat het met je?','Ich komme aus Utrecht. Wie geht es dir?'],
['B','Goed, dank je. Een beetje moe.','Gut, danke. Ein bisschen müde.'] ], q:[
['Woher kommt Luca?',['Aus der Schweiz','Aus Utrecht','Aus Amsterdam'],0],
['Wie geht es Luca?',['Gut, aber etwas müde','Schlecht','Er ist krank'],0] ]},
{ id:'dn2', unit:'u4', lvl:'A0', title:'Im Café', lines:[
['A','Goedemorgen! Wat wilt u?','Guten Morgen! Was möchten Sie?'],
['B','Goedemorgen. Een koffie, alstublieft.','Guten Morgen. Einen Kaffee, bitte.'],
['A','Met melk?','Mit Milch?'],
['B','Ja, graag. En een croissant. Hoeveel kost het?','Ja, gern. Und ein Croissant. Was kostet das?'],
['A','Dat is vijf euro twintig.','Das macht fünf Euro zwanzig.'],
['B','Alstublieft. Kan ik pinnen?','Bitte schön. Kann ich mit Karte zahlen?'],
['A','Ja, natuurlijk. Dank u wel!','Ja, natürlich. Vielen Dank!'] ], q:[
['Was bestellt B?',['Kaffee mit Milch und ein Croissant','Tee und Kuchen','Nur Wasser'],0],
['Wie bezahlt B?',['Mit Karte','Bar','Gar nicht'],0] ]},
{ id:'dn3', unit:'u6', lvl:'A1', title:'Nach dem Weg fragen', lines:[
['A','Pardon, hoe kom ik bij het station?','Entschuldigung, wie komme ich zum Bahnhof?'],
['B','Ga rechtdoor en dan bij het stoplicht links.','Gehen Sie geradeaus und dann an der Ampel links.'],
['A','Is het ver?','Ist es weit?'],
['B','Nee, het is dichtbij. Ongeveer vijf minuten lopen.','Nein, es ist nah. Etwa fünf Minuten zu Fuss.'],
['A','Heel erg bedankt!','Vielen Dank!'],
['B','Graag gedaan.','Gern geschehen.'] ], q:[
['Wo muss A abbiegen?',['An der Ampel links','An der Ecke rechts','Gar nicht'],0],
['Wie lange dauert es zu Fuss?',['Etwa fünf Minuten','Eine Stunde','Zwanzig Minuten'],0] ]},
{ id:'dn4', unit:'u10', lvl:'A2', title:'Beim Arzt', lines:[
['A','Goedemiddag. Wat is het probleem?','Guten Tag. Was ist das Problem?'],
['B','Ik heb hoofdpijn en koorts.','Ich habe Kopfschmerzen und Fieber.'],
['A','Sinds wanneer?','Seit wann?'],
['B','Sinds gisteren. En mijn rug doet ook pijn.','Seit gestern. Und mein Rücken tut auch weh.'],
['A','Ik denk dat het griep is. Neem dit medicijn en blijf in bed.','Ich glaube, es ist eine Grippe. Nehmen Sie dieses Medikament und bleiben Sie im Bett.'] ], q:[
['Was tut B weh?',['Kopf und Rücken','Fuss und Arm','Bauch'],0],
['Was soll B tun?',['Medikament nehmen und im Bett bleiben','Sport machen','Nichts'],0] ]}
]
};
