// The questions, by topic. Each one takes three lines:
//   the source: a page of en.wikipedia.org, or a full address
//   English: question | right answer | wrong | wrong | wrong | why
//   Spanish: the same, in the same order
// The game shuffles the answers. Check every question, and its "why", against the source before adding it.
const QUESTIONS=`
#customs
Etiquette_in_Japan
What can you do out loud over a bowl of noodles in Japan without anyone minding?|Slurp|Whistle|Sing|Blow on them|It’s considered quite appropriate, above all with ramen and soba.
¿Qué puedes hacer con ruido delante de un plato de fideos en Japón sin que nadie se moleste?|Sorber|Silbar|Cantar|Soplar|Está bien visto, sobre todo con el ramen y el soba.
https://www.sbs.com.au/news/article/from-eating-grapes-to-breaking-dishes-how-cultures-around-the-world-celebrate-the-new-year/jaox3ybk7
What do Danes throw at their friends’ front doors on New Year’s Eve?|Plates|Eggs|Snowballs|Beer bottles|The bigger the pile of broken china on your doorstep, the luckier your year.
¿Qué lanzan los daneses contra la puerta de sus amigos en Nochevieja?|Platos|Huevos|Bolas de nieve|Botellas de cerveza|Cuanto mayor es el montón de vajilla rota en tu puerta, mejor será el año.
Nod_(gesture)
In which country can a nod of the head mean “no”?|Bulgaria|Portugal|Norway|Ireland|A single nod upwards is a no. Asking for a coffee there can take a while.
¿En qué país puede significar «no» un gesto de cabeza que parece un «sí»?|Bulgaria|Portugal|Noruega|Irlanda|Levantar la cabeza una sola vez es decir que no. Pedir un café puede llevar su tiempo.
Day_of_the_Dead
Which flower guides the dead home on Mexico’s Day of the Dead?|The marigold|The white lily|The red rose|The orchid|Their bright petals and strong scent are said to lead the souls to the altar.
¿Qué flor guía a los difuntos hasta casa en el Día de Muertos de México?|El cempasúchil|La azucena|La rosa roja|La orquídea|Se dice que el color y el olor fuerte de sus pétalos llevan a las almas hasta el altar.
Songkran_(Thailand)
How do people celebrate Songkran, the Thai New Year, in the street?|Throwing water|Throwing flour|Burning kites|Racing elephants|It’s in April, and the main streets are closed to traffic for the water fights.
¿Cómo se celebra en la calle el Songkran, el Año Nuevo tailandés?|Tirando agua|Tirando harina|Quemando cometas|Corriendo en elefante|Es en abril, y las calles principales se cortan al tráfico para las batallas de agua.
Små_grodorna
Which animal do Swedes imitate as they hop around the midsummer pole?|The frog|The bear|The stork|The elk|The song is called “The Little Frogs”. It points out that they have neither ears nor tails.
¿A qué animal imitan los suecos cuando saltan alrededor del palo de San Juan?|A la rana|Al oso|A la cigüeña|Al alce|La canción se llama «Las ranitas» y explica que no tienen ni orejas ni cola.
Tetraphobia
Which number do many people in China, Japan and Korea avoid?|4|7|9|13|In those languages it sounds the same as, or close to, the word for “death”. Some buildings skip that floor.
¿Qué número evita mucha gente en China, Japón y Corea?|El 4|El 7|El 9|El 13|En esos idiomas suena igual o casi igual que «muerte». Hay edificios que se saltan esa planta.
Wigilia
What do Polish families traditionally leave at the table on Christmas Eve?|An empty seat|An unlit candle|A raw egg|A broken cup|It’s for an unexpected guest. Nobody should be left without dinner that night.
¿Qué dejan tradicionalmente las familias polacas en la mesa en Nochebuena?|Un sitio vacío|Una vela apagada|Un huevo crudo|Una taza rota|Es para un invitado inesperado. Esa noche nadie debería quedarse sin cenar.
Coffee_ceremony_of_Ethiopia_and_Eritrea
How many rounds of coffee are served in a traditional Ethiopian coffee ceremony?|Three|One|Five|Seven|Each round has its own name, and the last one, baraka, means “to be blessed”.
¿Cuántas rondas de café se sirven en la ceremonia tradicional etíope?|Tres|Una|Cinco|Siete|Cada ronda tiene su nombre, y la última, baraka, significa «ser bendecido».
Befana
Who brings Italian children presents on the eve of Epiphany?|An old woman on a broomstick|Three bakers from Naples|A goat with golden horns|A sailor with a sack|She’s called the Befana. Good children get sweets and the rest get coal.
¿Quién trae regalos a los niños italianos la víspera de Reyes?|Una anciana en escoba|Tres panaderos de Nápoles|Una cabra de cuernos de oro|Un marinero con un saco|Se llama la Befana. A los buenos les deja dulces y a los demás, carbón.
Tió_de_Nadal
What do children in Catalonia hit with sticks at Christmas to get presents?|A log|A drum|A snowman|A sack of nuts|It’s called the Tió. They feed it and keep it warm for days, and then they beat it until it poos gifts.
¿A qué le dan palos los niños en Cataluña por Navidad para que suelte regalos?|A un tronco|A un tambor|A un muñeco de nieve|A un saco de nueces|Es el Tió. Le dan de comer y lo abrigan durante días, y luego le pegan para que cague regalos.
Kintsugi
In Japan, what does a kintsugi craftsperson do with a broken bowl?|Mends it with lacquer and gold|Buries it in the garden|Grinds it into new clay|Gives the pieces to the guests|The cracks stay in plain sight, as part of the bowl’s history.
¿Qué hace en Japón un artesano del kintsugi con un cuenco roto?|Lo repara con laca y oro|Lo entierra en el jardín|Lo muele para hacer barro|Reparte los trozos entre los invitados|Las grietas quedan bien a la vista, como parte de la historia del cuenco.
Saint_George's_Day_in_Catalonia
What do people in Catalonia give each other on 23 April?|Books and roses|Gloves and lemons|Bread and candles|Hats and almonds|It’s Saint George’s Day. Since 1995 the same date has also been World Book Day.
¿Qué se regala en Cataluña el 23 de abril?|Libros y rosas|Guantes y limones|Pan y velas|Sombreros y almendras|Es Sant Jordi. Desde 1995, esa fecha es también el Día Mundial del Libro.
https://www.euronews.com/culture/2025/07/04/everything-you-need-to-know-about-the-wife-carrying-world-championship-in-finland
What does the winner get at the Wife Carrying World Championships in Finland?|The wife’s weight in beer|A week in a sauna|A live reindeer|A gold wedding ring|It’s held in Sonkajärvi. There’s no medal and no prize money.
¿Qué se lleva quien gana el Mundial de carrera con la mujer a cuestas, en Finlandia?|El peso de ella en cerveza|Una semana de sauna|Un reno vivo|Un anillo de oro|Se celebra en Sonkajärvi. No hay ni medalla ni dinero.
First-foot
In Scotland, which gift does the first visitor of the New Year traditionally bring?|Coal|A horseshoe|Wool|A fish hook|The first person through the door sets the luck for the year, and the gifts stand for things like food, warmth and good cheer.
¿Qué regalo trae tradicionalmente en Escocia la primera visita del año?|Carbón|Una herradura|Lana|Un anzuelo|Quien entra primero marca la suerte del año, y los regalos representan cosas como la comida, el calor y la alegría.
Jewish_wedding
What is broken underfoot at the end of a Jewish wedding ceremony?|A glass|A loaf|A walnut|A wooden spoon|One common explanation is that it recalls the destruction of the Temple in Jerusalem, even on a happy day.
¿Qué se rompe de un pisotón al final de una boda judía?|Una copa|Un pan|Una nuez|Una cuchara de madera|Una explicación habitual es que recuerda la destrucción del Templo de Jerusalén, incluso en un día feliz.
Miyeok-guk
What kind of soup do Koreans traditionally have on their birthday?|Seaweed|Pumpkin|Chicken|Beetroot|New mothers eat it after giving birth, so on your birthday it’s also a nod to your mum.
¿De qué es la sopa que se toma tradicionalmente en Corea el día del cumpleaños?|De algas|De calabaza|De pollo|De remolacha|Es la que toman las madres después del parto, así que también es un guiño a la tuya.
Chaharshanbe_Suri
What do Iranians jump over just before their New Year?|Bonfires|Streams|Carpets|Sleeping relatives|It’s done on the eve of the last Wednesday of the year, and the fire is asked to take away your paleness.
¿Por encima de qué saltan los iraníes justo antes de su Año Nuevo?|De hogueras|De arroyos|De alfombras|De parientes dormidos|Se hace la víspera del último miércoles del año, y se le pide al fuego que se lleve la palidez.
Quinceañera
How old is a girl when her family throws her a quinceañera?|15|13|16|18|The name gives it away: quince is Spanish for fifteen.
¿Qué edad se celebra por todo lo alto con una quinceañera en Latinoamérica?|15|13|16|18|El nombre lo dice todo. En Estados Unidos, la gran fiesta suele ser a los 16.
Haka
Which people does the haka come from?|The Māori|The Inuit|The Zulu|The Sami|The All Blacks made it famous, but it’s also performed at funerals and to welcome important guests.
¿De qué pueblo viene la haka?|Del maorí|Del inuit|Del zulú|Del sami|Los All Blacks la hicieron famosa, pero también se baila en funerales y para recibir a invitados importantes.
#history
Gregorian_calendar
In 1582, which day came after Thursday 4 October in Spain and Italy?|Friday 15 October|Friday 5 October|Thursday 4 October again|Monday 1 November|The new Gregorian calendar skipped ten days to catch up with the sun.
En 1582, ¿qué día vino en España y en Italia después del jueves 4 de octubre?|El viernes 15 de octubre|El viernes 5 de octubre|Otra vez el jueves 4|El lunes 1 de noviembre|El nuevo calendario gregoriano se saltó diez días para ponerse al día con el sol.
Juan_Sebastián_Elcano
Who was in command when the first ship to sail around the world got home?|Juan Sebastián Elcano|Ferdinand Magellan|Francis Drake|Vasco da Gama|Magellan led the expedition but was killed in the Philippines. Elcano brought the Victoria home in 1522.
¿Quién iba al mando cuando volvió el primer barco que dio la vuelta al mundo?|Juan Sebastián Elcano|Fernando de Magallanes|Francis Drake|Vasco da Gama|Magallanes dirigía la expedición, pero murió en Filipinas. Elcano trajo la Victoria a casa en 1522.
Hundred_Years'_War
How long did the Hundred Years’ War last?|116 years|100 years|99 years|87 years|It ran from 1337 to 1453, with several truces in between. Rounding down made for a better name.
¿Cuánto duró la guerra de los Cien Años?|116 años|100 años|99 años|87 años|Fue de 1337 a 1453, con varias treguas por medio. Redondeando quedaba mejor el nombre.
Cleopatra
Where did Cleopatra’s family originally come from?|Macedonia|Nubia|Persia|Rome|She descended from Ptolemy, one of Alexander the Great’s generals. Her first language was Greek.
¿De dónde venía la familia de Cleopatra?|De Macedonia|De Nubia|De Persia|De Roma|Descendía de Ptolomeo, un general de Alejandro Magno. Su lengua materna era el griego.
Rosetta_Stone
The Rosetta Stone has the same text in hieroglyphs, in Demotic and in what else?|Ancient Greek|Latin|Hebrew|Persian|Scholars could read the Greek part, and that helped them crack the hieroglyphs.
La piedra de Rosetta lleva el mismo texto en jeroglíficos, en demótico y ¿en qué más?|En griego antiguo|En latín|En hebreo|En persa|La parte griega sí se sabía leer, y eso ayudó a descifrar los jeroglíficos.
Fall_of_the_Berlin_Wall
In which year did the Berlin Wall fall?|1989|1979|1985|1991|On 9 November a spokesman said by mistake that the new travel rules applied immediately, and crowds went to the crossings.
¿En qué año cayó el Muro de Berlín?|1989|1979|1985|1991|El 9 de noviembre un portavoz dijo por error que se podía cruzar de inmediato, y la gente se fue en masa a los pasos.
Tulip_mania
In which country did tulip bulbs reach crazy prices in the 1630s?|The Netherlands|Turkey|France|England|Prices collapsed in February 1637. It’s often called the first speculative bubble.
¿En qué país llegaron los bulbos de tulipán a precios disparatados hacia 1637?|En los Países Bajos|En Turquía|En Francia|En Inglaterra|Los precios se hundieron en febrero de 1637. Se la suele llamar la primera burbuja especulativa.
Anglo-Zanzibar_War
Roughly how long was the shortest war in history, between Britain and Zanzibar?|Under an hour|One day|Six days|Two weeks|It was on 27 August 1896 and took between 38 and 45 minutes.
¿Cuánto duró, más o menos, la guerra más corta de la historia, entre Reino Unido y Zanzíbar?|Menos de una hora|Un día|Seis días|Dos semanas|Fue el 27 de agosto de 1896 y duró entre 38 y 45 minutos.
Emu_War
Who did Australian soldiers with machine guns fail to defeat in 1932?|Emus|Rabbits|Gold miners|Pirates|Around 20,000 of the birds were eating the wheat. They ran fast, scattered, and carried on eating.
¿A quién no consiguieron derrotar unos soldados australianos con ametralladoras en 1932?|A los emúes|A los conejos|A los buscadores de oro|A los piratas|Unas 20.000 de estas aves se comían el trigo. Corrían, se dispersaban y seguían comiendo.
Women's_suffrage_in_New_Zealand
Which self-governing country was the first to let women vote in national elections?|New Zealand|Switzerland|The United States|Sweden|It was in 1893, after a petition with nearly 32,000 signatures.
¿Cuál fue el primer país con gobierno propio en el que las mujeres votaron en elecciones nacionales?|Nueva Zelanda|Suiza|Estados Unidos|Suecia|Fue en 1893, tras una petición con casi 32.000 firmas.
Jikji
Where was the oldest surviving book printed with movable metal type made?|Korea|Germany|Egypt|Italy|It’s the Jikji, from 1377, 78 years before Gutenberg’s Bible.
¿Dónde se hizo el libro más antiguo que se conserva impreso con tipos móviles de metal?|En Corea|En Alemania|En Egipto|En Italia|Es el Jikji, de 1377, 78 años anterior a la Biblia de Gutenberg.
Fall_of_Constantinople
Who captured Constantinople in 1453?|The Ottomans|The Mongols|The Vikings|The Venetians|It was the end of the Byzantine Empire. Sultan Mehmed II had come to the throne two years earlier, at 19.
¿Quién tomó Constantinopla en 1453?|Los otomanos|Los mongoles|Los vikingos|Los venecianos|Fue el final del Imperio bizantino. El sultán Mehmed II había llegado al trono dos años antes, con 19.
Ancient_Olympic_Games
Which god were the ancient Olympic Games held for?|Zeus|Apollo|Ares|Poseidon|They were part of a religious festival at Olympia, and winners got a wreath of olive leaves.
¿En honor de qué dios se celebraban los Juegos Olímpicos antiguos?|De Zeus|De Apolo|De Ares|De Poseidón|Eran parte de una fiesta religiosa en Olimpia, y quien ganaba se llevaba una corona de olivo.
Mongol_Empire
Which was the largest empire ever in one unbroken piece of land?|The Mongol|The Roman|The Persian|The Ottoman|At its height it went from the Sea of Japan to parts of Eastern Europe.
¿Cuál ha sido el mayor imperio de la historia en un solo territorio continuo?|El mongol|El romano|El persa|El otomano|En su mejor momento iba del mar de Japón a partes de Europa del Este.
Haitian_Revolution
Which country was born from a successful revolt by enslaved people?|Haiti|Jamaica|Cuba|Liberia|The revolt began in 1791 against French rule, and independence came in 1804.
¿Qué país nació de una rebelión de personas esclavizadas que triunfó?|Haití|Jamaica|Cuba|Liberia|La rebelión contra el dominio francés empezó en 1791 y la independencia llegó en 1804.
Defenestrations_of_Prague
What happened to three officials in Prague in 1618, just before the Thirty Years’ War?|They were thrown out of a window|They were locked in a cellar|They were sold to pirates|They were lost in a card game|All three survived a fall of about 21 metres. Catholics thanked the Virgin Mary and Protestants, a dung heap.
¿Qué les pasó a tres funcionarios en Praga en 1618, justo antes de la guerra de los Treinta Años?|Los tiraron por la ventana|Los encerraron en un sótano|Los vendieron a unos piratas|Se los jugaron a las cartas|Los tres sobrevivieron a una caída de unos 21 metros. Los católicos dieron las gracias a la Virgen y los protestantes, al estiércol.
Tyrian_purple
What was the precious purple dye of ancient emperors made from?|Sea snails|Blackberries|Beetles|Crushed amethysts|It took thousands of them to dye very little cloth, so wearing purple said plenty about your money.
¿De qué se sacaba el valioso tinte púrpura de los emperadores antiguos?|De caracoles de mar|De moras|De escarabajos|De amatistas molidas|Hacían falta miles para teñir muy poca tela, así que vestir de púrpura decía mucho de tu dinero.
Quipu
What did the Incas use to keep records?|Knotted cords|Clay tablets|Painted shells|Carved bones|They’re called quipus, and the knots stored numbers such as taxes and census figures.
¿Qué usaban los incas para llevar las cuentas?|Cuerdas con nudos|Tablillas de arcilla|Conchas pintadas|Huesos tallados|Se llaman quipus, y los nudos guardaban cifras como los impuestos o el censo.
Hatshepsut
What did Queen Hatshepsut wear in many of her official portraits?|A false beard|A necklace of teeth|A lion’s mane|A blindfold|It was part of the traditional image of a pharaoh, and she was the pharaoh.
¿Qué llevaba la reina Hatshepsut en muchos de sus retratos oficiales?|Una barba postiza|Un collar de dientes|Una melena de león|Una venda en los ojos|Era parte de la imagen tradicional del faraón, y el faraón era ella.
Carnation_Revolution
In which country did people put carnations in soldiers’ rifles in 1974?|Portugal|Greece|Chile|Hungary|The Carnation Revolution ended the dictatorship, with hardly any shots fired.
¿En qué país puso la gente claveles en los fusiles de los soldados en 1974?|En Portugal|En Grecia|En Chile|En Hungría|La Revolución de los Claveles acabó con la dictadura casi sin disparar un tiro.
#philosophy
Ship_of_Theseus
You replace every plank of a ship, one by one. What does this old puzzle ask?|Is it still the same ship?|Who owns the old planks?|Will it still float?|When is a ship finished?|It’s the Ship of Theseus. Swap “ship” for “me” and it keeps you up at night.
Cambias todas las tablas de un barco, una a una. ¿Qué pregunta este viejo enigma?|¿Sigue siendo el mismo barco?|¿De quién son las tablas viejas?|¿Seguirá flotando?|¿Cuándo está acabado un barco?|Es el barco de Teseo. Cambia «barco» por «yo» y ya no duermes.
Socrates
How did Socrates die?|He drank poison|He fell off a cliff|He drowned at sea|He was stabbed|An Athenian court found him guilty of impiety and corrupting the young. He turned down offers of help to escape.
¿Cómo murió Sócrates?|Bebiendo veneno|Cayendo por un barranco|Ahogado en el mar|Apuñalado|Un tribunal de Atenas lo condenó por impiedad y por corromper a los jóvenes. Le ofrecieron escapar y dijo que no.
Allegory_of_the_cave
What do the prisoners in Plato’s cave take for reality?|Shadows|Echoes of the sea|Their dreams|Paintings|They’ve only ever seen shadows on a wall. If one got out and came back, the rest would think the trip had done him harm.
¿Qué toman por la realidad los prisioneros de la caverna de Platón?|Unas sombras|El eco del mar|Sus sueños|Unas pinturas|Solo han visto sombras en una pared. Si uno saliera y volviese, los demás pensarían que el viaje le ha sentado mal.
Cogito,_ergo_sum
Who wrote “I think, therefore I am”?|René Descartes|Blaise Pascal|Voltaire|David Hume|He tried to doubt everything, and noticed there had to be someone doing the doubting. It came out in French first, in 1637.
¿Quién escribió «Pienso, luego existo»?|René Descartes|Blaise Pascal|Voltaire|David Hume|Intentó dudar de todo y vio que tenía que haber alguien dudando. Lo publicó primero en francés, en 1637.
Diogenes
What did Diogenes the Cynic live in, in Athens?|A big jar|A fig tree|A beached boat|A tomb|He had very few possessions. When Alexander the Great offered him a favour, he’s said to have asked him to get out of his sunlight.
¿Dónde vivía en Atenas Diógenes el Cínico?|En una tinaja|En una higuera|En una barca varada|En una tumba|Tenía poquísimas cosas. Dicen que Alejandro Magno le ofreció un favor y él le pidió que no le tapara el sol.
God_is_dead
Which philosopher is famous for “God is dead”?|Friedrich Nietzsche|Karl Marx|Arthur Schopenhauer|Bertrand Russell|In The Gay Science it’s a madman who shouts it, and it sounds more like a warning than a party.
¿Qué filósofo es famoso por «Dios ha muerto»?|Friedrich Nietzsche|Karl Marx|Arthur Schopenhauer|Bertrand Russell|En La gaya ciencia lo grita un loco, y suena más a aviso que a fiesta.
Epicurus
Where did Epicurus teach in Athens?|In his garden|In a tavern|On a ship|In a prison|His school was known as the Garden. It welcomed women too.
¿Dónde enseñaba Epicuro en Atenas?|En su jardín|En una taberna|En un barco|En una cárcel|Su escuela se conocía como el Jardín. También admitía a mujeres.
Stoicism
What are the Stoics named after?|A porch|A mountain|A king|A type of stone|Zeno of Citium taught at the Stoa Poikile, the “painted porch”, by the market in Athens.
¿De dónde viene el nombre de los estoicos?|De un pórtico|De una montaña|De un rey|De un tipo de piedra|Zenón de Citio daba clase en la Stoa Poikile, el «pórtico pintado», junto al ágora de Atenas.
The_Second_Sex
Who wrote “One is not born, but rather becomes, a woman”?|Simone de Beauvoir|Virginia Woolf|Hannah Arendt|Mary Wollstonecraft|It’s in The Second Sex, from 1949. The Vatican put the book on its list of banned books.
¿Quién escribió «No se nace mujer: se llega a serlo»?|Simone de Beauvoir|Virginia Woolf|Hannah Arendt|Mary Wollstonecraft|Está en El segundo sexo, de 1949. El Vaticano puso el libro en su lista de prohibidos.
No_Exit
“Hell is other people” is a line from what?|A play by Sartre|A poem by Dante|A letter by Voltaire|A sermon by Luther|In No Exit, from 1944, three dead people are shut in a room together for ever. There’s no need for a torturer.
«El infierno son los otros». ¿De dónde sale esta frase?|De una obra de teatro de Sartre|De un poema de Dante|De una carta de Voltaire|De un sermón de Lutero|En A puerta cerrada, de 1944, tres muertos comparten habitación para siempre. No hace falta verdugo.
Leviathan_(Hobbes_book)
What did Hobbes say life would be like without any government?|Nasty, brutish and short|Free, simple and happy|Slow, quiet and equal|Dull, cold and sober|He wrote Leviathan during the English Civil War, which may explain the mood.
¿Cómo sería la vida sin ningún gobierno, según Hobbes?|Desagradable, brutal y corta|Libre, sencilla y feliz|Lenta, tranquila e igual para todos|Aburrida, fría y sobria|Escribió el Leviatán durante la guerra civil inglesa, lo que quizá explique el humor.
Jeremy_Bentham
What did Jeremy Bentham want done with his body after he died?|Dress it and put it on display|Bury it at sea|Fire it from a cannon|Send it to the king|It’s still at University College London: his skeleton in his own clothes, with a wax head.
¿Qué quiso Jeremy Bentham que hicieran con su cuerpo al morir?|Vestirlo y exponerlo|Lanzarlo al mar|Dispararlo con un cañón|Enviárselo al rey|Sigue en el University College de Londres: su esqueleto, con su ropa y una cabeza de cera.
Trolley_problem
Which philosopher raised the runaway tram problem in 1967?|Philippa Foot|John Rawls|Iris Murdoch|Ludwig Wittgenstein|Do you let it kill five people, or steer it towards one? It got its usual name later, from Judith Jarvis Thomson.
¿Quién planteó en 1967 el dilema del tranvía sin frenos?|Philippa Foot|John Rawls|Iris Murdoch|Ludwig Wittgenstein|¿Dejas que mate a cinco personas o lo desvías hacia una? El nombre se lo puso después Judith Jarvis Thomson.
Categorical_imperative
“Act only as if everyone were to do the same.” Whose rule is this, more or less?|Immanuel Kant|Niccolò Machiavelli|John Stuart Mill|Michel de Montaigne|It’s the categorical imperative. It works for lies, for money you won’t pay back and for leaving a towel on a sunbed.
«Actúa solo como si todo el mundo fuera a hacer lo mismo». ¿De quién es, más o menos, esta norma?|De Immanuel Kant|De Nicolás Maquiavelo|De John Stuart Mill|De Michel de Montaigne|Es el imperativo categórico. Sirve para las mentiras, para el dinero que no piensas devolver y para la toalla en la tumbona.
Zhuangzi_(book)
What did Zhuangzi dream he was, and then wonder if it was dreaming him?|A butterfly|A carp|An emperor|A cloud|It’s one of the best-known stories in Chinese philosophy, over two thousand years old.
¿Qué soñó Zhuangzi que era, y luego dudó si no sería ella quien lo soñaba a él?|Una mariposa|Una carpa|Una emperatriz|Una nube|Es uno de los relatos más conocidos de la filosofía china, con más de dos mil años.
Aristotle
Which future conqueror had Aristotle as his tutor?|Alexander the Great|Julius Caesar|Hannibal|Xerxes|Alexander’s father, Philip II of Macedon, hired him around 343 BC.
¿Qué futuro conquistador tuvo de profesor a Aristóteles?|Alejandro Magno|Julio César|Aníbal|Jerjes|Lo contrató su padre, Filipo II de Macedonia, hacia el 343 antes de Cristo.
Hypatia
In which city did Hypatia teach philosophy and astronomy?|Alexandria|Carthage|Jerusalem|Syracuse|She was a respected teacher and adviser there. A Christian mob murdered her in the year 415.
¿En qué ciudad enseñaba Hipatia filosofía y astronomía?|En Alejandría|En Cartago|En Jerusalén|En Siracusa|Allí era una maestra y consejera respetada. La asesinó una turba de cristianos en el año 415.
The_Myth_of_Sisyphus
Who said we must imagine Sisyphus happy, pushing his rock for ever?|Albert Camus|Søren Kierkegaard|Martin Heidegger|Homer|The struggle itself, he wrote in 1942, is enough to fill a man’s heart. Handy for Mondays.
¿Quién dijo que hay que imaginarse a Sísifo feliz, empujando su roca para siempre?|Albert Camus|Søren Kierkegaard|Martin Heidegger|Homero|El propio esfuerzo, escribió en 1942, basta para llenar el corazón de un hombre. Útil para los lunes.
Philosophy
What does the word “philosophy” literally mean?|Love of wisdom|Art of doubt|Search for God|Science of the soul|It comes from the Greek philos, love, and sophia, wisdom.
¿Qué significa literalmente la palabra «filosofía»?|Amor a la sabiduría|Arte de la duda|Búsqueda de Dios|Ciencia del alma|Viene del griego philos, amor, y sophia, sabiduría.
Zeno's_paradoxes
In Zeno’s famous paradox, who can Achilles never catch?|A tortoise|A hare|His shadow|A snail|Each time he gets to where the tortoise was, it has moved on a bit. Try it at home: you’ll catch it.
En la famosa paradoja de Zenón, ¿a quién no alcanza nunca Aquiles?|A una tortuga|A una liebre|A su sombra|A un caracol|Cada vez que llega a donde estaba la tortuga, ella ha avanzado un poco. Pruébalo en casa: la alcanzas.
#science
Venus
On which planet does one spin take longer than a whole year?|Venus|Mars|Saturn|Neptune|It turns once every 243 Earth days and goes round the sun in 225. It also spins backwards.
¿Qué planeta tarda más en girar sobre sí mismo que en dar la vuelta al Sol?|Venus|Marte|Saturno|Neptuno|Gira una vez cada 243 días terrestres y rodea el Sol en 225. Además, gira al revés.
Marie_Curie
Marie Curie won two Nobel Prizes. In which fields?|Physics and chemistry|Chemistry and medicine|Physics and peace|Medicine and peace|She’s the only person to have won it in two different sciences.
Marie Curie ganó dos premios Nobel. ¿De qué?|De Física y de Química|De Química y de Medicina|De Física y de la Paz|De Medicina y de la Paz|Es la única persona que lo ha ganado en dos ciencias distintas.
Hydrogen
What is the most abundant element in the universe?|Hydrogen|Oxygen|Carbon|Iron|It makes up about three quarters of all normal matter. Stars burn it to shine.
¿Cuál es el elemento más abundante del universo?|El hidrógeno|El oxígeno|El carbono|El hierro|Es unas tres cuartas partes de la materia normal. Las estrellas brillan gracias a él.
Penicillin
What was growing by accident on Alexander Fleming’s plate when he found penicillin?|A mould|A moss|A yeast|A fern|In 1928 he noticed that it seemed to be killing the bacteria. Sometimes it pays to look before you wash up.
¿Qué creció por accidente en la placa de Alexander Fleming cuando descubrió la penicilina?|Un moho|Un musgo|Una levadura|Un helecho|En 1928 vio que parecía estar matando a las bacterias. A veces conviene mirar antes de fregar.
Gold
Which metal has the chemical symbol Au?|Gold|Silver|Aluminium|Copper|It comes from its Latin name, aurum.
¿Qué metal tiene el símbolo químico Au?|El oro|La plata|El aluminio|El cobre|Viene de su nombre en latín, aurum.
Sunlight
How long does sunlight take to reach Earth?|About 8 minutes|About 1 second|About 3 hours|About 2 days|The sun you see is always the one from a little while ago.
¿Cuánto tarda la luz del Sol en llegar a la Tierra?|Unos 8 minutos|Un segundo|Unas 3 horas|Un par de días|El sol que ves es siempre el de hace un ratito.
Stapes
Where is the smallest bone in your body?|In the ear|In the nose|In the little toe|In the wrist|It’s the stapes, or stirrup, about 3 millimetres long. It passes sound on to the inner ear.
¿Dónde está el hueso más pequeño de tu cuerpo?|En el oído|En la nariz|En el meñique del pie|En la muñeca|Es el estribo, de unos 3 milímetros. Transmite el sonido al oído interno.
Blood_type
Which type of red blood cells can be given to almost anyone?|O negative|AB positive|A positive|B negative|That’s why hospitals use it in emergencies, when there’s no time to check.
¿Qué tipo de glóbulos rojos se le puede poner a casi cualquiera?|0 negativo|AB positivo|A positivo|B negativo|Por eso se usa en urgencias, cuando no hay tiempo de comprobar nada.
Mercury_(element)
Which metal is liquid at room temperature?|Mercury|Tin|Zinc|Lead|It doesn’t freeze until about 39 degrees below zero. It’s also toxic, so fewer and fewer thermometers use it.
¿Qué metal es líquido a temperatura ambiente?|El mercurio|El estaño|El zinc|El plomo|No se congela hasta unos 39 grados bajo cero. También es tóxico, así que cada vez se usa menos en termómetros.
Photo_51
What did “Photo 51”, taken in Rosalind Franklin’s lab, help to reveal?|The shape of DNA|The age of the Earth|The surface of Mars|The speed of light|It’s an X-ray image from 1952. It was shown to James Watson without her knowing.
¿Qué ayudó a descubrir la «Foto 51», hecha en el laboratorio de Rosalind Franklin?|La forma del ADN|La edad de la Tierra|La superficie de Marte|La velocidad de la luz|Es una imagen de rayos X de 1952. Se la enseñaron a James Watson sin que ella lo supiera.
Diamond
What are diamonds made of?|Carbon|Silicon|Quartz|Calcium|It’s the same element as in pencil lead, only the atoms are arranged differently.
¿De qué están hechos los diamantes?|De carbono|De silicio|De cuarzo|De calcio|Es el mismo elemento que la mina de un lápiz, con los átomos colocados de otra manera.
Absolute_zero
What is the lowest temperature possible?|−273.15 °C|−100 °C|−459.67 °C|There isn’t one|It’s called absolute zero, and it’s where the Kelvin scale starts. In Fahrenheit it’s −459.67 degrees.
¿Cuál es la temperatura más baja posible?|−273,15 °C|−100 °C|−459,67 °C|No hay límite|Se llama cero absoluto, y ahí empieza la escala Kelvin. En grados Fahrenheit son −459,67.
Olympus_Mons
Where is the tallest known volcano in the solar system?|On Mars|On Earth|On Venus|On the Moon|Olympus Mons is about 22 kilometres high, around two and a half times Everest.
¿Dónde está el volcán más alto que se conoce en el sistema solar?|En Marte|En la Tierra|En Venus|En la Luna|El monte Olimpo mide unos 22 kilómetros, unas dos veces y media el Everest.
Dmitri_Mendeleev
What did Mendeleev leave in his periodic table of 1869?|Gaps|Mistakes on purpose|Coded messages|His signature|They were for elements nobody had found yet. Gallium and germanium turned up later and fitted perfectly.
¿Qué dejó Mendeléyev en su tabla periódica de 1869?|Huecos|Errores a propósito|Mensajes en clave|Su firma|Eran para elementos que nadie había encontrado. El galio y el germanio aparecieron después y encajaban a la perfección.
Smallpox_vaccine
Which contagious disease was the first vaccine for?|Smallpox|Measles|Cholera|Polio|Edward Jenner used cowpox in 1796. The word vaccine comes from vacca, Latin for cow.
¿Contra qué enfermedad contagiosa fue la primera vacuna?|La viruela|El sarampión|El cólera|La polio|Edward Jenner usó la viruela de las vacas en 1796. De ahí viene la palabra vacuna.
Ada_Lovelace
Ada Lovelace is often called the first computer programmer. Who was her father?|Lord Byron|Charles Darwin|Isaac Newton|Charles Dickens|The poet and her mother split up a month after she was born. She was taught mathematics from an early age.
A Ada Lovelace se la suele llamar la primera programadora. ¿Quién era su padre?|Lord Byron|Charles Darwin|Isaac Newton|Charles Dickens|El poeta y su madre se separaron un mes después de nacer ella. Le enseñaron matemáticas desde pequeña.
Jocelyn_Bell_Burnell
What did Jocelyn Bell Burnell discover as a student in 1967?|Pulsars|Black holes|The rings of Uranus|X-rays|The Nobel Prize for it went to her supervisor and another astronomer.
¿Qué descubrió Jocelyn Bell Burnell en 1967, cuando era estudiante?|Los púlsares|Los agujeros negros|Los anillos de Urano|Los rayos X|El Nobel por el hallazgo se lo dieron a su director de tesis y a otro astrónomo.
Chromosome
How many chromosomes does a human cell normally have?|46|23|64|32|They come in 23 pairs, half from your mother and half from your father.
¿Cuántos cromosomas tiene normalmente una célula humana?|46|23|64|32|Van en 23 pares, la mitad de tu madre y la mitad de tu padre.
Sound
What can’t sound travel through?|A vacuum|Steel|Water|Wood|It needs something to shake. Film explosions in space would be silent.
¿Por dónde no puede viajar el sonido?|Por el vacío|Por el acero|Por el agua|Por la madera|Necesita algo que vibre. Las explosiones de las películas del espacio no se oirían.
Tooth_enamel
What is the hardest substance in the human body?|Tooth enamel|Thigh bone|Fingernail|Cartilage|It’s almost all mineral, and once it’s gone it doesn’t grow back. So, floss.
¿Cuál es la sustancia más dura del cuerpo humano?|El esmalte dental|El fémur|Las uñas|El cartílago|Es casi todo mineral, y cuando se pierde no vuelve a crecer. Así que usa el hilo dental.
#animals
Octopus
How many hearts does an octopus have?|Three|One|Two|Eight|Two pump blood through the gills and one sends it round the body. The blood is blue.
¿Cuántos corazones tiene un pulpo?|Tres|Uno|Dos|Ocho|Dos llevan la sangre por las branquias y uno la reparte por el cuerpo. Y la sangre es azul.
Seahorse
Who carries the babies in seahorses?|The father|The mother|Both in turns|Another species|The female lays the eggs in a pouch on his belly, and he’s the one who gives birth.
¿Quién lleva a las crías en los caballitos de mar?|El padre|La madre|Los dos, por turnos|Otra especie|La hembra pone los huevos en una bolsa que él tiene en la tripa, y el que da a luz es él.
Wombat
What shape is wombat poo?|Cubes|Spirals|Rings|Pyramids|They arrange it to mark their territory and to attract a mate.
¿Qué forma tiene la caca del wómbat?|De cubo|De espiral|De anillo|De pirámide|La van colocando para marcar su territorio y para atraer pareja.
Hummingbird
Which bird can fly backwards?|The hummingbird|The swallow|The eagle|The seagull|It can also hover on the spot, beating its wings dozens of times a second.
¿Qué pájaro puede volar hacia atrás?|El colibrí|La golondrina|El águila|La gaviota|También se queda quieto en el aire, batiendo las alas decenas de veces por segundo.
Flamingo
Why are flamingos pink?|Because of what they eat|To scare off predators|Because of the sun|They’re born that way|The colour comes from pigments in the plankton they feed on. The chicks hatch much greyer.
¿Por qué son rosas los flamencos?|Por lo que comen|Para asustar a los depredadores|Por el sol|Nacen así|El color viene de los pigmentos del plancton que comen. Las crías nacen mucho más grises.
Blue_whale
What is the largest animal known to have ever existed?|The blue whale|Diplodocus|The megalodon|The woolly mammoth|The longest confirmed one measured almost 30 metres.
¿Cuál es el animal más grande que se sabe que ha existido?|La ballena azul|El diplodocus|El megalodón|El mamut lanudo|La más larga confirmada medía casi 30 metros.
Platypus
What does a male platypus have on its hind legs?|Venomous spurs|Suckers|Small wings|Ears|It’s one of the few venomous mammals. It also lays eggs and has a bill.
¿Qué tiene el ornitorrinco macho en las patas de atrás?|Espolones con veneno|Ventosas|Unas alas pequeñas|Las orejas|Es uno de los pocos mamíferos venenosos. Además, pone huevos y tiene pico.
Sloth
Why does a sloth climb down from its tree about once a week?|To poo|To hunt|To sunbathe|To meet friends|It’s a risky trip, because on the ground it’s easy prey. Nobody is quite sure why it bothers.
¿Para qué baja el perezoso de su árbol más o menos una vez por semana?|Para hacer caca|Para cazar|Para tomar el sol|Para ver a los amigos|Es un viaje peligroso, porque en el suelo es presa fácil. Nadie sabe muy bien por qué se molesta.
Waggle_dance
How does a honey bee tell the others where the flowers are?|With a dance|With a song|By leaving drops of honey|By drawing in the wax|The waggle dance gives the direction and the distance. Karl von Frisch worked out what it meant.
¿Cómo les dice una abeja a las demás dónde están las flores?|Con un baile|Con un canto|Dejando gotas de miel|Dibujando en la cera|El baile indica la dirección y la distancia. Karl von Frisch descubrió lo que quería decir.
Cheetah
Which is the fastest animal on land?|The cheetah|The lion|The ostrich|The greyhound|It’s built for short sprints: light, long-legged and with a tail that works like a rudder.
¿Cuál es el animal más rápido en tierra?|El guepardo|El león|El avestruz|El galgo|Está hecho para carreras cortas: ligero, de patas largas y con una cola que le hace de timón.
Giraffe
How many bones are there in a giraffe’s neck?|7|14|21|32|The same as in yours, only each one can be more than 28 centimetres long.
¿Cuántos huesos tiene el cuello de una jirafa?|7|14|21|32|Los mismos que el tuyo, solo que cada uno puede medir más de 28 centímetros.
Arctic_tern
Which bird makes the longest migration in the animal kingdom?|The Arctic tern|The white stork|The wild goose|The barn swallow|It flies from the Arctic to the Antarctic and back every year, so it sees two summers.
¿Qué ave hace la migración más larga del reino animal?|El charrán ártico|La cigüeña blanca|El ganso salvaje|La golondrina común|Va del Ártico a la Antártida y vuelve cada año, así que vive dos veranos.
Horseshoe_crab
What colour is a horseshoe crab’s blood?|Blue|Yellow|Green|Black|It contains copper instead of iron. It’s used in medicine to detect traces of bacteria.
¿De qué color es la sangre del cangrejo herradura?|Azul|Amarilla|Verde|Negra|Lleva cobre en vez de hierro. Se usa en medicina para detectar restos de bacterias.
Elephant
How long is an elephant pregnant for?|Up to two years|Six months|Nine months|Up to four years|It’s between a year and a half and two years. The calf weighs around 120 kilos at birth.
¿Cuánto dura el embarazo de una elefanta?|Hasta dos años|Seis meses|Nueve meses|Hasta cuatro años|Entre año y medio y dos años. La cría pesa unos 120 kilos al nacer.
Fingerprint
What do koalas have that looks a lot like ours?|Fingerprints|Eyebrows|Belly buttons|Wisdom teeth|According to one study, they’re hard to tell from human ones even with an electron microscope.
¿Qué tienen los koalas que se parece muchísimo a lo nuestro?|Las huellas dactilares|Las cejas|El ombligo|Las muelas del juicio|Según un estudio, cuesta distinguirlas de las humanas incluso con un microscopio electrónico.
Cat
Which taste can’t cats notice?|Sweet|Salty|Bitter|Sour|One of their taste genes has a mutation. Your cake is safe, unless there’s cream.
¿Qué sabor no notan los gatos?|El dulce|El salado|El amargo|El ácido|Uno de sus genes del gusto tiene una mutación. Tu tarta está a salvo, salvo que lleve nata.
Turritopsis_dohrnii
What can the “immortal jellyfish” do when it’s hurt or old?|Turn young again|Split in two|Grow a shell|Sleep for a century|It goes back to an early stage of its life and starts over. It can still be eaten, though.
¿Qué puede hacer la «medusa inmortal» cuando está herida o vieja?|Volver a ser joven|Partirse en dos|Hacerse un caparazón|Dormir un siglo|Regresa a una etapa temprana de su vida y vuelve a empezar. Eso sí, se la pueden comer.
Emperor_penguin
Who keeps the egg warm in emperor penguins?|The father|The mother|The grandparents|The whole colony in turns|He holds it on his feet for more than two months in the Antarctic winter, without eating.
¿Quién da calor al huevo en los pingüinos emperador?|El padre|La madre|Los abuelos|Toda la colonia, por turnos|Lo sostiene sobre los pies más de dos meses, en pleno invierno antártico y sin comer.
Owl
What can’t an owl move?|Its eyes|Its tail|Its toes|Its tongue|That’s why it turns its head so much, up to 270 degrees.
¿Qué no puede mover un búho?|Los ojos|La cola|Los dedos|La lengua|Por eso gira tanto la cabeza, hasta 270 grados.
Axolotl
What can an axolotl do if it loses a leg?|Grow a new one|Swim faster|Change sex|Live without food|It can regrow parts of its heart and brain too. In the wild it only lives in the Valley of Mexico.
¿Qué puede hacer un ajolote si pierde una pata?|Hacerse otra|Nadar más rápido|Cambiar de sexo|Vivir sin comer|También regenera partes del corazón y del cerebro. En libertad solo vive en el valle de México.
#food
Saffron
Which part of a flower is saffron?|The stigmas|The petals|The seeds|The roots|Each crocus flower has only three, and they’re picked by hand. Hence the price.
¿Qué parte de la flor es el azafrán?|Los estigmas|Los pétalos|Las semillas|Las raíces|Cada flor tiene solo tres, y se cogen a mano. De ahí el precio.
Hummus
What is the main ingredient of hummus?|Chickpeas|Lentils|Aubergine|White beans|The word is simply Arabic for chickpeas.
¿Cuál es el ingrediente principal del hummus?|Los garbanzos|Las lentejas|La berenjena|Las alubias blancas|La palabra es, sin más, «garbanzos» en árabe.
Tomato
Where do tomatoes originally come from?|The Americas|Italy|India|Greece|They reached Europe in the 16th century. For a long time, many people thought they were poisonous.
¿De dónde vienen los tomates?|De América|De Italia|De la India|De Grecia|Llegaron a Europa en el siglo XVI. Durante mucho tiempo, mucha gente creyó que eran venenosos.
Cocoa_bean
Before the Spanish came, what were cocoa beans used for in Mexico and Central America, besides drinks?|Money|Fuel|Medicine for horses|Building|They were a common currency all over the region. Savings you could drink.
Antes de llegar los españoles, ¿para qué servían en México y Centroamérica las semillas de cacao, además de para beber?|Como dinero|Como leña|Para curar caballos|Para construir|Eran una moneda corriente en toda la región. Unos ahorros que se podían beber.
Croissant
Which country does the ancestor of the croissant come from?|Austria|Morocco|Belgium|Switzerland|It’s the kipferl, a crescent-shaped roll. An Austrian opened a Viennese bakery in Paris at the end of the 1830s.
¿De qué país viene el antepasado del cruasán?|De Austria|De Marruecos|De Bélgica|De Suiza|Es el kipferl, un bollo en forma de media luna. Un austriaco abrió una panadería vienesa en París a finales de la década de 1830.
Hawaiian_pizza
Where was pizza with pineapple invented?|Canada|Hawaii|Italy|Australia|Sam Panopoulos, who was born in Greece, made it in Ontario in 1962. Complaints go there.
¿Dónde se inventó la pizza con piña?|En Canadá|En Hawái|En Italia|En Australia|La hizo en Ontario en 1962 Sam Panopoulos, nacido en Grecia. Las quejas, allí.
Wasabi
What is imitation wasabi usually made of?|Dyed horseradish|Mashed avocado|Green mustard leaves|Spinach and chilli|The real plant is expensive and hard to grow, and the fresh paste soon loses its flavour.
¿De qué suele estar hecho el wasabi de imitación?|De rábano picante teñido|De aguacate machacado|De hojas de mostaza verde|De espinacas con guindilla|La planta de verdad es cara y difícil de cultivar, y la pasta fresca pierde pronto el sabor.
Berry_(botany)
Which of these is a berry, according to botanists?|The banana|The strawberry|The raspberry|The blackberry|Tomatoes, grapes and aubergines are berries too. Botanists must be fun at breakfast.
¿Cuál de estas frutas es una baya, según la botánica?|El plátano|La fresa|La frambuesa|La mora|También lo son el tomate, la uva y la berenjena. Qué desayunos, los de los botánicos.
Tempura
Who brought the frying technique behind tempura to Japan?|The Portuguese|The Chinese|The Dutch|The Koreans|They arrived in Nagasaki in the 16th century.
¿Quién llevó a Japón la técnica de fritura de la tempura?|Los portugueses|Los chinos|Los holandeses|Los coreanos|Llegaron por Nagasaki en el siglo XVI.
Kimchi
Which vegetable is the best-known kimchi made from?|Cabbage|Carrot|Spinach|Leek|There are hundreds of kinds, though. Many people in Korean cities have a special fridge just for it.
¿De qué verdura es el kimchi más conocido?|De col|De zanahoria|De espinacas|De puerro|Eso sí, hay cientos de tipos. En las ciudades coreanas mucha gente tiene una nevera solo para él.
Capsaicin
Which animals don’t notice that chillies are hot?|Birds|Mice|Monkeys|Dogs|That suits the plant very well: birds spread its seeds without chewing them.
¿Qué animales no notan que la guindilla pica?|Las aves|Los ratones|Los monos|Los perros|A la planta le viene de maravilla: las aves reparten las semillas sin masticarlas.
Sandwich
Who is the sandwich named after?|An English earl|A French cook|A Scottish sailor|A Dutch baker|The 4th Earl of Sandwich is said to have asked for meat between bread so he could go on playing cards.
¿De quién le viene el nombre al sándwich?|De un conde inglés|De un cocinero francés|De un marinero escocés|De un panadero holandés|Cuentan que el cuarto conde de Sandwich pedía la carne entre panes para no dejar la partida de cartas.
Vanilla
What kind of plant does vanilla come from?|An orchid|A palm tree|A cactus|A daisy|Outside Mexico it has to be pollinated by hand. Edmond Albius, an enslaved boy of 12, worked out how.
¿De qué planta sale la vainilla?|De una orquídea|De una palmera|De un cactus|De una margarita|Fuera de México hay que polinizarla a mano. Descubrió cómo Edmond Albius, un niño esclavo de 12 años.
Ceviche
What “cooks” the fish in a ceviche?|Citrus juice|Steam|Hot stones|Boiling oil|The acid changes the proteins, as heat would, but it doesn’t kill every germ. Peru’s ceviche traditions are on UNESCO’s heritage list.
¿Qué «cocina» el pescado en el ceviche?|El zumo de cítricos|El vapor|Las piedras calientes|El aceite hirviendo|El ácido cambia las proteínas, como haría el calor, pero no mata todos los gérmenes. La tradición peruana del ceviche es patrimonio de la UNESCO.
Coffee_bean
What is a coffee bean, really?|The seed of a fruit|A dried berry skin|A root|A kind of bean|The fruit is called a cherry, and it usually has two seeds inside.
¿Qué es en realidad un grano de café?|La semilla de un fruto|La piel seca de una baya|Una raíz|Una legumbre|El fruto se llama cereza y suele llevar dos semillas dentro.
Tea
What is the difference between green tea and black tea?|How the leaves are processed|They come from different plants|The colour of the flowers|The country they’re grown in|Both come from Camellia sinensis. For black tea, the leaves are left to oxidise.
¿Qué diferencia hay entre el té verde y el té negro?|Cómo se tratan las hojas|Son plantas distintas|El color de las flores|El país donde se cultivan|Los dos salen de la Camellia sinensis. Para el té negro se deja que las hojas se oxiden.
Roquefort
Which animal’s milk is Roquefort made with?|Sheep|Cow|Goat|Buffalo|By law it has to mature in the caves of Roquefort-sur-Soulzon, in the south of France.
¿De qué leche se hace el queso roquefort?|De oveja|De vaca|De cabra|De búfala|Por ley tiene que madurar en las cuevas de Roquefort-sur-Soulzon, en el sur de Francia.
Cashew
Where does a cashew nut grow?|Hanging from the end of a fruit|Underground|In a pod with six others|Inside a prickly husk|Its shell contains an oil that irritates the skin. That’s why you never see cashews sold in their shells.
¿Dónde crece el anacardo?|Colgando de la punta de un fruto|Bajo tierra|En una vaina con otros seis|Dentro de un erizo de pinchos|La cáscara tiene un aceite que irrita la piel. Por eso nunca los ves a la venta con cáscara.
Injera
What is injera, the bread on every Ethiopian table, traditionally made from?|Teff|Rice|Maize|Potato|You tear off pieces and use them to pick up the food. Your plate and your fork are edible.
¿De qué se hace tradicionalmente la injera, el pan de todas las mesas etíopes?|De tef|De arroz|De maíz|De patata|Se cortan trozos con la mano y con ellos se coge la comida. El plato y el tenedor se comen.
Umami
Which taste did a Japanese scientist identify in 1908?|Umami|Bitter|Sour|Spicy|Kikunae Ikeda found it in the seaweed broth his soup was made with.
¿Qué sabor identificó un científico japonés en 1908?|El umami|El amargo|El ácido|El picante|Kikunae Ikeda lo encontró en el caldo de alga que se usaba para la sopa.
#art
Mona_Lisa
Who stole the Mona Lisa in 1911?|A man who had worked at the Louvre|Pablo Picasso|A German spy|A pair of art students|Vincenzo Peruggia hid it in his flat for two years. Picasso was questioned, though.
¿Quién robó la Gioconda en 1911?|Un hombre que había trabajado en el Louvre|Pablo Picasso|Un espía alemán|Dos estudiantes de arte|Vincenzo Peruggia la escondió dos años en su piso. A Picasso, eso sí, lo interrogaron.
Guernica_(Picasso)
What was Picasso’s Guernica painted for?|A world’s fair in Paris|A church in Bilbao|A museum in New York|A private collector|It hung in the Spanish pavilion in 1937, a few months after the bombing. It didn’t go to Spain until 1981.
¿Para qué pintó Picasso el Guernica?|Para una exposición internacional en París|Para una iglesia de Bilbao|Para un museo de Nueva York|Para un coleccionista privado|Se colgó en el pabellón español en 1937, pocos meses después del bombardeo. No llegó a España hasta 1981.
Symphony_No._9_(Beethoven)
Which of Beethoven’s symphonies ends with a choir?|The Ninth|The Third|The Fifth|The Sixth|He was almost completely deaf at the premiere in 1824, and someone had to turn him round to see the applause.
¿Qué sinfonía de Beethoven acaba con un coro?|La novena|La tercera|La quinta|La sexta|En el estreno, en 1824, estaba casi sordo del todo, y tuvieron que girarlo para que viera los aplausos.
The_Starry_Night
Where was Van Gogh staying when he painted The Starry Night?|In an asylum|In a lighthouse|In a monastery in Italy|At Gauguin’s house|It’s the view from his window in Saint-Rémy before sunrise. The village was his own addition.
¿Dónde estaba Van Gogh cuando pintó La noche estrellada?|En un sanatorio mental|En un faro|En un monasterio de Italia|En casa de Gauguin|Es la vista desde su ventana de Saint-Rémy antes del amanecer. El pueblo lo añadió él.
Love_is_in_the_Bin
What happened to a Banksy picture just after it was sold in London in 2018?|It shredded itself|It was stolen|It turned out to be a print|It caught fire|The shredder was hidden in the frame and stopped halfway. Three years later it sold for far more.
¿Qué le pasó a un cuadro de Banksy nada más venderse en Londres en 2018?|Se trituró solo|Lo robaron|Resultó ser una copia|Se incendió|La trituradora estaba escondida en el marco y se paró a la mitad. Tres años después se vendió por mucho más.
The_Scream
What nationality was Munch, who painted The Scream?|Norwegian|Danish|German|Austrian|He made several versions. He wrote that he’d sensed an infinite scream passing through nature at sunset.
¿De qué país era Munch, el pintor de El grito?|De Noruega|De Dinamarca|De Alemania|De Austria|Hizo varias versiones. Escribió que, al atardecer, había sentido un grito infinito que atravesaba la naturaleza.
David_(Michelangelo)
What is Michelangelo’s David made of?|Marble|Bronze|Plaster|Granite|Two other sculptors had already started on the block and given up. It had been lying around for decades.
¿De qué está hecho el David de Miguel Ángel?|De mármol|De bronce|De yeso|De granito|Otros dos escultores habían empezado con ese bloque y lo habían dejado. Llevaba décadas abandonado.
4′33″
What do the musicians play in John Cage’s 4′33″?|Nothing|One single note|The same bar 433 times|Whatever they like|The music is whatever you hear in the room for four minutes and thirty-three seconds.
¿Qué tocan los músicos en 4′33″, de John Cage?|Nada|Una sola nota|El mismo compás 433 veces|Lo que quieran|La música es lo que se oiga en la sala durante cuatro minutos y treinta y tres segundos.
Antonio_Stradivari
What is Antonio Stradivari famous for making?|Violins|Pianos|Church bells|Flutes|He worked in Cremona, in Italy. About 650 of his instruments survive.
¿Por qué instrumentos es famoso Antonio Stradivari?|Por los violines|Por los pianos|Por las campanas|Por las flautas|Trabajaba en Cremona, en Italia. Se conservan unos 650 de sus instrumentos.
Piano
“Piano” is short for pianoforte. What does that mean in Italian?|Soft and loud|Black and white|Big and strong|Hammer and string|Unlike on a harpsichord, the harder you press the keys, the louder it sounds.
«Piano» viene de pianoforte. ¿Qué significa en italiano?|Suave y fuerte|Blanco y negro|Grande y pesado|Martillo y cuerda|A diferencia del clavecín, cuanto más fuerte pulsas las teclas, más fuerte suena.
The_Great_Wave_off_Kanagawa
What can you see in the distance in Hokusai’s Great Wave?|Mount Fuji|A temple|A whale|The full moon|The print belongs to a series called Thirty-six Views of Mount Fuji.
¿Qué se ve al fondo en La gran ola de Hokusai?|El monte Fuji|Un templo|Una ballena|La luna llena|La estampa es de una serie llamada Treinta y seis vistas del monte Fuji.
Girl_with_a_Pearl_Earring
Who painted Girl with a Pearl Earring?|Johannes Vermeer|Rembrandt|Frans Hals|Jan van Eyck|Nobody knows who she was. She may have been nobody at all: it’s a tronie, a picture of a type and not a portrait.
¿Quién pintó La joven de la perla?|Johannes Vermeer|Rembrandt|Frans Hals|Jan van Eyck|No se sabe quién era. Puede que nadie: es un tronie, la imagen de un tipo de persona y no un retrato.
Violin
How many strings does a violin usually have?|4|5|6|8|They’re tuned to G, D, A and E.
¿Cuántas cuerdas tiene normalmente un violín?|4|5|6|8|Se afinan en sol, re, la y mi.
Frida_Kahlo
What made Frida Kahlo take up painting seriously?|A bus accident|A trip to Paris|A lost bet|Her marriage|She was 18 and had to stay in bed for about three months. Her mother had a special easel made for her.
¿Qué hizo que Frida Kahlo se dedicara a pintar?|Un accidente de autobús|Un viaje a París|Una apuesta perdida|Su boda|Tenía 18 años y pasó unos tres meses en la cama. Su madre le encargó un caballete especial.
Bossa_nova
In which city was bossa nova born?|Rio de Janeiro|Buenos Aires|Havana|Lisbon|It took shape in the late 1950s, in the south of the city.
¿En qué ciudad nació la bossa nova?|En Río de Janeiro|En Buenos Aires|En La Habana|En Lisboa|Tomó forma a finales de los años cincuenta, en la zona sur de la ciudad.
Fountain_(Duchamp)
What did Marcel Duchamp send to an exhibition in 1917, signed “R. Mutt”?|A urinal|A bathtub|A shovel|A watering can|He called it Fountain. The organisers hid it from view, and now it’s one of the key works of its century.
¿Qué mandó Marcel Duchamp a una exposición en 1917, firmado «R. Mutt»?|Un urinario|Una bañera|Una pala|Una regadera|Lo tituló Fuente. La organización lo escondió, y hoy es una de las obras clave de su siglo.
Las_Meninas
Who is standing at the easel in Velázquez’s Las Meninas?|Velázquez himself|The king|Goya|A monk|The king and queen appear too, but only in a small mirror at the back.
¿Quién está delante del lienzo en Las meninas de Velázquez?|El propio Velázquez|El rey|Goya|Un monje|Los reyes también salen, pero solo en un espejito al fondo.
Requiem_(Mozart)
What is special about Mozart’s Requiem?|He died before finishing it|He wrote it at the age of six|It has no words|It lasts nine hours|Franz Xaver Süssmayr completed it. It had been ordered by a count who wanted to pass it off as his own.
¿Qué tiene de particular el Réquiem de Mozart?|Murió sin terminarlo|Lo escribió con seis años|No tiene letra|Dura nueve horas|Lo completó Franz Xaver Süssmayr. Lo había encargado un conde que quería hacerlo pasar por suyo.
Pointillism
What are Georges Seurat’s pictures made of, seen close up?|Dots of colour|Straight lines|Scraps of newspaper|Fingerprints|Your eye mixes the colours from a distance. “Pointillism” began as a joke by the critics.
¿De qué están hechos los cuadros de Georges Seurat, vistos de cerca?|De puntos de color|De líneas rectas|De recortes de periódico|De huellas de dedos|Los colores los mezcla tu ojo a distancia. «Puntillismo» empezó siendo una burla de los críticos.
The_Four_Seasons_(Vivaldi)
What did Vivaldi publish along with The Four Seasons?|Sonnets|Recipes|Maps|Drawings|The poems describe what you’re hearing: birds, storms, a barking dog. He may have written them himself.
¿Qué publicó Vivaldi junto con Las cuatro estaciones?|Sonetos|Recetas|Mapas|Dibujos|Los poemas cuentan lo que suena: pájaros, tormentas, un perro que ladra. Puede que los escribiera él.
#words
Robot
Which language does the word “robot” come from?|Czech|Latin|German|Japanese|From robota, forced labour. It first appeared in a play by Karel Čapek in 1920.
¿De qué idioma viene la palabra «robot»?|Del checo|Del latín|Del alemán|Del japonés|De robota, trabajo forzado. Apareció por primera vez en una obra de teatro de Karel Čapek, en 1920.
Arabic_language_influence_on_the_Spanish_language
Spanish speakers say “ojalá” when they hope for something. Where does it come from?|Arabic|Latin|Basque|Greek|From an expression that means “if God wills”. Arabic left thousands of words in Spanish.
¿De qué idioma viene «ojalá»?|Del árabe|Del latín|Del euskera|Del griego|De una expresión que significa «si Dios quiere». El árabe dejó miles de palabras en español.
Esperanto
What does “Esperanto” mean in Esperanto?|One who hopes|Language of all|New word|Without borders|It was the pen name of its inventor, the eye doctor L. L. Zamenhof, who published it in 1887.
¿Qué significa «esperanto» en esperanto?|El que tiene esperanza|Lengua de todos|Palabra nueva|Sin fronteras|Era el seudónimo de su inventor, el oculista L. L. Zamenhof, que lo publicó en 1887.
Alphabet
Where does the word “alphabet” come from?|The first two Greek letters|A Roman emperor|A city in Egypt|The Latin for “writing”|Alpha and beta. It’s like calling it “the AB”.
¿De dónde viene la palabra «alfabeto»?|De las dos primeras letras griegas|De un emperador romano|De una ciudad de Egipto|De «escritura» en latín|De alfa y beta. Es lo mismo que decir «abecé».
Silbo_Gomero
How do people on La Gomera, in the Canary Islands, talk across the ravines?|They whistle|They drum|They wave flags|They use mirrors|The whistles copy the sounds of Spanish and can be heard kilometres away. Children learn it at school.
¿Cómo se habla en La Gomera de un barranco a otro?|Silbando|Con tambores|Con banderas|Con espejos|El silbo imita los sonidos del español y se oye a kilómetros. Los niños lo aprenden en el colegio.
Quarantine
Which number is hiding in the word “quarantine”?|40|4|14|400|From quarantena, forty days in Venetian: how long ships had to wait before anyone could land.
¿Qué número se esconde en la palabra «cuarentena»?|El 40|El 4|El 14|El 400|Eran los cuarenta días que los barcos tenían que esperar en Venecia antes de desembarcar.
Dinosaur
What does “dinosaur” mean in Greek?|Terrible lizard|Giant bird|Ancient beast|Stone dragon|Richard Owen came up with the name in 1842. He meant it more as “awesome” than as “frightening”.
¿Qué significa «dinosaurio» en griego?|Lagarto terrible|Pájaro gigante|Bestia antigua|Dragón de piedra|El nombre se le ocurrió a Richard Owen en 1842. Lo decía más por grandioso que por espantoso.
Basque_language
Which languages is Basque related to?|None that we know of|Spanish and French|Irish and Welsh|Finnish and Hungarian|It’s a language isolate, and it was there before the Romans brought Latin.
¿Con qué lenguas está emparentado el euskera?|Con ninguna conocida|Con el español y el francés|Con el irlandés y el galés|Con el finés y el húngaro|Es una lengua aislada, y ya estaba allí antes de que los romanos trajeran el latín.
At_sign
In Spanish, @ is called “arroba”. What was an arroba before email?|A unit of weight|A coin|A kind of knot|A wine jug|It was 25 pounds. The word comes from the Arabic for “the quarter”.
Antes del correo electrónico, ¿qué era una arroba?|Una medida de peso|Una moneda|Un tipo de nudo|Una jarra de vino|Equivalía a 25 libras. La palabra viene de «la cuarta parte» en árabe.
List_of_languages_by_number_of_native_speakers
Which language has the most native speakers?|Mandarin Chinese|English|Spanish|Hindi|Spanish comes second. English only wins when you count the people who learned it later.
¿Qué idioma tiene más hablantes nativos?|El chino mandarín|El inglés|El español|El hindi|El español es el segundo. El inglés solo gana si se cuenta a quienes lo aprendieron después.
Avocado
Which language gave us the word “avocado”?|Nahuatl, the language of the Aztecs|Quechua, the language of the Incas|Tupi, from Brazil|Hawaiian|From āhuacatl. Spanish speakers turned it into aguacate, and English did the rest.
¿Qué idioma nos dio la palabra «aguacate»?|El náhuatl, la lengua de los aztecas|El quechua, la lengua de los incas|El tupí, de Brasil|El hawaiano|Viene de āhuacatl. Es el mismo origen que tiene avocado en inglés.
Letter_frequency
Which is the most used letter in written English?|E|A|T|S|In Spanish it’s E as well, with A close behind.
¿Cuál es la letra más usada en inglés escrito?|La E|La A|La T|La S|En español también gana la E, con la A muy cerca.
OK
“OK” began as a joke in an American newspaper in 1839. What did it stand for?|Oll korrect|Old Kentucky|Our king|Only kidding|Misspelling “all correct” was the fashion in Boston. A president’s election campaign did the rest.
«OK» empezó como una broma en un periódico de Estados Unidos en 1839. ¿Qué significaba?|Oll korrect|Old Kentucky|Our king|Only kidding|En Boston estaba de moda escribir mal a propósito, en este caso all correct, «todo correcto».
Braille
How many dots can a letter have at most in traditional Braille?|6|4|8|9|Louis Braille was 15 when he developed it, in 1824, from an earlier touch code called night writing.
¿Cuántos puntos puede tener como máximo una letra en el braille tradicional?|6|4|8|9|Louis Braille tenía 15 años cuando lo creó, en 1824, a partir de un código táctil llamado escritura nocturna.
Languages_of_Papua_New_Guinea
Which country has the most languages?|Papua New Guinea|India|China|Nigeria|There are more than 800. It’s the most linguistically diverse country in the world.
¿Qué país tiene más idiomas?|Papúa Nueva Guinea|India|China|Nigeria|Hay más de 800. Es el país con más diversidad lingüística del mundo.
Algorithm
What is the word “algorithm” named after?|A mathematician|A Greek island|A river|A card game|It’s Al-Khwarizmi, from the 9th century. In Latin his name was written algoritmi.
¿De dónde viene la palabra «algoritmo»?|Del nombre de un matemático|De una isla griega|De un río|De un juego de cartas|Es Al-Juarismi, del siglo IX. En latín escribían su nombre algoritmi.
Boustrophedon
Some ancient texts are written “as the ox ploughs”. What does that mean?|Each line changes direction|The letters have horns|They were pressed into mud|They go from bottom to top|One line goes from left to right and the next from right to left, like an ox turning at the end of the field.
Algunos textos antiguos están escritos «como ara el buey». ¿Qué significa eso?|Cada línea cambia de sentido|Las letras tienen cuernos|Se grababan en el barro|Van de abajo arriba|Una línea va de izquierda a derecha y la siguiente, de derecha a izquierda, como el buey al final del campo.
Ampersand
Which word is hidden in the drawing of the & sign?|The Latin “et”|The Greek “kai”|The English “and”|The French “avec”|It started as an E and a T joined together. Et means “and”.
¿Qué palabra se esconde en el dibujo del signo &?|La latina et|La griega kai|La inglesa and|La francesa avec|Empezó siendo una E y una T unidas. Et significa «y».
Volcano
Who are volcanoes named after?|The Roman god of fire|A Sicilian shepherd|A Greek giant|A king of Pompeii|He’s Vulcan, and the name came by way of Vulcano, an island off Sicily.
¿De quién viene el nombre de los volcanes?|Del dios romano del fuego|De un pastor siciliano|De un gigante griego|De un rey de Pompeya|Es Vulcano, y el nombre pasó por la isla de Vulcano, junto a Sicilia.
Tsunami
What does “tsunami” literally mean in Japanese?|Harbour wave|Angry sea|Great noise|Moving mountain|Out at sea the wave can go unnoticed. It grows when it gets near the coast.
¿Qué significa literalmente «tsunami» en japonés?|Ola de puerto|Mar enfadado|Gran ruido|Montaña que anda|En alta mar la ola puede pasar desapercibida. Crece al acercarse a la costa.
`;
