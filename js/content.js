// Lernstoff: Deutsch → Englisch / Niederländisch (Anfänger A0–A2)
// Jede Zeile: Deutsch | Englisch | Niederländisch | Beispiel DE | Beispiel EN | Beispiel NL | Tipp EN | Tipp NL
// Mehrere richtige Antworten mit " / " trennen. Die erste wird angezeigt und vorgelesen.
// {L} im deutschen Text = Name der Zielsprache.
// IDs entstehen aus Lektion + Zeilennummer: neue Zeilen nur ANHÄNGEN, damit gespeicherter Fortschritt passt.

window.COURSE = [
{ id:'u1', title:'Erste Schritte', lvl:'A0', goal:'Begrüssen, sich vorstellen, einfach reagieren', lessons:[
{ id:'u1l1', title:'Begrüssen & Verabschieden', goal:'Du kannst jemanden begrüssen, dich verabschieden und dich bedanken.', items:`
Hallo|hello / hi|hallo / hoi|Hallo, wie geht's?|Hello, how are you?|Hallo, hoe gaat het?||„hoi“ ist locker – wie „hi“.
Guten Morgen|good morning|goedemorgen|Guten Morgen, Anna!|Good morning, Anna!|Goedemorgen, Anna!||Das „g“ spricht man rau wie „ch“ in „ach“.
Guten Nachmittag|good afternoon|goedemiddag|Guten Nachmittag, Herr Brown.|Good afternoon, Mr Brown.|Goedemiddag, meneer Brown.|„Good afternoon“ sagt man ab etwa 12 Uhr.|
Guten Abend|good evening|goedenavond|Guten Abend, wie geht es Ihnen?|Good evening, how are you?|Goedenavond, hoe gaat het met u?||
Gute Nacht|good night|welterusten / goedenacht|Gute Nacht, schlaf gut!|Good night, sleep well!|Welterusten, slaap lekker!|„Good night“ nur zum Verabschieden am Abend, nicht zur Begrüssung.|„Welterusten“ sagt man, wenn jemand schlafen geht.
Tschüss|bye / goodbye|doei / dag|Tschüss, bis morgen!|Bye, see you tomorrow!|Doei, tot morgen!||„doei“ ist locker, „dag“ geht fast immer.
Auf Wiedersehen|goodbye|tot ziens|Auf Wiedersehen und danke!|Goodbye and thank you!|Tot ziens en bedankt!||
Bis später|see you later|tot later / tot straks|Bis später im Café!|See you later at the café!|Tot straks in het café!||„tot straks“ = bis gleich, am selben Tag.
Bis morgen|see you tomorrow|tot morgen|Danke, bis morgen!|Thanks, see you tomorrow!|Bedankt, tot morgen!||
Danke|thank you / thanks|dank je / dank je wel / bedankt|Danke für den Kaffee.|Thank you for the coffee.|Bedankt voor de koffie.||Höflich (Sie): „dank u wel“.
Bitte (wenn man etwas möchte)|please|alsjeblieft / alstublieft|Ein Wasser, bitte.|A water, please.|Een water, alsjeblieft.|„please“ steht oft am Satzende.|„alstublieft“ ist die höfliche Sie-Form.
Gern geschehen|you're welcome / you are welcome|graag gedaan|„Danke!“ – „Gern geschehen!“|“Thanks!” – “You're welcome!”|„Bedankt!“ – „Graag gedaan!“||
Entschuldigung|sorry / excuse me|sorry / pardon|Entschuldigung, wo ist der Bahnhof?|Excuse me, where is the station?|Pardon, waar is het station?|„excuse me“ um jemanden anzusprechen, „sorry“ wenn man etwas falsch gemacht hat.|
ja|yes|ja|Ja, gern.|Yes, please.|Ja, graag.||
nein|no|nee|Nein, danke.|No, thank you.|Nee, dank je.||Achtung: „nee“ heisst nein, nicht „nie“.
`},
{ id:'u1l2', title:'Sich vorstellen', goal:'Du kannst sagen, wie du heisst, woher du kommst und wie es dir geht.', items:`
Ich heisse …|my name is … / I'm … / I am …|ik heet … / mijn naam is …|Ich heisse Tom.|My name is Tom.|Ik heet Tom.||
Wie heisst du?|what's your name? / what is your name?|hoe heet je? / wat is je naam?|Hallo! Wie heisst du?|Hi! What's your name?|Hoi! Hoe heet je?||
Freut mich.|nice to meet you|leuk je te ontmoeten / aangenaam|Ich bin Lisa. Freut mich!|I'm Lisa. Nice to meet you!|Ik ben Lisa. Leuk je te ontmoeten!||„aangenaam“ ist eher formell.
Woher kommst du?|where are you from?|waar kom je vandaan?|Woher kommst du, Paul?|Where are you from, Paul?|Waar kom je vandaan, Paul?||
Ich komme aus der Schweiz.|I'm from Switzerland. / I am from Switzerland. / I come from Switzerland.|ik kom uit Zwitserland.|Ich komme aus der Schweiz, aus Bern.|I'm from Switzerland, from Bern.|Ik kom uit Zwitserland, uit Bern.||
Ich wohne in …|I live in …|ik woon in …|Ich wohne in Zürich.|I live in Zurich.|Ik woon in Zürich.||
Wie geht es dir?|how are you?|hoe gaat het? / hoe gaat het met je?|Hallo Mia, wie geht es dir?|Hi Mia, how are you?|Hoi Mia, hoe gaat het met je?||
Mir geht es gut.|I'm fine. / I'm good. / I am fine. / I am good.|het gaat goed. / goed.|Danke, mir geht es gut.|Thanks, I'm fine.|Dank je, het gaat goed.||
Und dir?|and you?|en met jou? / en jij?|Mir geht es gut, und dir?|I'm fine, and you?|Het gaat goed, en met jou?||
Ich spreche ein bisschen {L}.|I speak a little English.|ik spreek een beetje Nederlands.|Ich spreche ein bisschen {L}.|I speak a little English.|Ik spreek een beetje Nederlands.|Sprachen schreibt man im Englischen immer gross: English, German.|Sprachen schreibt man gross: Nederlands, Duits.
Ich verstehe nicht.|I don't understand. / I do not understand.|ik begrijp het niet. / ik snap het niet.|Entschuldigung, ich verstehe nicht.|Sorry, I don't understand.|Sorry, ik begrijp het niet.||
Kannst du das wiederholen?|can you repeat that? / could you repeat that?|kun je dat herhalen?|Kannst du das bitte wiederholen?|Can you repeat that, please?|Kun je dat herhalen, alsjeblieft?||
Langsamer, bitte.|slower, please. / more slowly, please.|langzamer, alsjeblieft.|Langsamer, bitte. Ich lerne noch.|Slower, please. I'm still learning.|Langzamer, alsjeblieft. Ik leer nog.||
`},
{ id:'u1l3', title:'Personen: ich, du, wir …', goal:'Du kennst die persönlichen Fürwörter.', items:`
ich|I|ik|Ich bin müde.|I am tired.|Ik ben moe.|„I“ schreibt man immer gross.|
du|you|jij / je|Du bist nett.|You are nice.|Jij bent aardig.|„you“ heisst du, ihr UND Sie.|„jij“ betont, „je“ unbetont.
er|he|hij|Er ist mein Bruder.|He is my brother.|Hij is mijn broer.||
sie (eine Frau)|she|zij / ze|Sie ist Lehrerin.|She is a teacher.|Zij is lerares.||
es|it|het|Es ist kalt.|It is cold.|Het is koud.||
wir|we|wij / we|Wir sind Freunde.|We are friends.|Wij zijn vrienden.||
ihr|you|jullie|Ihr seid spät dran.|You are late.|Jullie zijn laat.|Im Englischen auch „you“.|
sie (mehrere)|they|zij / ze|Sie sind in Amsterdam.|They are in Amsterdam.|Zij zijn in Amsterdam.||
Sie (höflich)|you|u|Wie heissen Sie?|What is your name?|Hoe heet u?|Englisch hat keine Höflichkeitsform – immer „you“.|„u“ = höfliches Sie.
`}
]},

{ id:'u2', title:'Zahlen & Zeit', lvl:'A0', goal:'Zählen, Wochentage, Uhrzeit, Monate', lessons:[
{ id:'u2l1', title:'Zahlen 0–10', goal:'Du kannst von 0 bis 10 zählen.', items:`
null|zero|nul|Null Fehler!|Zero mistakes!|Nul fouten!||
eins|one|één / een|Ein Kaffee, bitte.|One coffee, please.|Eén koffie, alstublieft.||Als Zahl oft mit Akzent geschrieben: „één“.
zwei|two|twee|Zwei Tickets, bitte.|Two tickets, please.|Twee kaartjes, alstublieft.||
drei|three|drie|Ich habe drei Brüder.|I have three brothers.|Ik heb drie broers.|„th“: Zunge leicht zwischen die Zähne.|
vier|four|vier|Wir sind zu viert.|There are four of us.|We zijn met z'n vieren.||
fünf|five|vijf|Fünf Minuten, bitte.|Five minutes, please.|Vijf minuten, alstublieft.||„ij“ klingt ähnlich wie „ei“.
sechs|six|zes|Es ist sechs Uhr.|It's six o'clock.|Het is zes uur.||
sieben|seven|zeven|Sieben Tage pro Woche.|Seven days a week.|Zeven dagen per week.||
acht|eight|acht|Acht Euro.|Eight euros.|Acht euro.||
neun|nine|negen|Neun Uhr.|Nine o'clock.|Negen uur.||
zehn|ten|tien|Zehn Fragen.|Ten questions.|Tien vragen.||
`},
{ id:'u2l2', title:'Zahlen 11–100', goal:'Du kannst Preise und Alter verstehen.', items:`
elf|eleven|elf|Ich bin elf Jahre alt.|I am eleven years old.|Ik ben elf jaar oud.||
zwölf|twelve|twaalf|Zwölf Eier.|Twelve eggs.|Twaalf eieren.||
dreizehn|thirteen|dertien|Dreizehn Euro.|Thirteen euros.|Dertien euro.||
fünfzehn|fifteen|vijftien|Fünfzehn Minuten.|Fifteen minutes.|Vijftien minuten.||
zwanzig|twenty|twintig|Zwanzig Franken.|Twenty francs.|Twintig frank.||
einundzwanzig|twenty-one|eenentwintig|Ich bin einundzwanzig.|I'm twenty-one.|Ik ben eenentwintig.|Im Englischen kommt der Zehner zuerst: twenty-one.|Wie im Deutschen: zuerst die Einer, dann der Zehner.
dreissig|thirty|dertig|Dreissig Grad!|Thirty degrees!|Dertig graden!||Achtung: dertig = 30, dertien = 13.
vierzig|forty|veertig|Vierzig Jahre.|Forty years.|Veertig jaar.|Ohne „u“: forty (nicht „fourty“).|
fünfzig|fifty|vijftig|Fünfzig Prozent.|Fifty percent.|Vijftig procent.||
hundert|a hundred / one hundred / hundred|honderd|Hundert Punkte!|A hundred points!|Honderd punten!||
`},
{ id:'u2l3', title:'Wochentage', goal:'Du kennst die Wochentage und heute, morgen, gestern.', items:`
Montag|Monday|maandag|Am Montag arbeite ich.|On Monday I work.|Op maandag werk ik.|Wochentage schreibt man im Englischen gross.|Wochentage schreibt man im Niederländischen klein.
Dienstag|Tuesday|dinsdag|Bis Dienstag!|See you on Tuesday!|Tot dinsdag!||
Mittwoch|Wednesday|woensdag|Heute ist Mittwoch.|Today is Wednesday.|Vandaag is het woensdag.|Gesprochen etwa „wens-dei“, das erste „d“ ist stumm.|
Donnerstag|Thursday|donderdag|Am Donnerstag gehe ich schwimmen.|On Thursday I go swimming.|Op donderdag ga ik zwemmen.||
Freitag|Friday|vrijdag|Endlich Freitag!|Finally Friday!|Eindelijk vrijdag!||
Samstag|Saturday|zaterdag|Am Samstag schlafe ich lange.|On Saturday I sleep late.|Op zaterdag slaap ik uit.||
Sonntag|Sunday|zondag|Sonntag habe ich frei.|Sunday is my day off.|Zondag ben ik vrij.||
heute|today|vandaag|Heute ist es warm.|Today it is warm.|Vandaag is het warm.||
morgen|tomorrow|morgen|Bis morgen!|See you tomorrow!|Tot morgen!||
gestern|yesterday|gisteren|Gestern war ich müde.|Yesterday I was tired.|Gisteren was ik moe.||
die Woche|week|de week|Eine Woche hat sieben Tage.|A week has seven days.|Een week heeft zeven dagen.||
das Wochenende|weekend|het weekend|Schönes Wochenende!|Have a nice weekend!|Fijn weekend!||
`},
{ id:'u2l4', title:'Uhrzeit & Monate', goal:'Du kannst nach der Uhrzeit fragen und sie verstehen.', items:`
Wie spät ist es?|what time is it?|hoe laat is het?|Entschuldigung, wie spät ist es?|Excuse me, what time is it?|Pardon, hoe laat is het?||
Es ist drei Uhr.|it's three o'clock. / it is three o'clock.|het is drie uur.|Es ist schon drei Uhr.|It's already three o'clock.|Het is al drie uur.||
halb vier (3:30)|half past three|half vier|Der Zug kommt um halb vier.|The train arrives at half past three.|De trein komt om half vier.|Achtung: „half past three“ = 3:30 (halb NACH drei).|Wie im Deutschen: „half vier“ = 3:30.
Viertel nach zwei|quarter past two / a quarter past two|kwart over twee|Es ist Viertel nach zwei.|It's quarter past two.|Het is kwart over twee.||
die Stunde|hour|het uur|Eine Stunde hat 60 Minuten.|An hour has 60 minutes.|Een uur heeft 60 minuten.|„hour“: das „h“ ist stumm, deshalb „an hour“.|
die Minute|minute|de minuut|Noch fünf Minuten!|Five more minutes!|Nog vijf minuten!||
der Monat|month|de maand|Dieser Monat hat 30 Tage.|This month has 30 days.|Deze maand heeft 30 dagen.||
das Jahr|year|het jaar|Ein gutes neues Jahr!|Happy New Year!|Gelukkig nieuwjaar!||
Januar|January|januari|Im Januar ist es kalt.|In January it is cold.|In januari is het koud.|Monate schreibt man gross.|Monate schreibt man klein.
Mai|May|mei|Mein Geburtstag ist im Mai.|My birthday is in May.|Mijn verjaardag is in mei.||
Juli|July|juli|Im Juli haben wir Ferien.|In July we have holidays.|In juli hebben we vakantie.||
Dezember|December|december|Weihnachten ist im Dezember.|Christmas is in December.|Kerstmis is in december.||
`}
]},

{ id:'u3', title:'Menschen & Familie', lvl:'A0', goal:'Familie, Personen beschreiben, Berufe', lessons:[
{ id:'u3l1', title:'Familie', goal:'Du kannst über deine Familie sprechen.', items:`
die Familie|family|de familie / het gezin|Meine Familie ist gross.|My family is big.|Mijn familie is groot.||„het gezin“ = Eltern mit Kindern.
die Mutter|mother / mum / mom|de moeder|Meine Mutter heisst Eva.|My mother's name is Eva.|Mijn moeder heet Eva.||
der Vater|father / dad|de vader|Mein Vater kocht gern.|My father likes cooking.|Mijn vader kookt graag.||
die Eltern|parents|de ouders|Meine Eltern wohnen in Basel.|My parents live in Basel.|Mijn ouders wonen in Bazel.|Achtung: „parents“ = Eltern, nicht Verwandte.|
der Bruder|brother|de broer|Ich habe einen Bruder.|I have a brother.|Ik heb een broer.||
die Schwester|sister|de zus|Meine Schwester ist zehn.|My sister is ten.|Mijn zus is tien.||
der Sohn|son|de zoon|Ihr Sohn ist Student.|Her son is a student.|Haar zoon is student.||
die Tochter|daughter|de dochter|Das ist meine Tochter.|This is my daughter.|Dit is mijn dochter.||
das Kind|child / kid|het kind|Das Kind spielt.|The child is playing.|Het kind speelt.||
die Kinder|children / kids|de kinderen|Wir haben zwei Kinder.|We have two children.|We hebben twee kinderen.|Unregelmässige Mehrzahl: child → children.|
die Grossmutter|grandmother / grandma|de oma / de grootmoeder|Meine Grossmutter ist 80.|My grandmother is 80.|Mijn oma is 80.||
der Grossvater|grandfather / grandpa|de opa / de grootvader|Mein Grossvater liest viel.|My grandfather reads a lot.|Mijn opa leest veel.||
der Ehemann|husband|de man|Das ist mein Mann.|This is my husband.|Dit is mijn man.||
die Ehefrau|wife|de vrouw|Seine Frau ist Ärztin.|His wife is a doctor.|Zijn vrouw is dokter.||
der Freund (befreundet)|friend|de vriend|Er ist ein guter Freund.|He is a good friend.|Hij is een goede vriend.|„boyfriend“ = fester Freund.|„vriend“ kann auch „fester Freund“ bedeuten.
`},
{ id:'u3l2', title:'Menschen beschreiben', goal:'Du kannst Menschen mit einfachen Adjektiven beschreiben.', items:`
gross|big / tall|groot / lang|Das Haus ist gross.|The house is big.|Het huis is groot.|Für Personen sagt man „tall“.|Für Personen sagt man oft „lang“.
klein|small / little|klein|Mein Bruder ist klein.|My brother is small.|Mijn broer is klein.||
jung|young|jong|Sie ist sehr jung.|She is very young.|Zij is heel jong.||
alt|old|oud|Das Auto ist alt.|The car is old.|De auto is oud.||
nett|nice / kind|aardig / leuk|Deine Schwester ist nett.|Your sister is nice.|Jouw zus is aardig.||
lustig|funny|grappig|Der Film ist lustig.|The film is funny.|De film is grappig.||
müde|tired|moe|Ich bin so müde.|I am so tired.|Ik ben zo moe.||
glücklich|happy|blij / gelukkig|Wir sind glücklich.|We are happy.|We zijn blij.||
traurig|sad|verdrietig|Warum bist du traurig?|Why are you sad?|Waarom ben je verdrietig?||
schön|beautiful / pretty|mooi|Was für ein schöner Tag!|What a beautiful day!|Wat een mooie dag!||
neu|new|nieuw|Mein Handy ist neu.|My phone is new.|Mijn telefoon is nieuw.||
gut|good|goed|Das Essen ist gut.|The food is good.|Het eten is goed.||
schlecht|bad|slecht|Das Wetter ist schlecht.|The weather is bad.|Het weer is slecht.||
`},
{ id:'u3l3', title:'Berufe & Arbeit', goal:'Du kannst sagen, was du arbeitest.', items:`
der Lehrer|teacher|de leraar|Mein Vater ist Lehrer.|My father is a teacher.|Mijn vader is leraar.|Bei Berufen braucht man „a“: I am a teacher.|Bei Berufen KEIN Artikel: Ik ben leraar.
der Arzt|doctor|de dokter / de arts|Ich brauche einen Arzt.|I need a doctor.|Ik heb een dokter nodig.||
der Student|student|de student|Sie ist Studentin.|She is a student.|Zij is student.||
die Arbeit|work / job|het werk|Ich gehe zur Arbeit.|I'm going to work.|Ik ga naar mijn werk.||
arbeiten|to work / work|werken|Ich arbeite in einem Büro.|I work in an office.|Ik werk in een kantoor.||
der Kellner|waiter|de ober|Der Kellner bringt den Kaffee.|The waiter brings the coffee.|De ober brengt de koffie.||
der Koch|cook / chef|de kok|Der Koch ist sehr gut.|The cook is very good.|De kok is heel goed.||
das Büro|office|het kantoor|Das Büro ist im Zentrum.|The office is in the centre.|Het kantoor is in het centrum.||Achtung: „het bureau“ ist meist der Schreibtisch.
Was machst du beruflich?|what do you do? / what's your job?|wat doe je voor werk? / wat voor werk doe je?|Und was machst du beruflich?|And what do you do?|En wat doe je voor werk?||
`}
]},

{ id:'u4', title:'Essen & Trinken', lvl:'A0', goal:'Lebensmittel, bestellen im Café', lessons:[
{ id:'u4l1', title:'Lebensmittel', goal:'Du kennst die wichtigsten Lebensmittel.', items:`
das Brot|bread|het brood|Ich kaufe Brot.|I buy bread.|Ik koop brood.||
der Käse|cheese|de kaas|Der Käse ist aus Holland.|The cheese is from Holland.|De kaas komt uit Holland.||
die Milch|milk|de melk|Kaffee mit Milch, bitte.|Coffee with milk, please.|Koffie met melk, alstublieft.||
das Wasser|water|het water|Ein Glas Wasser, bitte.|A glass of water, please.|Een glas water, alstublieft.||
der Apfel|apple|de appel|Der Apfel ist rot.|The apple is red.|De appel is rood.|„an apple“: vor Vokal-Laut „an“.|
das Ei|egg|het ei|Ich esse ein Ei.|I eat an egg.|Ik eet een ei.||
das Fleisch|meat|het vlees|Ich esse kein Fleisch.|I don't eat meat.|Ik eet geen vlees.||
der Fisch|fish|de vis|Der Fisch ist frisch.|The fish is fresh.|De vis is vers.||
das Gemüse|vegetables / veg|de groente / de groenten|Gemüse ist gesund.|Vegetables are healthy.|Groente is gezond.||
das Obst|fruit|het fruit|Ich esse viel Obst.|I eat a lot of fruit.|Ik eet veel fruit.||
der Reis|rice|de rijst|Reis mit Gemüse.|Rice with vegetables.|Rijst met groente.||
die Kartoffel|potato|de aardappel|Die Kartoffeln sind heiss.|The potatoes are hot.|De aardappels zijn heet.|Mehrzahl: potatoes (mit -es).|
der Zucker|sugar|de suiker|Kein Zucker, bitte.|No sugar, please.|Geen suiker, alstublieft.||
das Salz|salt|het zout|Wo ist das Salz?|Where is the salt?|Waar is het zout?||
die Butter|butter|de boter|Brot mit Butter.|Bread with butter.|Brood met boter.||
`},
{ id:'u4l2', title:'Im Café & Restaurant', goal:'Du kannst etwas bestellen und bezahlen.', items:`
der Kaffee|coffee|de koffie|Einen Kaffee, bitte.|A coffee, please.|Een koffie, alstublieft.||
der Tee|tea|de thee|Möchtest du Tee?|Would you like some tea?|Wil je thee?||
das Bier|beer|het bier|Zwei Bier, bitte.|Two beers, please.|Twee biertjes, alstublieft.||
der Wein|wine|de wijn|Ein Glas Rotwein.|A glass of red wine.|Een glas rode wijn.||
der Saft|juice|het sap|Ein Orangensaft, bitte.|An orange juice, please.|Een sinaasappelsap, alstublieft.||
Ich hätte gern …|I'd like … / I would like …|ik wil graag … / mag ik …|Ich hätte gern eine Suppe.|I'd like some soup.|Ik wil graag een soep.||
Die Rechnung, bitte.|the bill, please. / the check, please.|de rekening, alstublieft. / mag ik de rekening?|Entschuldigung, die Rechnung, bitte.|Excuse me, the bill, please.|Pardon, de rekening, alstublieft.|Britisch „bill“, amerikanisch „check“.|
Was kostet das?|how much is it? / how much is this? / how much does it cost?|wat kost het? / hoeveel kost het?|Entschuldigung, was kostet das?|Excuse me, how much is this?|Pardon, wat kost het?||
Ich habe Hunger.|I'm hungry. / I am hungry.|ik heb honger.|Ich habe Hunger! Essen wir?|I'm hungry! Shall we eat?|Ik heb honger! Gaan we eten?|Englisch: „to be hungry“ (sein statt haben).|
Ich habe Durst.|I'm thirsty. / I am thirsty.|ik heb dorst.|Ich habe Durst, ein Wasser bitte.|I'm thirsty, a water please.|Ik heb dorst, een water graag.||
lecker|delicious / tasty|lekker|Die Suppe ist lecker.|The soup is delicious.|De soep is lekker.||„lekker“ benutzt man auch für „angenehm“: lekker slapen.
Prost!|cheers!|proost!|Prost, auf uns!|Cheers, to us!|Proost, op ons!||
das Frühstück|breakfast|het ontbijt|Das Frühstück ist um acht.|Breakfast is at eight.|Het ontbijt is om acht uur.||
das Mittagessen|lunch|de lunch|Wir essen um zwölf zu Mittag.|We have lunch at twelve.|We lunchen om twaalf uur.||
das Abendessen|dinner|het avondeten|Was gibt es zum Abendessen?|What's for dinner?|Wat eten we vanavond?||
`}
]},

{ id:'u5', title:'Alltag & Verben', lvl:'A1', goal:'Wichtige Verben, Tagesablauf, Fragen stellen', lessons:[
{ id:'u5l1', title:'Wichtige Verben', goal:'Du kennst die 20 wichtigsten Verben.', items:`
sein|to be|zijn|Ich will glücklich sein.|I want to be happy.|Ik wil gelukkig zijn.||
haben|to have|hebben|Wir haben Zeit.|We have time.|We hebben tijd.||
gehen|to go|gaan|Wir gehen nach Hause.|We are going home.|We gaan naar huis.||
kommen|to come|komen|Kommst du heute?|Are you coming today?|Kom je vandaag?||
machen|to do / to make|doen / maken|Was machst du?|What are you doing?|Wat doe je?|„do“ für Tätigkeiten, „make“ für Herstellen.|„doen“ = tun, „maken“ = herstellen.
essen|to eat|eten|Wir essen um sieben.|We eat at seven.|We eten om zeven uur.||
trinken|to drink|drinken|Ich trinke Wasser.|I drink water.|Ik drink water.||
schlafen|to sleep|slapen|Das Baby schläft.|The baby is sleeping.|De baby slaapt.||
sprechen|to speak / to talk|spreken / praten|Sprichst du Deutsch?|Do you speak German?|Spreek jij Duits?||
lesen|to read|lezen|Ich lese ein Buch.|I'm reading a book.|Ik lees een boek.||
schreiben|to write|schrijven|Schreib mir eine Nachricht!|Write me a message!|Schrijf me een bericht!||
sehen|to see|zien|Ich sehe dich.|I see you.|Ik zie je.||
hören|to hear / to listen|horen / luisteren|Hörst du die Musik?|Can you hear the music?|Hoor je de muziek?||
wohnen|to live|wonen|Wo wohnst du?|Where do you live?|Waar woon je?||
lernen|to learn / to study|leren|Ich lerne {L}.|I'm learning English.|Ik leer Nederlands.||Achtung: „leren“ heisst lernen UND lehren.
kaufen|to buy|kopen|Ich kaufe Brot.|I buy bread.|Ik koop brood.||
wissen|to know|weten|Ich weiss es nicht.|I don't know.|Ik weet het niet.||
brauchen|to need|nodig hebben|Ich brauche Hilfe.|I need help.|Ik heb hulp nodig.||Satzbau: „Ik heb … nodig“ – „nodig“ steht am Satzende.
wollen|to want|willen|Ich will schlafen.|I want to sleep.|Ik wil slapen.|Achtung: „will“ heisst im Englischen „werden“ (Zukunft)!|
können|can / to be able to|kunnen|Kannst du schwimmen?|Can you swim?|Kun jij zwemmen?||
`},
{ id:'u5l2', title:'Mein Tag', goal:'Du kannst deinen Tagesablauf beschreiben.', items:`
aufstehen|to get up|opstaan|Ich stehe um sieben auf.|I get up at seven.|Ik sta om zeven uur op.||
duschen|to shower / to take a shower / to have a shower|douchen|Ich dusche am Morgen.|I take a shower in the morning.|Ik douche 's ochtends.||
frühstücken|to have breakfast|ontbijten|Wir frühstücken zusammen.|We have breakfast together.|We ontbijten samen.||
zur Arbeit gehen|to go to work|naar het werk gaan / naar je werk gaan|Ich gehe zu Fuss zur Arbeit.|I walk to work.|Ik loop naar mijn werk.||
nach Hause gehen|to go home|naar huis gaan|Um fünf gehe ich nach Hause.|At five I go home.|Om vijf uur ga ik naar huis.|Ohne „to“: go home.|
kochen|to cook|koken|Heute koche ich.|Today I'm cooking.|Vandaag kook ik.||
fernsehen|to watch TV / to watch television|tv kijken / televisie kijken|Am Abend sehe ich fern.|In the evening I watch TV.|'s Avonds kijk ik tv.||
schlafen gehen|to go to bed|naar bed gaan|Ich gehe um elf schlafen.|I go to bed at eleven.|Ik ga om elf uur naar bed.||
immer|always|altijd|Er ist immer pünktlich.|He is always on time.|Hij is altijd op tijd.||
oft|often|vaak|Ich trinke oft Tee.|I often drink tea.|Ik drink vaak thee.||
manchmal|sometimes|soms|Manchmal koche ich.|Sometimes I cook.|Soms kook ik.||
nie|never|nooit|Ich esse nie Fisch.|I never eat fish.|Ik eet nooit vis.||
jetzt|now|nu|Ich muss jetzt gehen.|I have to go now.|Ik moet nu gaan.||
später|later|later|Ich rufe dich später an.|I'll call you later.|Ik bel je later.||
`},
{ id:'u5l3', title:'Fragewörter', goal:'Du kannst einfache Fragen stellen.', items:`
was|what|wat|Was ist das?|What is this?|Wat is dat?||
wer|who|wie|Wer ist das?|Who is that?|Wie is dat?||Falscher Freund: „wie“ heisst WER!
wo|where|waar|Wo ist die Toilette?|Where is the toilet?|Waar is het toilet?|Achtung: „where“ = wo, nicht „wer“.|
wann|when|wanneer|Wann kommst du?|When are you coming?|Wanneer kom je?||
warum|why|waarom|Warum lernst du {L}?|Why are you learning English?|Waarom leer je Nederlands?||
wie|how|hoe|Wie geht's?|How are you?|Hoe gaat het?||„hoe“ heisst wie (Art und Weise).
wie viel|how much / how many|hoeveel|Wie viel kostet das?|How much does it cost?|Hoeveel kost het?|„much“ für Unzählbares, „many“ für Zählbares.|
welche|which|welk / welke|Welcher Bus fährt nach Bern?|Which bus goes to Bern?|Welke bus gaat naar Bern?||
`}
]},

{ id:'u6', title:'Unterwegs', lvl:'A1', goal:'Orte, Verkehrsmittel, nach dem Weg fragen', lessons:[
{ id:'u6l1', title:'In der Stadt', goal:'Du kennst wichtige Orte in der Stadt.', items:`
der Bahnhof|station / train station|het station|Der Bahnhof ist dort.|The station is over there.|Het station is daar.||
die Strasse|street / road|de straat|Ich wohne in dieser Strasse.|I live on this street.|Ik woon in deze straat.||
das Hotel|hotel|het hotel|Das Hotel ist im Zentrum.|The hotel is in the centre.|Het hotel is in het centrum.||
der Supermarkt|supermarket|de supermarkt|Der Supermarkt ist offen.|The supermarket is open.|De supermarkt is open.||
die Apotheke|pharmacy / chemist's / chemist|de apotheek|Wo ist eine Apotheke?|Where is a pharmacy?|Waar is een apotheek?||
das Krankenhaus|hospital|het ziekenhuis|Er ist im Krankenhaus.|He is in hospital.|Hij ligt in het ziekenhuis.||
die Bank|bank|de bank|Die Bank ist geschlossen.|The bank is closed.|De bank is gesloten.||
das Restaurant|restaurant|het restaurant|Wir essen im Restaurant.|We eat at the restaurant.|We eten in het restaurant.||
der Flughafen|airport|het vliegveld / de luchthaven|Der Flughafen ist weit.|The airport is far away.|Het vliegveld is ver.||
die Stadt|city / town|de stad|Amsterdam ist eine schöne Stadt.|Amsterdam is a beautiful city.|Amsterdam is een mooie stad.||
das Museum|museum|het museum|Das Museum ist am Montag zu.|The museum is closed on Monday.|Het museum is op maandag dicht.||
der Park|park|het park|Wir gehen in den Park.|We are going to the park.|We gaan naar het park.||
die Kirche|church|de kerk|Die Kirche ist alt.|The church is old.|De kerk is oud.||
der Strand|beach|het strand|Wir gehen an den Strand.|We are going to the beach.|We gaan naar het strand.||
`},
{ id:'u6l2', title:'Verkehrsmittel', goal:'Du kannst über Verkehrsmittel sprechen.', items:`
der Zug|train|de trein|Der Zug ist spät.|The train is late.|De trein is laat.||
der Bus|bus|de bus|Ich nehme den Bus.|I take the bus.|Ik neem de bus.||
das Auto|car|de auto|Mein Auto ist rot.|My car is red.|Mijn auto is rood.||
das Fahrrad|bike / bicycle|de fiets|Ich fahre mit dem Fahrrad.|I go by bike.|Ik ga met de fiets.||
das Flugzeug|plane / airplane / aeroplane|het vliegtuig|Das Flugzeug ist pünktlich.|The plane is on time.|Het vliegtuig is op tijd.||
die Fahrkarte|ticket|het kaartje / het ticket|Eine Fahrkarte nach Utrecht, bitte.|A ticket to Utrecht, please.|Een kaartje naar Utrecht, alstublieft.||
zu Fuss|on foot|lopend / te voet|Ich gehe zu Fuss.|I go on foot.|Ik ga lopend.||
Auto fahren|to drive|rijden / autorijden|Kannst du Auto fahren?|Can you drive?|Kun jij autorijden?||
Rad fahren|to cycle / to ride a bike|fietsen|In den Niederlanden fahren alle Rad.|In the Netherlands everybody cycles.|In Nederland fietst iedereen.||
fliegen|to fly|vliegen|Wir fliegen nach London.|We are flying to London.|We vliegen naar Londen.||
`},
{ id:'u6l3', title:'Nach dem Weg fragen', goal:'Du kannst nach dem Weg fragen und eine Antwort verstehen.', items:`
links|left|links|Gehen Sie nach links.|Go left.|Ga naar links.||
rechts|right|rechts|Dann rechts.|Then right.|Dan rechts.||
geradeaus|straight on / straight ahead|rechtdoor|Immer geradeaus.|Keep going straight on.|Gewoon rechtdoor.||
hier|here|hier|Ich bin hier.|I'm here.|Ik ben hier.||
dort|there|daar|Das Hotel ist dort.|The hotel is there.|Het hotel is daar.||
nah|near / close|dichtbij|Ist es nah?|Is it near?|Is het dichtbij?||
weit|far|ver|Es ist nicht weit.|It's not far.|Het is niet ver.||
Wo ist …?|where is …?|waar is …?|Wo ist der Bahnhof?|Where is the station?|Waar is het station?||
Wie komme ich zum Bahnhof?|how do I get to the station?|hoe kom ik bij het station?|Entschuldigung, wie komme ich zum Bahnhof?|Excuse me, how do I get to the station?|Pardon, hoe kom ik bij het station?||
die Ecke|corner|de hoek|An der Ecke links.|Left at the corner.|Op de hoek links.||
die Ampel|traffic lights / traffic light|het stoplicht|Bei der Ampel rechts.|Right at the traffic lights.|Bij het stoplicht rechts.||
die Karte (Landkarte)|map|de kaart|Hast du eine Karte?|Do you have a map?|Heb je een kaart?||
`}
]},

{ id:'u7', title:'Einkaufen & Kleidung', lvl:'A1', goal:'Farben, Kleidung, im Geschäft', lessons:[
{ id:'u7l1', title:'Farben', goal:'Du kennst die Grundfarben.', items:`
rot|red|rood|Die Tomate ist rot.|The tomato is red.|De tomaat is rood.||
blau|blue|blauw|Der Himmel ist blau.|The sky is blue.|De lucht is blauw.||
grün|green|groen|Das Gras ist grün.|The grass is green.|Het gras is groen.||
gelb|yellow|geel|Die Banane ist gelb.|The banana is yellow.|De banaan is geel.||
schwarz|black|zwart|Meine Katze ist schwarz.|My cat is black.|Mijn kat is zwart.||
weiss|white|wit|Der Schnee ist weiss.|The snow is white.|De sneeuw is wit.||
grau|grey / gray|grijs|Der Himmel ist grau.|The sky is grey.|De lucht is grijs.|Britisch „grey“, amerikanisch „gray“.|
braun|brown|bruin|Er hat braune Augen.|He has brown eyes.|Hij heeft bruine ogen.||
orange|orange|oranje|Die Fans tragen Orange.|The fans wear orange.|De fans dragen oranje.||
rosa|pink|roze|Das Kleid ist rosa.|The dress is pink.|De jurk is roze.||
`},
{ id:'u7l2', title:'Kleidung', goal:'Du kannst Kleidung benennen.', items:`
die Kleidung|clothes|de kleding / de kleren|Die Kleidung ist neu.|The clothes are new.|De kleding is nieuw.||
das Hemd|shirt|het overhemd|Ein weisses Hemd.|A white shirt.|Een wit overhemd.||
das T-Shirt|T-shirt|het T-shirt|Mein T-Shirt ist blau.|My T-shirt is blue.|Mijn T-shirt is blauw.||
die Hose|trousers / pants|de broek|Die Hose ist zu lang.|The trousers are too long.|De broek is te lang.|Britisch „trousers“; „pants“ heisst in GB Unterhose!|
der Rock|skirt|de rok|Ein kurzer Rock.|A short skirt.|Een korte rok.||
das Kleid|dress|de jurk|Das Kleid ist schön.|The dress is beautiful.|De jurk is mooi.||
die Jacke|jacket / coat|de jas|Nimm eine Jacke mit!|Take a jacket!|Neem een jas mee!||
die Schuhe|shoes|de schoenen|Meine Schuhe sind nass.|My shoes are wet.|Mijn schoenen zijn nat.||
die Socken|socks|de sokken|Warme Socken.|Warm socks.|Warme sokken.||
der Pullover|jumper / sweater / pullover|de trui|Der Pullover ist warm.|The jumper is warm.|De trui is warm.||
die Mütze|hat / cap|de muts|Im Winter trage ich eine Mütze.|In winter I wear a hat.|In de winter draag ik een muts.||
`},
{ id:'u7l3', title:'Im Geschäft', goal:'Du kannst einkaufen und bezahlen.', items:`
billig|cheap|goedkoop|Das ist billig!|That's cheap!|Dat is goedkoop!||
teuer|expensive|duur|Zu teuer für mich.|Too expensive for me.|Te duur voor mij.||
das Geld|money|het geld|Ich habe kein Geld.|I have no money.|Ik heb geen geld.||
bezahlen|to pay|betalen|Wo kann ich bezahlen?|Where can I pay?|Waar kan ik betalen?||
die Grösse|size|de maat|Welche Grösse haben Sie?|What size are you?|Welke maat heeft u?||
Kann ich mit Karte zahlen?|can I pay by card?|kan ik met de kaart betalen? / kan ik pinnen?|Entschuldigung, kann ich mit Karte zahlen?|Excuse me, can I pay by card?|Pardon, kan ik pinnen?||„pinnen“ = mit Bankkarte zahlen.
Ich schaue nur.|I'm just looking. / I am just looking.|ik kijk even rond. / ik kijk alleen even.|Danke, ich schaue nur.|Thanks, I'm just looking.|Dank u, ik kijk even rond.||
das Geschäft|shop / store|de winkel|Das Geschäft ist neu.|The shop is new.|De winkel is nieuw.||
offen|open|open|Ist das Geschäft offen?|Is the shop open?|Is de winkel open?||
geschlossen|closed|gesloten / dicht|Am Sonntag geschlossen.|Closed on Sunday.|Op zondag gesloten.||
`}
]},

{ id:'u8', title:'Wohnen', lvl:'A1', goal:'Haus, Zimmer, Möbel', lessons:[
{ id:'u8l1', title:'Haus & Zimmer', goal:'Du kannst deine Wohnung beschreiben.', items:`
das Haus|house|het huis|Das Haus ist gross.|The house is big.|Het huis is groot.||
die Wohnung|flat / apartment|het appartement / de flat|Meine Wohnung ist klein.|My flat is small.|Mijn appartement is klein.|Britisch „flat“, amerikanisch „apartment“.|
das Zimmer|room|de kamer|Das Zimmer ist hell.|The room is bright.|De kamer is licht.||
die Küche|kitchen|de keuken|Wir essen in der Küche.|We eat in the kitchen.|We eten in de keuken.||
das Badezimmer|bathroom|de badkamer|Das Badezimmer ist oben.|The bathroom is upstairs.|De badkamer is boven.||
das Schlafzimmer|bedroom|de slaapkamer|Das Schlafzimmer ist ruhig.|The bedroom is quiet.|De slaapkamer is rustig.||
das Wohnzimmer|living room|de woonkamer|Der Fernseher ist im Wohnzimmer.|The TV is in the living room.|De tv staat in de woonkamer.||
der Garten|garden / yard|de tuin|Die Kinder spielen im Garten.|The children are playing in the garden.|De kinderen spelen in de tuin.||
`},
{ id:'u8l2', title:'Möbel & Dinge', goal:'Du kennst Möbel und Gegenstände im Haus.', items:`
der Tisch|table|de tafel|Das Essen steht auf dem Tisch.|The food is on the table.|Het eten staat op tafel.||
der Stuhl|chair|de stoel|Nimm einen Stuhl.|Take a chair.|Pak een stoel.||
das Bett|bed|het bed|Ich gehe ins Bett.|I'm going to bed.|Ik ga naar bed.||
das Sofa|sofa / couch|de bank / de sofa|Wir sitzen auf dem Sofa.|We are sitting on the sofa.|We zitten op de bank.||„de bank“ heisst Sofa UND Bank.
die Tür|door|de deur|Mach die Tür zu, bitte.|Close the door, please.|Doe de deur dicht, alsjeblieft.||
das Fenster|window|het raam|Das Fenster ist offen.|The window is open.|Het raam is open.||
der Schlüssel|key|de sleutel|Wo ist mein Schlüssel?|Where is my key?|Waar is mijn sleutel?||
die Lampe|lamp|de lamp|Die Lampe ist neu.|The lamp is new.|De lamp is nieuw.||
`}
]},

{ id:'u9', title:'Wetter & Jahreszeiten', lvl:'A1', goal:'Über das Wetter sprechen', lessons:[
{ id:'u9l1', title:'Das Wetter', goal:'Du kannst das Wetter beschreiben.', items:`
das Wetter|weather|het weer|Das Wetter ist schön.|The weather is nice.|Het weer is mooi.||
Wie ist das Wetter?|what's the weather like? / how is the weather?|hoe is het weer?|Wie ist das Wetter in Amsterdam?|What's the weather like in Amsterdam?|Hoe is het weer in Amsterdam?||
die Sonne|sun|de zon|Die Sonne scheint.|The sun is shining.|De zon schijnt.||
der Regen|rain|de regen|Viel Regen heute.|A lot of rain today.|Veel regen vandaag.||
Es regnet.|it's raining. / it is raining.|het regent.|Es regnet schon wieder.|It's raining again.|Het regent alweer.||
der Schnee|snow|de sneeuw|Der Schnee ist weiss.|The snow is white.|De sneeuw is wit.||
der Wind|wind|de wind|Der Wind ist stark.|The wind is strong.|De wind is sterk.||
warm|warm|warm|Heute ist es warm.|It's warm today.|Het is warm vandaag.||
kalt|cold|koud|Es ist sehr kalt.|It's very cold.|Het is heel koud.||
heiss|hot|heet / warm|Im Sommer ist es heiss.|In summer it's hot.|In de zomer is het heet.||
sonnig|sunny|zonnig|Ein sonniger Tag.|A sunny day.|Een zonnige dag.||
bewölkt|cloudy|bewolkt|Es ist bewölkt.|It's cloudy.|Het is bewolkt.||
`},
{ id:'u9l2', title:'Jahreszeiten', goal:'Du kennst die vier Jahreszeiten.', items:`
der Frühling|spring|de lente|Im Frühling ist alles grün.|In spring everything is green.|In de lente is alles groen.||
der Sommer|summer|de zomer|Der Sommer ist warm.|Summer is warm.|De zomer is warm.||
der Herbst|autumn / fall|de herfst|Im Herbst regnet es viel.|In autumn it rains a lot.|In de herfst regent het veel.|Britisch „autumn“, amerikanisch „fall“.|
der Winter|winter|de winter|Im Winter fahre ich Ski.|In winter I go skiing.|In de winter ga ik skiën.||
`}
]},

{ id:'u10', title:'Körper & Gesundheit', lvl:'A2', goal:'Körperteile, beim Arzt', lessons:[
{ id:'u10l1', title:'Der Körper', goal:'Du kennst die wichtigsten Körperteile.', items:`
der Kopf|head|het hoofd|Mein Kopf tut weh.|My head hurts.|Mijn hoofd doet pijn.||
das Auge|eye|het oog|Sie hat blaue Augen.|She has blue eyes.|Zij heeft blauwe ogen.||Mehrzahl: ogen.
die Nase|nose|de neus|Meine Nase ist kalt.|My nose is cold.|Mijn neus is koud.||
der Mund|mouth|de mond|Mach den Mund auf.|Open your mouth.|Doe je mond open.||
das Ohr|ear|het oor|Mein Ohr tut weh.|My ear hurts.|Mijn oor doet pijn.||
die Hand|hand|de hand|Gib mir die Hand.|Give me your hand.|Geef me je hand.||
der Arm|arm|de arm|Mein Arm ist gebrochen.|My arm is broken.|Mijn arm is gebroken.||
das Bein|leg|het been|Ich habe lange Beine.|I have long legs.|Ik heb lange benen.||„been“ heisst Bein, nicht „gewesen“.
der Fuss|foot|de voet|Mein Fuss tut weh.|My foot hurts.|Mijn voet doet pijn.|Mehrzahl unregelmässig: foot → feet.|
der Bauch|stomach / belly / tummy|de buik|Ich habe Bauchschmerzen.|I have a stomach ache.|Ik heb buikpijn.||
der Rücken|back|de rug|Mein Rücken tut weh.|My back hurts.|Mijn rug doet pijn.||
`},
{ id:'u10l2', title:'Beim Arzt', goal:'Du kannst sagen, was dir weh tut.', items:`
krank|ill / sick|ziek|Ich bin krank.|I'm ill.|Ik ben ziek.||
gesund|healthy|gezond|Obst ist gesund.|Fruit is healthy.|Fruit is gezond.||
Ich habe Kopfschmerzen.|I have a headache. / I've got a headache.|ik heb hoofdpijn.|Ich habe seit gestern Kopfschmerzen.|I've had a headache since yesterday.|Ik heb sinds gisteren hoofdpijn.||
Es tut weh.|it hurts.|het doet pijn.|Hier tut es weh.|It hurts here.|Hier doet het pijn.||
Ich brauche einen Arzt.|I need a doctor.|ik heb een dokter nodig.|Hilfe! Ich brauche einen Arzt.|Help! I need a doctor.|Help! Ik heb een dokter nodig.||
das Medikament|medicine|het medicijn|Nimm dein Medikament.|Take your medicine.|Neem je medicijn.||
das Fieber|fever / temperature|de koorts|Das Kind hat Fieber.|The child has a fever.|Het kind heeft koorts.||
die Erkältung|cold|de verkoudheid|Ich habe eine Erkältung.|I have a cold.|Ik ben verkouden.||
`}
]},

{ id:'u11', title:'Freizeit & Hobbys', lvl:'A2', goal:'Hobbys, Vorlieben, Ferien', lessons:[
{ id:'u11l1', title:'Hobbys', goal:'Du kannst über deine Hobbys sprechen.', items:`
die Freizeit|free time / spare time|de vrije tijd|Was machst du in deiner Freizeit?|What do you do in your free time?|Wat doe je in je vrije tijd?||
das Hobby|hobby|de hobby|Mein Hobby ist Lesen.|My hobby is reading.|Mijn hobby is lezen.||
spielen|to play|spelen|Die Kinder spielen draussen.|The children are playing outside.|De kinderen spelen buiten.||
schwimmen|to swim|zwemmen|Ich schwimme gern.|I like swimming.|Ik zwem graag.||
rennen|to run|rennen / hardlopen|Ich renne jeden Morgen.|I run every morning.|Ik loop elke ochtend hard.||„hardlopen“ = joggen als Sport.
tanzen|to dance|dansen|Tanzt du gern?|Do you like dancing?|Dans je graag?||
singen|to sing|zingen|Sie singt sehr schön.|She sings very well.|Zij zingt heel mooi.||
die Musik|music|de muziek|Ich höre gern Musik.|I like listening to music.|Ik luister graag naar muziek.||
das Buch|book|het boek|Das Buch ist spannend.|The book is exciting.|Het boek is spannend.||
der Film|film / movie|de film|Der Film beginnt um acht.|The film starts at eight.|De film begint om acht uur.||
das Spiel|game|het spel / het spelletje|Wir spielen ein Spiel.|We are playing a game.|We spelen een spelletje.||
der Sport|sport / sports|de sport|Sport ist gesund.|Sport is healthy.|Sport is gezond.||
`},
{ id:'u11l2', title:'Vorlieben & Ferien', goal:'Du kannst sagen, was du gern machst.', items:`
Was machst du gern?|what do you like doing? / what do you like to do?|wat doe je graag?|Und was machst du gern?|And what do you like doing?|En wat doe jij graag?||
Ich mag …|I like …|ik hou van … / ik vind … leuk|Ich mag Katzen.|I like cats.|Ik hou van katten.||
gern (etwas gern tun)|like|graag|Ich lese gern.|I like reading.|Ik lees graag.|Englisch: „I like + -ing“.|„graag“ steht nach dem Verb: Ik lees graag.
Ich spiele gern Fussball.|I like playing football. / I like to play football. / I like playing soccer.|ik voetbal graag.|Am Wochenende spiele ich gern Fussball.|At the weekend I like playing football.|In het weekend voetbal ik graag.||
reisen|to travel|reizen|Ich reise gern.|I like travelling.|Ik reis graag.||
die Ferien|holiday / holidays / vacation|de vakantie|Schöne Ferien!|Have a nice holiday!|Fijne vakantie!||
das Meer|sea|de zee|Wir fahren ans Meer.|We are going to the sea.|We gaan naar zee.||
die Berge|mountains|de bergen|Ich wandere gern in den Bergen.|I like hiking in the mountains.|Ik wandel graag in de bergen.||
`}
]},

{ id:'u12', title:'Gefühle & Meinungen', lvl:'A2', goal:'Meinung sagen, Gefühle ausdrücken', lessons:[
{ id:'u12l1', title:'Meinung sagen', goal:'Du kannst deine Meinung einfach ausdrücken.', items:`
Ich finde …|I think … / I find …|ik vind …|Ich finde das gut.|I think that's good.|Ik vind dat goed.||
Ich glaube …|I think … / I believe …|ik denk … / ik geloof …|Ich glaube, es regnet.|I think it's raining.|Ik denk dat het regent.||
Ich bin einverstanden.|I agree.|ik ben het ermee eens.|Ja, ich bin einverstanden.|Yes, I agree.|Ja, ik ben het ermee eens.||
vielleicht|maybe / perhaps|misschien|Vielleicht morgen.|Maybe tomorrow.|Misschien morgen.||
natürlich|of course / naturally|natuurlijk|Natürlich helfe ich dir.|Of course I'll help you.|Natuurlijk help ik je.||
leider|unfortunately|helaas|Leider kann ich nicht kommen.|Unfortunately I can't come.|Helaas kan ik niet komen.||
zum Glück|luckily / fortunately|gelukkig|Zum Glück ist er gesund.|Luckily he is healthy.|Gelukkig is hij gezond.||„gelukkig“ heisst glücklich UND zum Glück.
wichtig|important|belangrijk|Das ist sehr wichtig.|That is very important.|Dat is heel belangrijk.||
einfach|easy / simple|makkelijk / eenvoudig|Die Frage ist einfach.|The question is easy.|De vraag is makkelijk.||
schwierig|difficult / hard|moeilijk|{L} ist nicht schwierig.|English is not difficult.|Nederlands is niet moeilijk.||
richtig|right / correct|goed / juist / correct|Die Antwort ist richtig.|The answer is right.|Het antwoord is goed.||
falsch|wrong|fout / verkeerd|Das ist falsch.|That's wrong.|Dat is fout.||
`},
{ id:'u12l2', title:'Gefühle', goal:'Du kannst sagen, wie du dich fühlst.', items:`
wütend|angry|boos|Warum bist du wütend?|Why are you angry?|Waarom ben je boos?||Falscher Freund: „boos“ heisst wütend, nicht böse im Sinn von schlecht.
nervös|nervous|zenuwachtig|Ich bin vor der Prüfung nervös.|I'm nervous before the exam.|Ik ben zenuwachtig voor het examen.||
Angst haben|to be afraid / to be scared|bang zijn|Ich habe Angst vor Hunden.|I'm afraid of dogs.|Ik ben bang voor honden.||
langweilig|boring|saai|Der Film ist langweilig.|The film is boring.|De film is saai.|„bored“ = gelangweilt, „boring“ = langweilig.|
interessant|interesting|interessant|Das Buch ist interessant.|The book is interesting.|Het boek is interessant.||
froh|glad|blij|Ich bin froh, dass du hier bist.|I'm glad you're here.|Ik ben blij dat je hier bent.||
Ich liebe dich.|I love you.|ik hou van jou. / ik hou van je.|Ich liebe dich, Mama.|I love you, Mum.|Ik hou van je, mama.||
`}
]},

{ id:'u13', title:'Kleine Wörter, grosse Wirkung', lvl:'A2', goal:'Bindewörter und Zeitangaben für längere Sätze', lessons:[
{ id:'u13l1', title:'Sätze verbinden', goal:'Du kannst Sätze mit und, aber, weil verbinden.', items:`
und|and|en|Brot und Käse.|Bread and cheese.|Brood en kaas.||
aber|but|maar|Klein, aber fein.|Small but nice.|Klein maar fijn.||
oder|or|of|Tee oder Kaffee?|Tea or coffee?|Thee of koffie?||Achtung: „of“ heisst oder.
weil|because|omdat|Ich bleibe zu Hause, weil ich krank bin.|I'm staying at home because I'm ill.|Ik blijf thuis omdat ik ziek ben.||Nach „omdat“ steht das Verb am Ende – wie im Deutschen.
dann|then|dan|Zuerst essen, dann schlafen.|First eat, then sleep.|Eerst eten, dan slapen.||
auch|also / too|ook|Ich auch!|Me too!|Ik ook!||
sehr|very|heel / erg / zeer|Das ist sehr gut.|That's very good.|Dat is heel goed.||
viel|a lot / much / many|veel|Viele Leute fahren Rad.|Many people cycle.|Veel mensen fietsen.||
wenig|little / few|weinig|Ich habe wenig Zeit.|I have little time.|Ik heb weinig tijd.||
mit|with|met|Kaffee mit Milch.|Coffee with milk.|Koffie met melk.||
ohne|without|zonder|Tee ohne Zucker.|Tea without sugar.|Thee zonder suiker.||
für|for|voor|Das ist für dich.|This is for you.|Dit is voor jou.||
`},
{ id:'u13l2', title:'Zeitangaben', goal:'Du kannst sagen, wann etwas passiert.', items:`
heute Abend|tonight / this evening|vanavond|Was machst du heute Abend?|What are you doing tonight?|Wat doe je vanavond?||
morgen früh|tomorrow morning|morgenochtend / morgenvroeg|Ich fahre morgen früh.|I'm leaving tomorrow morning.|Ik vertrek morgenochtend.||
noch|still|nog|Ich bin noch müde.|I'm still tired.|Ik ben nog moe.||
schon|already|al|Bist du schon fertig?|Are you finished already?|Ben je al klaar?||
bald|soon|binnenkort / straks|Ich komme bald zurück.|I'll be back soon.|Ik kom binnenkort terug.||„Tot snel!“ = Bis bald!
nach (zeitlich)|after|na|Nach dem Essen gehen wir spazieren.|After dinner we go for a walk.|Na het eten gaan we wandelen.||Achtung: „naar“ heisst nach (Richtung), „na“ = nach (Zeit).
vor (zeitlich)|before|voor|Vor dem Essen Hände waschen!|Wash your hands before eating!|Voor het eten handen wassen!||
jeden Tag|every day|elke dag / iedere dag|Ich lerne jeden Tag.|I study every day.|Ik leer elke dag.||
`}
]}
];
